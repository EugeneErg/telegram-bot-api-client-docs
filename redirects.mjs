// Writes site/: a page for every address of the old site that sends the reader to the same page of
// https://eugeneerg.github.io/docs/telegram/, where the documentation lives now.
import { mkdir, writeFile } from 'node:fs/promises';

const target = 'https://eugeneerg.github.io/docs/telegram/';

// old page (without .html) → new page, relative to the target
const pages = {
  '': '',
  'guide/bot-settings': 'bot-settings',
  'guide/business': 'business',
  'guide/chats': 'chats',
  'guide/comparison': 'comparison',
  'guide/configuration': 'configuration',
  'guide/errors': 'errors',
  'guide/getting-started': 'getting-started',
  'guide/inline': 'inline',
  'guide/limits': 'limits',
  'guide/messages': 'messages',
  'guide/mini-apps': 'mini-apps',
  'guide/model': 'model',
  'guide/payments': 'payments',
  'guide/stickers': 'stickers',
  'guide/testing': 'testing',
  'guide/updates': 'updates',
  'guide/why': 'why',
  'packages/': 'packages/',
  'packages/index': 'packages/',
  'packages/telegram-bot-api-client': 'packages/telegram-bot-api-client',
  'packages/telegram-bot-api-client-symfony': 'packages/telegram-bot-api-client-symfony',
  'packages/telegram-bot-api-client-laravel': 'packages/telegram-bot-api-client-laravel'
};

function page(to, script) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved to eugeneerg.github.io/docs/telegram</title>
<link rel="canonical" href="${to}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${to}">
<script>${script}</script>
</head>
<body>
<p>The documentation of the Telegram Bot API client has moved: <a href="${to}">${to}</a>.</p>
</body>
</html>
`;
}

// the anchor of the old address goes along
const keepHash = (to) => `location.replace(${JSON.stringify(to)} + location.hash);`;

for (const [from, to] of Object.entries(pages)) {
  const file = from === '' || from.endsWith('/') ? `site/${from}index.html` : `site/${from}.html`;
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true });
  await writeFile(file, page(target + to, keepHash(target + to)));
}

// any other address: the same page under the new site when it has one, or its home
const fallback = `var map = ${JSON.stringify(pages)};
var path = location.pathname.replace(/^\\/telegram-bot-api-client-docs\\/?/, '').replace(/\\.html$/, '');
location.replace(${JSON.stringify(target)} + (map[path] !== undefined ? map[path] : '') + location.hash);`;
await writeFile('site/404.html', page(target, fallback));

console.log(`${Object.keys(pages).length} pages and 404.html written to site/.`);
