import { google } from 'googleapis';
import { config } from '../config.js';

export const GOOGLE_SCOPES = [
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/documents',
];

export function getGoogleAuthClient(): any {
  // Mode 1 (Free personal @gmail.com / avoids Service Account 0 GB storageQuotaExceeded)
  if (
    config.GOOGLE_OAUTH_CLIENT_ID &&
    config.GOOGLE_OAUTH_CLIENT_SECRET &&
    config.GOOGLE_OAUTH_REFRESH_TOKEN
  ) {
    const oauth2Client = new google.auth.OAuth2(
      config.GOOGLE_OAUTH_CLIENT_ID,
      config.GOOGLE_OAUTH_CLIENT_SECRET,
    );
    oauth2Client.setCredentials({
      refresh_token: config.GOOGLE_OAUTH_REFRESH_TOKEN,
    });
    return oauth2Client;
  }

  // Mode 2 & 3 (Paid Google Workspace: Service Account + optional Domain-Wide Delegation)
  if (config.GOOGLE_SERVICE_ACCOUNT_JSON) {
    try {
      const credentials = JSON.parse(config.GOOGLE_SERVICE_ACCOUNT_JSON);
      if (config.GOOGLE_IMPERSONATE_EMAIL) {
        return new google.auth.JWT({
          email: credentials.client_email,
          key: credentials.private_key,
          scopes: GOOGLE_SCOPES,
          subject: config.GOOGLE_IMPERSONATE_EMAIL,
        });
      }
      return new google.auth.GoogleAuth({
        credentials,
        scopes: GOOGLE_SCOPES,
      });
    } catch {
      // Fallback to ADC
    }
  }

  return new google.auth.GoogleAuth({
    scopes: GOOGLE_SCOPES,
  });
}
