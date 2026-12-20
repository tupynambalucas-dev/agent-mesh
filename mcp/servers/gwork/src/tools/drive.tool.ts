import { z } from 'zod';
import { google } from 'googleapis';
import { getGoogleAuthClient } from '../auth/google-auth.js';
import { config } from '../config.js';

export const searchDriveFilesToolDefinition = {
  name: 'search_drive_files',
  description: 'Search for files and folders in Google Drive (including Shared Drives) by name, MIME type, or query.',
  inputSchema: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'Drive search query, e.g. name contains "Database"' },
      pageSize: { type: 'number', description: 'Maximum number of items to return (default: 20)', default: 20 },
    },
    required: ['query'],
  },
};

export const createFolderToolDefinition = {
  name: 'create_folder',
  description: 'Create a folder in Google Drive, optionally nested under a parent folderId.',
  inputSchema: {
    type: 'object',
    properties: {
      name: { type: 'string', description: 'Folder name' },
      parentFolderId: { type: 'string', description: 'Optional parent folder ID' },
    },
    required: ['name'],
  },
};

export const shareFileToolDefinition = {
  name: 'share_file',
  description: 'Share a Google Drive file or folder with a specific user or link audience.',
  inputSchema: {
    type: 'object',
    properties: {
      fileId: { type: 'string', description: 'Google Drive file or folder ID' },
      role: { type: 'string', enum: ['reader', 'commenter', 'writer'] },
      type: { type: 'string', enum: ['user', 'anyone'] },
      emailAddress: { type: 'string', description: 'Required when type is user' },
    },
    required: ['fileId', 'role', 'type'],
  },
};

export async function handleSearchDriveFiles(args: unknown) {
  const schema = z.object({
    query: z.string(),
    pageSize: z.number().optional().default(20),
  });
  const parsed = schema.parse(args);
  const auth = getGoogleAuthClient();
  const drive = (google as any).drive({ version: 'v3', auth });

  const res = await drive.files.list({
    q: parsed.query,
    pageSize: parsed.pageSize,
    fields: 'files(id, name, mimeType, webViewLink, createdTime, modifiedTime)',
    supportsAllDrives: true,
    includeItemsFromAllDrives: true,
  });

  return {
    content: [{ type: 'text', text: JSON.stringify(res.data.files ?? [], null, 2) }],
  };
}

export async function handleCreateFolder(args: unknown) {
  const schema = z.object({
    name: z.string().min(1),
    parentFolderId: z.string().optional(),
  });
  const parsed = schema.parse(args);
  const auth = getGoogleAuthClient();
  const drive = (google as any).drive({ version: 'v3', auth });

  const parentId = parsed.parentFolderId || config.GOOGLE_DRIVE_DEFAULT_FOLDER_ID || undefined;
  const res = await drive.files.create({
    requestBody: {
      name: parsed.name,
      mimeType: 'application/vnd.google-apps.folder',
      ...(parentId ? { parents: [parentId] } : {}),
    },
    fields: 'id, name, webViewLink',
    supportsAllDrives: true,
  });

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(
          {
            folderId: res.data.id,
            name: res.data.name,
            folderUrl: res.data.webViewLink,
          },
          null,
          2,
        ),
      },
    ],
  };
}

export async function handleShareFile(args: unknown) {
  const schema = z.object({
    fileId: z.string().min(1),
    role: z.enum(['reader', 'commenter', 'writer']),
    type: z.enum(['user', 'anyone']),
    emailAddress: z.string().email().optional(),
  });
  const parsed = schema.parse(args);
  if (parsed.type === 'user' && !parsed.emailAddress) {
    throw new Error('emailAddress is required when type is "user"');
  }

  const auth = getGoogleAuthClient();
  const drive = (google as any).drive({ version: 'v3', auth });

  const res = await drive.permissions.create({
    fileId: parsed.fileId,
    requestBody: {
      role: parsed.role,
      type: parsed.type,
      ...(parsed.emailAddress ? { emailAddress: parsed.emailAddress } : {}),
    },
    supportsAllDrives: true,
  });

  return {
    content: [{ type: 'text', text: JSON.stringify(res.data, null, 2) }],
  };
}
