// Every package of the family: the site takes its page from the readme of its repository.
export const owner = 'EugeneErg';

export const groups = [
  {
    title: 'Core',
    packages: [
      {
        slug: 'telegram-bot-api-client',
        repo: 'TelegramBotApiClient',
        branch: 'master',
        name: 'eugeneerg/telegram-bot-api-client',
        summary: 'A typed Telegram Bot API client with a domain model: the API rules live in the types.',
      },
    ],
  },
  {
    title: 'Framework integrations',
    packages: [
      {
        slug: 'telegram-bot-api-client-symfony',
        repo: 'telegram-bot-api-client-symfony',
        name: 'eugeneerg/telegram-bot-api-client-symfony',
        summary: 'Symfony bundle: the bot as a service, updates as Symfony events, a webhook route and console commands.',
      },
      {
        slug: 'telegram-bot-api-client-laravel',
        repo: 'telegram-bot-api-client-laravel',
        name: 'eugeneerg/telegram-bot-api-client-laravel',
        summary: 'Laravel integration: the bot as a service, updates as Laravel events, a webhook route and Artisan commands.',
      },
    ],
  },
];

export const packages = groups.flatMap((group) => group.packages);
