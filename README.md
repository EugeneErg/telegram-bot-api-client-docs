# Telegram Bot API client docs

The documentation site of [eugeneerg/telegram-bot-api-client](https://github.com/EugeneErg/TelegramBotApiClient): https://eugeneerg.github.io/telegram-bot-api-client-docs/

The guides live here, in `docs/guide/`. The package page is built from the readme of the package's repository (`scripts/packages.mjs`), so the package is documented in one place; the site is rebuilt every night to follow it.

The "Products" menu and the footer link to the author's other sites (`scripts/products.mjs`); the same file is in every docs repository.

```bash
npm ci
npm run dev                                  # readme from GitHub
READMES_FROM=~/src npm run dev               # readme from a local clone in ~/src/TelegramBotApiClient
```
