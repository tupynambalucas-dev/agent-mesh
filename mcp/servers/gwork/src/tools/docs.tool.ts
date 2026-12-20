import { Readable } from 'node:stream';
import { z } from 'zod';
import { google } from 'googleapis';
import { getGoogleAuthClient } from '../auth/google-auth.js';
import { config } from '../config.js';

export const createDocumentToolDefinition = {
  name: 'create_document',
  description:
    'Create a formatted Google Document from Markdown or plain text using Drive API v3 native import, optionally placed inside a target folderId.',
  inputSchema: {
    type: 'object',
    properties: {
      title: { type: 'string', description: 'Document title' },
      content: { type: 'string', description: 'Markdown or plain text content' },
      folderId: { type: 'string', description: 'Optional Google Drive parent folder ID' },
      contentType: {
        type: 'string',
        enum: ['markdown', 'plain'],
        description: 'Source content format (default: markdown)',
      },
    },
    required: ['title'],
  },
};

export const readDocumentToolDefinition = {
  name: 'read_document',
  description: 'Export an existing Google Document as Markdown or plain text.',
  inputSchema: {
    type: 'object',
    properties: {
      documentId: { type: 'string', description: 'Google Document ID' },
      format: {
        type: 'string',
        enum: ['markdown', 'plain'],
        description: 'Export format (default: markdown)',
      },
    },
    required: ['documentId'],
  },
};

export async function handleCreateDocument(args: unknown) {
  const schema = z.object({
    title: z.string().min(1),
    content: z.string().optional().default(''),
    folderId: z.string().optional(),
    contentType: z.enum(['markdown', 'plain']).optional().default('markdown'),
  });
  const parsed = schema.parse(args);
  const auth = getGoogleAuthClient();
  const drive = (google as any).drive({ version: 'v3', auth });

  const targetFolderId = parsed.folderId || config.GOOGLE_DRIVE_DEFAULT_FOLDER_ID || undefined;
  const sourceMime = parsed.contentType === 'markdown' ? 'text/markdown' : 'text/plain';

  const res = await drive.files.create({
    requestBody: {
      name: parsed.title,
      mimeType: 'application/vnd.google-apps.document',
      ...(targetFolderId ? { parents: [targetFolderId] } : {}),
    },
    ...(parsed.content
      ? {
          media: {
            mimeType: sourceMime,
            body: Readable.from([parsed.content]),
          },
        }
      : {}),
    fields: 'id, name, webViewLink',
    supportsAllDrives: true,
  });

  const documentId = res.data.id;

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(
          {
            documentId,
            title: res.data.name ?? parsed.title,
            documentUrl: res.data.webViewLink ?? `https://docs.google.com/document/d/${documentId}/edit`,
            folderId: targetFolderId ?? null,
          },
          null,
          2,
        ),
      },
    ],
  };
}

export async function handleReadDocument(args: unknown) {
  const schema = z.object({
    documentId: z.string().min(1),
    format: z.enum(['markdown', 'plain']).optional().default('markdown'),
  });
  const parsed = schema.parse(args);
  const auth = getGoogleAuthClient();
  const drive = (google as any).drive({ version: 'v3', auth });

  const mimeType = parsed.format === 'markdown' ? 'text/markdown' : 'text/plain';
  const res = await drive.files.export(
    {
      fileId: parsed.documentId,
      mimeType,
    },
    { responseType: 'text' },
  );

  return {
    content: [{ type: 'text', text: String(res.data ?? '') }],
  };
}
