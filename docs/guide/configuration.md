# Configuration

```php
$telegram = Telegram::create(
    $token,
    httpClient: $anyPsr18Client,        // its timeout must be longer than the long polling timeout (25 s)
    logger: $psr3Logger,
    baseUrl: 'http://localhost:8081',   // your own Bot API server
    testEnvironment: true,
    allowLocalFiles: true,              // the server runs with --local
    maxAttempts: 3,                     // opt in to retries; 1 (no retries) by default
);
```

- Without `httpClient`, the built-in cURL client is used when `ext-curl` is loaded; otherwise `php-http/discovery` finds an installed PSR-18 client.
- `maxAttempts` turns on retries of what is safe to repeat: a 429 after the time Telegram asks for, 5xx and network errors only for reading methods (`get*`). By default it is 1: the client never retries and never sleeps. See [Errors](/guide/errors).
- The token is redacted from every log line and exception message.
