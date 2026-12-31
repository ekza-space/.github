# Как устроен Ekza Space

[Карта системы](README.ru.md) · [EN](architecture.md)

## Протоколы и проверки

| Что передаётся | Между какими компонентами | Что проверяют |
| --- | --- | --- |
| События комнаты | Браузер ↔ сервер комнат ↔ участники | Право входа, идентификатор комнаты, версия состояния |
| [Выпуск аватара](https://github.com/ekza-space/ekza-stellar-sdk/tree/main/src/catalog) | Registry → SDK для TypeScript, Swift или Bevy | Платформу, версию и контрольную сумму файла |
| [Манифест игры](https://github.com/ekza-space/space-game-sdk) | Автор игры → проигрыватель Space | Хеши манифеста и файлов, поддерживаемые возможности |
| [Ход персонажа](https://github.com/wotori/Kepos/tree/main/tools/kepos-core/npc) | Guide ↔ Kepos NPC | Кто говорит, кому отвечает и какие действия разрешены |
| [Compute v1](https://github.com/ekza-space/space/blob/main/docs/compute/openapi.yaml), локальный пилот | Guide ↔ [планировщик](https://github.com/ekza-space/ekza-rust-server/tree/007662682766d02cff8f2d0ad6ddc0d2e53a26b6/src/bin/compute) ↔ агент GPU | Разрешение на подключение, текущую сессию, номер попытки и срок выполнения |

## Гость входит в комнату

1. [Клиент Space](https://github.com/ekza-space/space/tree/main/src/engine) рисует мир через React Three Fiber и Three.js. За физику отвечает Rapier. Оболочки iOS и Android открывают тот же веб-клиент. У офлайн-режима отдельная сборка.
2. [Клиент](https://github.com/ekza-space/space/blob/main/src/features/realtime/useRoomSession.ts) отправляет событие `join-space` через Socket.IO. [Сервер на Rust](https://github.com/ekza-space/ekza-rust-server/blob/main/src/realtime/mod.rs) проверяет номер комнаты, возвращает список игроков в `existing clients` и подтверждает вход событием `presence ready`. Для движения и чата гостю не нужен кошелёк.
3. При событии `room program update` сервер проверяет права и сравнивает `serverRevision` с сохранённой версией. Если версия устарела, сервер возвращает `stale_revision` и текущее состояние. [Хранилище](https://github.com/ekza-space/ekza-rust-server/blob/main/src/store.rs) записывает новую версию до рассылки изменений участникам. У локального черновика, арендованной комнаты и общей песочницы разные правила сохранения.

## Игрок меняет аватара

В [Studio](https://github.com/ekza-space/ekza-studio) можно редактировать модель, а в [Hub](https://hub.ekza.io/library/) выбрать персонажа из библиотеки. Registry управляет правами и версиями моделей для разных приложений. SDK проверяет загруженный файл, [Avatar Renderer](https://github.com/ekza-space/ekza-avatar-renderer) показывает модель в браузере. Сервер комнат отдельно проверяет, может ли игрок использовать этот аватар.

Hub и Registry работают как отдельные сервисы. Начать можно со встроенного аватара. У каждой модели свои условия использования.

## Автор добавляет мини-игру

1. Возьмите [пример Pulse Cube](https://github.com/ekza-space/space-game-sdk/blob/main/examples/pulse-cube.mjs). Экспортируйте функцию `createExperience`, которая возвращает `createSession`, `Scene` и `Hud`.
2. Соберите игру с помощью Game SDK и разместите каталог сборки на статическом хостинге с HTTPS.
3. В **Room Builder → Games** вставьте адрес манифеста и выберите **Verify and place**. Сохраните комнату с правами редактора. Комната запомнит хеш SHA-256 выбранной сборки. Новая версия игры появится в комнате после обновления привязки.

Игры сообщества запускаются в изолированном проигрывателе. Для отдельных веб-игр команды Ekza есть интеграция через проверенные порталы.

## Гость спрашивает что-то у Orbit Kitten

Простые подсказки даёт Guide. Для диалога он передаёт в Kepos NPC последние реплики конкретного гостя. Kepos готовит контекст персонажа и проверяет его решение. Guide решает, что можно отправить в общий чат.

В [локальном пилоте](https://github.com/ekza-space/space/blob/main/docs/compute/pilot.md) агент GPU запрашивает одно задание. Текст приходит после принятия задания. Compute записывает попытки и этапы доставки в PostgreSQL. История диалога хранится отдельно в SQLite у Guide. При повторной попытке ответ может сгенерировать другая машина. Идентификатор ответа остаётся тем же вплоть до подтверждения доставки клиентом.

В [тесте пилота](https://github.com/ekza-space/ekza-rust-server/blob/007662682766d02cff8f2d0ad6ddc0d2e53a26b6/docs/compute-pilot.md) генерацию имитируют два исполнителя. Подключение произвольных GPU через интернет, автоматическое переключение между регионами и выплаты пока не реализованы.

## Где используется Solana

Сервер читает [конфигурацию Space и сведения о владельце](https://github.com/ekza-space/solana-ekza-space) через RPC. Для некоторых изменений принадлежащего пользователю пространства нужны подпись и проверка прав. Отдельный протокол [Stellar](https://github.com/ekza-space/solana-stellar) описывает совместные вселенные, происхождение ассетов и доли участников выпусков. Награды за вычисления пока не начисляются.
