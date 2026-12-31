# Ekza Space

Build a shared 3D room, bring an avatar, or turn a game into a place people can visit together.

[Enter Portal Hall](https://space.ekza.io/space/1) · [Browse avatars](https://hub.ekza.io/library/) · [Build a game](https://github.com/ekza-space/space-game-sdk) · [По-русски](https://github.com/ekza-space/.github/blob/main/profile/README.ru.md)

[![Space loads game manifests and Hub assets, then joins Rust rooms over Socket.IO. The dashed path adds Guide, Kepos, Compute and a GPU agent for the local pilot.](https://raw.githubusercontent.com/ekza-space/.github/main/profile/map.en.svg)](https://github.com/ekza-space/.github/blob/main/profile/architecture.md)

Solid lines show how Space connects to games, avatars and multiplayer rooms. The dashed path is the **local multi-GPU pilot**. Players can enter as guests.

## Where to start

| I want to… | Open this first | How it connects |
| --- | --- | --- |
| Visit a shared room | [Space client](https://space.ekza.io/space/1) | React and Three.js render the world. Rapier simulates physics. The mobile shells share the web runtime. |
| Build my first game | [Pulse Cube](https://github.com/ekza-space/space-game-sdk/blob/main/examples/pulse-cube.mjs) | The Game SDK packages a scene and HUD. A room pins a specific release by its manifest. |
| Create or animate a character | [Ekza Studio](https://github.com/ekza-space/ekza-studio) | Work with glTF and VRM. [Avatar Renderer](https://github.com/ekza-space/ekza-avatar-renderer) displays supported models in the browser. |
| Add avatars to another app | [TypeScript](https://github.com/ekza-space/ekza-stellar-sdk) · [Swift](https://github.com/ekza-space/ekza-swift-sdk) · [Bevy](https://github.com/ekza-space/ekza-bevy-sdk) | SDKs consume Registry releases for the target platform. Hub handles sign-in and library access. |
| Change multiplayer behaviour | [Rust room server](https://github.com/ekza-space/ekza-rust-server) | Socket.IO carries presence, movement and chat. The server checks edit permissions and saves room revisions. |
| Understand Orbit Kitten | [Pilot server](https://github.com/ekza-space/ekza-rust-server/blob/007662682766d02cff8f2d0ad6ddc0d2e53a26b6/docs/compute-pilot.md) · [Kepos NPC](https://github.com/wotori/Kepos/tree/main/tools/kepos-core/npc) | Guide assembles one guest's context, Kepos validates character decisions and Compute assigns individual generations. |

## How the protocols fit together

A game manifest identifies **what to run**. Registry selects **which avatar release** an application can use. Room events describe **who is present and what changed**. The Compute API tracks **which installation generated a reply**. Each contract has its own lifecycle.

[Trace a request across services](https://github.com/ekza-space/.github/blob/main/profile/architecture.md) · [Space ownership on Solana](https://github.com/ekza-space/solana-ekza-space) · [Stellar asset protocol](https://github.com/ekza-space/solana-stellar)

Start with a small change in the repository that owns the behaviour. Include steps to reproduce it and the checks you ran. Check each repository's licence and asset notices before redistributing files.
