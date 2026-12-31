# Ekza Space

Создайте общую комнату, приведите туда своего персонажа или превратите игру в место, куда можно прийти вместе с друзьями.

[Войти в зал порталов](https://space.ekza.io/space/1) · [Выбрать аватар](https://hub.ekza.io/library/) · [Сделать игру](https://github.com/ekza-space/space-game-sdk) · [English](https://github.com/ekza-space)

[![Space загружает игры и модели, а по Socket.IO подключается к комнатам на Rust. Пунктиром показан локальный пилот с Guide, Kepos, Compute и агентом GPU.](https://raw.githubusercontent.com/ekza-space/.github/main/profile/map.ru.svg)](https://github.com/ekza-space/.github/blob/main/profile/architecture.ru.md)

Сплошные линии показывают связи клиента с играми, аватарами и комнатами. Пунктиром отмечен **локальный пилот с несколькими GPU**. В зал можно войти гостем.

## С чего начать

| Задача | Первый репозиторий | Как это работает |
| --- | --- | --- |
| Войти в общую комнату | [Клиент Space](https://space.ekza.io/space/1) | React и Three.js рисуют сцену, Rapier рассчитывает физику. Мобильные приложения открывают тот же веб-клиент. |
| Сделать первую мини-игру | [Пример Pulse Cube](https://github.com/ekza-space/space-game-sdk/blob/main/examples/pulse-cube.mjs) | Game SDK упаковывает сцену и интерфейс. Комната закрепляет конкретный выпуск по манифесту. |
| Создать и анимировать персонажа | [Ekza Studio](https://github.com/ekza-space/ekza-studio) | Редактор работает с glTF и VRM. За показ модели в браузере отвечает [Avatar Renderer](https://github.com/ekza-space/ekza-avatar-renderer). |
| Добавить аватары в другое приложение | [TypeScript](https://github.com/ekza-space/ekza-stellar-sdk) · [Swift](https://github.com/ekza-space/ekza-swift-sdk) · [Bevy](https://github.com/ekza-space/ekza-bevy-sdk) | SDK получает из Registry версию модели для выбранной платформы. Через Hub пользователь входит в аккаунт и открывает библиотеку. |
| Доработать мультиплеер | [Сервер комнат на Rust](https://github.com/ekza-space/ekza-rust-server) | Через Socket.IO идут движения игроков и чат. Сервер проверяет права и сохраняет версии комнат. |
| Изучить механику котика | [Сервер пилота](https://github.com/ekza-space/ekza-rust-server/blob/007662682766d02cff8f2d0ad6ddc0d2e53a26b6/docs/compute-pilot.md) · [Kepos NPC](https://github.com/wotori/Kepos/tree/main/tools/kepos-core/npc) | Guide собирает историю гостя, Kepos проверяет решения персонажа, Compute выбирает исполнителя для каждой реплики. |

## Как устроены протоколы

Манифест определяет, **какую игру запустить**. Registry выбирает **доступную версию аватара**. События комнаты сообщают, **кто рядом и что изменилось**. API Compute фиксирует, **кто выполнил генерацию**.

[Разбор связей между сервисами](https://github.com/ekza-space/.github/blob/main/profile/architecture.ru.md) · [Владение комнатами в Solana](https://github.com/ekza-space/solana-ekza-space) · [Протокол ассетов Stellar](https://github.com/ekza-space/solana-stellar)

Для первого изменения выберите репозиторий из таблицы, опишите шаги воспроизведения и укажите, какие проверки прошли. У кода и ассетов могут быть разные условия использования. Смотрите лицензию и уведомления в каждом проекте.
