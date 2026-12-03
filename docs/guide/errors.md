# Errors

Every exception implements `Domain\Exception\TelegramExceptionInterface`; temporary ones also implement `RetryableExceptionInterface`.

| Exception | When |
|---|---|
| `BadRequestException`, `UnauthorizedException`, `ForbiddenException`, `NotFoundException`, `ConflictException` | the API answered with the matching error code |
| `TooManyRequestsException` | flood control; `getRetryAfter(): DateInterval` |
| `ChatMigratedException` | a group became a supergroup; `getMigrateToChatId(): ChatId` |
| `ServerErrorException` | 5xx |
| `TransportException` → `RequestNotSentException` | the request never left (DNS, connection, TLS): repeating it is safe |
| `TransportException` → `DeliveryUnknownException` | the request was or may have been sent, but no answer came (a reset, a timeout): Telegram may have processed it, so repeating a send may duplicate the message |
| `TransportException` → `DownloadFailedException` | a file could not be downloaded: the local file is missing or the server answered with an error |
| `MappingException`, `HydrationException` | the answer does not match the model |
| `InvalidArgumentException` | a value breaks a rule of the Bot API; thrown when the object is created, before any request |

Only the built-in cURL client can tell "never left" from "may have arrived". With another PSR-18 client a network error is always a `DeliveryUnknownException`.

## What is retried for you

| | reading methods (`get*`) | everything else |
|---|---|---|
| 429 Too Many Requests | retried after `retry_after` | retried after `retry_after` |
| 5xx, network errors | retried after a short pause | thrown: a send must not happen twice |

Both stop after `maxAttempts` tries in all (3 by default, see [Configuration](/guide/configuration)) and then throw.

Other retries are up to your application, which knows whether a late answer is still useful:

```php
try {
    $bot->send($message, $chat);
} catch (RequestNotSentException) {
    $bot->send($message, $chat);        // nothing reached Telegram: safe
} catch (DeliveryUnknownException $e) {
    $logger->warning('Maybe sent', ['error' => $e->getMessage()]);
}
```

## Errors in update listeners

An exception in a listener stops `UpdateDispatcher::dispatchAll()` unless you give it an error handler; see [Receiving updates](/guide/updates).
