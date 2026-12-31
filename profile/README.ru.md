# Ekza Space

Ekza Space — платформа для общих 3D-миров в браузере, на iOS и Android. Разработчики могут самостоятельно публиковать игры и добавлять их в комнату по ссылке.

[Открыть Space](https://space.ekza.io/space/1) · [Исходный код](https://github.com/ekza-space/space) · [История проекта](https://github.com/ekza-space/space/blob/main/docs/history.md) · [Архитектура](architecture.ru.md) · [Game SDK](https://github.com/ekza-space/space-game-sdk) · [EN](https://github.com/ekza-space)

## Карта системы

| Функция | Компоненты | Интерфейс |
| --- | --- | --- |
| Мультиплеер | [Клиент Space](https://github.com/ekza-space/space/blob/main/src/realtime/protocol.ts) ↔ [Сервер комнат](https://github.com/ekza-space/ekza-rust-server) | Socket.IO для присутствия, движения и чата |
| Редактирование комнат | Сервер комнат → [Программа Space](https://github.com/ekza-space/solana-ekza-space) | Solana RPC для проверки владельца и прав редактора |
| Аватары | [Hub](https://hub.ekza.io/library/) и [SDK](https://github.com/ekza-space/ekza-stellar-sdk/tree/main/src/catalog) → Registry | HTTPS для загрузки одобренных версий моделей |
| Отображение моделей | [Клиент Space](https://github.com/ekza-space/space/tree/main/src/engine) → [Avatar Renderer](https://github.com/ekza-space/ekza-avatar-renderer) | Модели GLB и VRM в React Three Fiber |
| Игры | Проигрыватель Space → сборки [Game SDK](https://github.com/ekza-space/space-game-sdk) | Манифест закрепляет версию игры за комнатой |
| Диалоги персонажей | Guide ↔ [Kepos NPC](https://github.com/wotori/Kepos/tree/main/tools/kepos-core/npc) | Контекст диалога и решения персонажа |

Гость может войти в комнату со встроенным аватаром. Для выбора модели из Hub нужна учётная запись. Право редактировать комнату владельца сервер проверяет отдельно.

## Для разработчиков

- **Игры** — Начните с [Pulse Cube](https://github.com/ekza-space/space-game-sdk/blob/main/examples/pulse-cube.mjs) или изучите код [Computronium](https://github.com/ekza-space/space-game-sdk/tree/v0.1.1/examples/computronium).
- **Персонажи** — Создайте модель в [Ekza Studio](https://github.com/ekza-space/ekza-studio). Подключите каталог через SDK для [TypeScript](https://github.com/ekza-space/ekza-stellar-sdk), [Swift](https://github.com/ekza-space/ekza-swift-sdk) или [Bevy](https://github.com/ekza-space/ekza-bevy-sdk).
- **Протокол комнат** — Посмотрите, как сервер [обрабатывает вход игрока](https://github.com/ekza-space/ekza-rust-server/blob/main/src/realtime/mod.rs) и [сохраняет изменения](https://github.com/ekza-space/ekza-rust-server/blob/main/src/store.rs).
- **Протокол ассетов** — Изучите, как [Stellar](https://github.com/ekza-space/solana-stellar) фиксирует происхождение ассетов и доли участников.

## Compute · локальный пилот

[Ekza Compute](https://github.com/ekza-space/ekza-rust-server/blob/007662682766d02cff8f2d0ad6ddc0d2e53a26b6/docs/compute-pilot.md) распределяет задания на генерацию реплик Orbit Kitten между доверенными агентами GPU. Каждая попытка и доставка ответа записываются в PostgreSQL. Пилот запускается отдельно от сервера комнат.
