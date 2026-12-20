import http from 'node:http';
import { google } from 'googleapis';
import { GOOGLE_SCOPES } from '../auth/google-auth.js';

const PORT = 53682;
const REDIRECT_URI = `http://127.0.0.1:${PORT}/`;

async function main() {
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    console.error('Missing GOOGLE_OAUTH_CLIENT_ID or GOOGLE_OAUTH_CLIENT_SECRET in environment.');
    process.exit(1);
  }

  const oauth2Client = new google.auth.OAuth2(clientId, clientSecret, REDIRECT_URI);
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope: GOOGLE_SCOPES,
  });

  console.log('\nOpen this URL in your browser to authorize Google Drive/Docs/Sheets:\n');
  console.log(authUrl);
  console.log(`\nListening on ${REDIRECT_URI} for OAuth callback...\n`);

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', REDIRECT_URI);
      const code = url.searchParams.get('code');
      if (!code) {
        res.writeHead(400, { 'content-type': 'text/plain' });
        res.end('Missing authorization code.');
        return;
      }

      const { tokens } = await oauth2Client.getToken(code);
      res.writeHead(200, { 'content-type': 'text/plain' });
      res.end('Authorization successful. You may close this window and store the refresh token in Infisical.');

      if (tokens.refresh_token) {
        console.log('\nOAuth authorization succeeded. Store the following secret in Infisical (/google):');
        console.log(`GOOGLE_OAUTH_REFRESH_TOKEN=${tokens.refresh_token}\n`);
      } else {
        console.warn('\nNo refresh_token returned. Revoke prior app access at myaccount.google.com/permissions and retry.\n');
      }
      server.close();
    } catch (err) {
      console.error('OAuth callback error:', err);
      res.writeHead(500, { 'content-type': 'text/plain' });
      res.end('OAuth token exchange failed.');
      server.close();
    }
  });

  server.listen(PORT, '127.0.0.1');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
