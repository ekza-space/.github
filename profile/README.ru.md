# Ekza Space

Ekza Space — платформа для общих 3D-миров в браузере, на iOS и Android. Разработчики могут самостоятельно публиковать игры и добавлять их в комнату по ссылке.

[Открыть Space](https://space.ekza.io/space/1) · [Исходный код](https://github.com/ekza-space/space) · [История проекта](https://github.com/ekza-space/space/blob/main/docs/history.md) · [Архитектура](architecture.ru.md) · [Game SDK](https://github.com/ekza-space/space-game-sdk) · [EN](https://github.com/ekza-space)

## Ekza Compute · Solana Devnet

[Релиз v0.1.0](https://github.com/ekza-space/solana-ekza-compute/releases/tag/v0.1.0) · [Как подключиться](https://github.com/ekza-space/solana-ekza-compute/blob/v0.1.0/docs/start.ru.md) · [Протокол](https://github.com/ekza-space/solana-ekza-compute/blob/v0.1.0/docs/protocol.md) · [Условия эксперимента](https://github.com/ekza-space/solana-ekza-compute/blob/v0.1.0/docs/participation.md#условия-участия)

Как видеокарта помогает котику ответить гостю и за что получает зачёт оператор? Проследите путь ответа от Orbit Kitten до квитанции в Devnet. Проверить результаты можно без кошелька. Для разработчиков есть три локальных режима GPU и привязка тестового адреса на своём компьютере.

Эксперимент сообщества с [открытым кодом](https://github.com/ekza-space/solana-ekza-compute). Тестовые активы не имеют денежной стоимости. Выпуск наград завершён. Открытого пула с выплатами нет.

## Карта системы

| Функция | Компоненты | Интерфейс |
| --- | --- | --- |
| Мультиплеер | [Клиент Space](https://github.com/ekza-space/space/blob/main/src/realtime/protocol.ts) ↔ [Сервер комнат](https://github.com/ekza-space/ekza-rust-server) | Socket.IO для присутствия, движения и чата |
| Редактирование комнат | Сервер комнат → [Программа Space](https://github.com/ekza-space/solana-ekza-space) | Solana RPC для проверки владельца и прав редактора |
| Аватары | [Hub](https://hub.ekza.io/library/) и [SDK](https://github.com/ekza-space/ekza-stellar-sdk/tree/main/src/catalog) → Registry | HTTPS для загрузки одобренных версий моделей |
| Отображение моделей | [Клиент Space](https://github.com/ekza-space/space/tree/main/src/engine) → [Avatar Renderer](https://github.com/ekza-space/ekza-avatar-renderer) | Модели GLB и VRM в React Three Fiber |
| Игры | Проигрыватель Space → сборки [Game SDK](https://github.com/ekza-space/space-game-sdk) | Манифест закрепляет версию игры за комнатой |
| Диалоги персонажей | Guide ↔ [Kepos NPC](https://github.com/wotori/Kepos/tree/main/tools/kepos-core/npc) | Контекст диалога и решения персонажа |
| Расчёты GPU | [Compute](https://github.com/ekza-space/solana-ekza-compute/blob/v0.1.0/docs/protocol.md) → [Solana Devnet](https://github.com/ekza-space/solana-ekza-compute/blob/v0.1.0/deployments/devnet.json) | Сводки за период, счётчики, возврат остатка |

Гость может войти в комнату со встроенным аватаром. Для выбора модели из Hub нужна учётная запись. Право редактировать комнату владельца сервер проверяет отдельно.

## Для разработчиков

- **Игры** — Начните с [Pulse Cube](https://github.com/ekza-space/space-game-sdk/blob/main/examples/pulse-cube.mjs) или изучите код [Computronium](https://github.com/ekza-space/space-game-sdk/tree/v0.1.1/examples/computronium).
- **Персонажи** — Создайте модель в [Ekza Studio](https://github.com/ekza-space/ekza-studio). Подключите каталог через SDK для [TypeScript](https://github.com/ekza-space/ekza-stellar-sdk), [Swift](https://github.com/ekza-space/ekza-swift-sdk) или [Bevy](https://github.com/ekza-space/ekza-bevy-sdk).
- **Протокол комнат** — Посмотрите, как сервер [обрабатывает вход игрока](https://github.com/ekza-space/ekza-rust-server/blob/main/src/realtime/mod.rs) и [сохраняет изменения](https://github.com/ekza-space/ekza-rust-server/blob/main/src/store.rs).
- **Протокол ассетов** — Изучите, как [Stellar](https://github.com/ekza-space/solana-stellar) фиксирует происхождение ассетов и доли участников.
