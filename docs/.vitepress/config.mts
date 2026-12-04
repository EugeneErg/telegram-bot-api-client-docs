import { defineConfig } from 'vitepress'
import { groups } from '../../scripts/packages.mjs'
import { productsFooter, productsNav } from '../../scripts/products.mjs'

export default defineConfig({
  title: 'Telegram Bot API client',
  description: 'A typed PHP client for the Telegram Bot API with a domain model: the rules of the API live in the types, not in the docs.',
  base: '/telegram-bot-api-client-docs/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/why' },
      { text: 'Messages', link: '/guide/messages' },
      { text: 'Updates', link: '/guide/updates' },
      { text: 'Example bot', link: 'https://github.com/EugeneErg/TelegramBotApiClient/blob/master/examples/bot.php' },
      { text: 'Packages', link: '/packages/' },
      productsNav('Telegram Bot API client'),
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Why this client', link: '/guide/why' },
            { text: 'Comparison', link: '/guide/comparison' },
            { text: 'Getting started', link: '/guide/getting-started' },
          ],
        },
        {
          text: 'Guide',
          items: [
            { text: 'Messages', link: '/guide/messages' },
            { text: 'Receiving updates', link: '/guide/updates' },
            { text: 'Chats and users', link: '/guide/chats' },
            { text: 'Inline mode', link: '/guide/inline' },
            { text: 'Mini Apps', link: '/guide/mini-apps' },
            { text: 'Payments, stars and gifts', link: '/guide/payments' },
            { text: 'Business accounts', link: '/guide/business' },
            { text: 'Bot settings', link: '/guide/bot-settings' },
            { text: 'Sticker sets', link: '/guide/stickers' },
          ],
        },
        {
          text: 'Reference',
          items: [
            { text: 'Limits and broadcasting', link: '/guide/limits' },
            { text: 'Testing your bot', link: '/guide/testing' },
            { text: 'Configuration', link: '/guide/configuration' },
            { text: 'Errors', link: '/guide/errors' },
            { text: 'Model and architecture', link: '/guide/model' },
          ],
        },
      ],
      '/packages/': groups.map((group) => ({
        text: group.title,
        items: group.packages.map((pkg) => ({ text: pkg.name, link: `/packages/${pkg.slug}` })),
      })),
    },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/EugeneErg/TelegramBotApiClient' }],
    editLink: {
      pattern: 'https://github.com/EugeneErg/telegram-bot-api-client-docs/edit/main/docs/:path',
    },
    footer: { message: `MIT licensed · Also: ${productsFooter('Telegram Bot API client')}` },
  },
})
