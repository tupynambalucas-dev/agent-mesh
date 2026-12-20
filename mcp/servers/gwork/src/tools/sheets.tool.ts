import { z } from 'zod';
import { google } from 'googleapis';
import { getGoogleAuthClient } from '../auth/google-auth.js';
import { config } from '../config.js';

export const createSpreadsheetToolDefinition = {
  name: 'create_spreadsheet',
  description:
    'Create a 1NF Google Sheet workbook with frozen header rows (frozenRowCount: 1), optional column headers per tab, and optional target folderId.',
  inputSchema: {
    type: 'object',
    properties: {
      title: { type: 'string', description: 'Spreadsheet title' },
      sheetNames: {
        type: 'array',
        items: { type: 'string' },
        description: 'Names of the individual sheets/tabs to create',
      },
      headers: {
        type: 'object',
        description: 'Optional map of sheetName -> string[] column headers for Row 1',
      },
      folderId: { type: 'string', description: 'Optional Google Drive parent folder ID' },
    },
    required: ['title', 'sheetNames'],
  },
};

export const updateSheetValuesToolDefinition = {
  name: 'update_sheet_values',
  description: 'Append or update rows in an existing Google Sheet range (e.g. Orders!A:K).',
  inputSchema: {
    type: 'object',
    properties: {
      spreadsheetId: { type: 'string', description: 'Target Google Spreadsheet ID' },
      range: { type: 'string', description: 'A1 notation range, e.g. Orders!A1:K1' },
      values: {
        type: 'array',
        items: { type: 'array', items: {} },
        description: '2D array of row values',
      },
      mode: {
        type: 'string',
        enum: ['append', 'update'],
        description: 'Write mode (default: append)',
      },
    },
    required: ['spreadsheetId', 'range', 'values'],
  },
};

export async function handleCreateSpreadsheet(args: unknown) {
  const schema = z.object({
    title: z.string().min(1),
    sheetNames: z.array(z.string().min(1)).min(1),
    headers: z.record(z.string(), z.array(z.string())).optional(),
    folderId: z.string().optional(),
  });
  const parsed = schema.parse(args);
  const auth = getGoogleAuthClient();
  const sheets = (google as any).sheets({ version: 'v4', auth });
  const drive = (google as any).drive({ version: 'v3', auth });

  const res = await sheets.spreadsheets.create({
    requestBody: {
      properties: { title: parsed.title },
      sheets: parsed.sheetNames.map((name) => ({
        properties: {
          title: name,
          gridProperties: { frozenRowCount: 1 },
        },
      })),
    },
  });

  const spreadsheetId = res.data.spreadsheetId as string;

  if (parsed.headers && spreadsheetId) {
    const data = Object.entries(parsed.headers)
      .filter(([sheetName, cols]) => parsed.sheetNames.includes(sheetName) && cols.length > 0)
      .map(([sheetName, cols]) => ({
        range: `'${sheetName}'!A1`,
        values: [cols],
      }));

    if (data.length > 0) {
      await sheets.spreadsheets.values.batchUpdate({
        spreadsheetId,
        requestBody: {
          valueInputOption: 'USER_ENTERED',
          data,
        },
      });
    }
  }

  const targetFolderId = parsed.folderId || config.GOOGLE_DRIVE_DEFAULT_FOLDER_ID || undefined;
  if (targetFolderId && spreadsheetId) {
    const fileMeta = await drive.files.get({
      fileId: spreadsheetId,
      fields: 'parents',
      supportsAllDrives: true,
    });
    const previousParents = (fileMeta.data.parents ?? []).join(',');
    await drive.files.update({
      fileId: spreadsheetId,
      addParents: targetFolderId,
      ...(previousParents ? { removeParents: previousParents } : {}),
      fields: 'id, parents',
      supportsAllDrives: true,
    });
  }

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(
          {
            spreadsheetId,
            spreadsheetUrl: res.data.spreadsheetUrl,
            sheets: res.data.sheets?.map((s: any) => s.properties?.title),
            folderId: targetFolderId ?? null,
          },
          null,
          2,
        ),
      },
    ],
  };
}

export async function handleUpdateSheetValues(args: unknown) {
  const schema = z.object({
    spreadsheetId: z.string().min(1),
    range: z.string().min(1),
    values: z.array(z.array(z.unknown())),
    mode: z.enum(['append', 'update']).optional().default('append'),
  });
  const parsed = schema.parse(args);
  const auth = getGoogleAuthClient();
  const sheets = (google as any).sheets({ version: 'v4', auth });

  const res =
    parsed.mode === 'update'
      ? await sheets.spreadsheets.values.update({
          spreadsheetId: parsed.spreadsheetId,
          range: parsed.range,
          valueInputOption: 'USER_ENTERED',
          requestBody: { values: parsed.values },
        })
      : await sheets.spreadsheets.values.append({
          spreadsheetId: parsed.spreadsheetId,
          range: parsed.range,
          valueInputOption: 'USER_ENTERED',
          requestBody: { values: parsed.values },
        });

  return {
    content: [{ type: 'text', text: JSON.stringify(res.data, null, 2) }],
  };
}
