# Ekza Space

Ekza Space is a platform for shared 3D worlds on the web, iOS and Android. Developers can publish games independently and add them to a room by URL.

[Open Space](https://space.ekza.io/space/1) · [Source code](https://github.com/ekza-space/space) · [Project history](https://github.com/ekza-space/space/blob/main/docs/history.md) · [Architecture](https://github.com/ekza-space/.github/blob/main/profile/architecture.md) · [Game SDK](https://github.com/ekza-space/space-game-sdk) · [RU](https://github.com/ekza-space/.github/blob/main/profile/README.ru.md)

## Ekza Compute · Solana Devnet

[Release v0.1.0](https://github.com/ekza-space/solana-ekza-compute/releases/tag/v0.1.0) · [Get started](https://github.com/ekza-space/solana-ekza-compute/blob/v0.1.0/docs/start.md) · [Protocol](https://github.com/ekza-space/solana-ekza-compute/blob/v0.1.0/docs/protocol.md) · [Risks and privacy](https://github.com/ekza-space/solana-ekza-compute/blob/v0.1.0/docs/participation.md)

How does a GPU help Orbit Kitten answer a visitor, and who gets credit? Trace a reply from a local worker to a public Devnet receipt. Verify the results without a wallet, try three local GPU modes or pair a test wallet on your computer.

An [open-source community experiment](https://github.com/ekza-space/solana-ekza-compute). Test assets have no cash value. Reward issuance is closed. There is no public paid pool.

## System map

| Feature | Components | Interface |
| --- | --- | --- |
| Multiplayer | [Space client](https://github.com/ekza-space/space/blob/main/src/realtime/protocol.ts) ↔ [Room server](https://github.com/ekza-space/ekza-rust-server) | Socket.IO for presence, movement and chat |
| Room editing | Room server → [Space program](https://github.com/ekza-space/solana-ekza-space) | Solana RPC for ownership and editor permissions |
| Avatars | [Hub](https://hub.ekza.io/library/) and [SDKs](https://github.com/ekza-space/ekza-stellar-sdk/tree/main/src/catalog) → Registry | HTTPS for approved model releases |
| Rendering | [Space client](https://github.com/ekza-space/space/tree/main/src/engine) → [Avatar Renderer](https://github.com/ekza-space/ekza-avatar-renderer) | GLB and VRM models in React Three Fiber |
| Games | Space player → [Game SDK](https://github.com/ekza-space/space-game-sdk) releases | A manifest pins each room to a specific build |
| NPC dialogue | Guide ↔ [Kepos NPC](https://github.com/wotori/Kepos/tree/main/tools/kepos-core/npc) | Conversation context and character decisions |
| GPU settlement | [Compute](https://github.com/ekza-space/solana-ekza-compute/blob/v0.1.0/docs/protocol.md) → [Solana Devnet](https://github.com/ekza-space/solana-ekza-compute/blob/v0.1.0/deployments/devnet.json) | Period totals, cumulative counters and refunds |

Guests can join a room with a built-in avatar. Choosing a Hub avatar requires an account. Editing an owned room requires a separate permission check.

## Developer resources

- **Games** — Start with [Pulse Cube](https://github.com/ekza-space/space-game-sdk/blob/main/examples/pulse-cube.mjs) or explore [Computronium](https://github.com/ekza-space/space-game-sdk/tree/v0.1.1/examples/computronium).
- **Characters** — Create a model in [Ekza Studio](https://github.com/ekza-space/ekza-studio). Integrate the catalogue with the [TypeScript](https://github.com/ekza-space/ekza-stellar-sdk), [Swift](https://github.com/ekza-space/ekza-swift-sdk) or [Bevy](https://github.com/ekza-space/ekza-bevy-sdk) SDK.
- **Room protocol** — Follow a [join request](https://github.com/ekza-space/ekza-rust-server/blob/main/src/realtime/mod.rs) or inspect how the server [saves a revision](https://github.com/ekza-space/ekza-rust-server/blob/main/src/store.rs).
- **Asset protocol** — See how [Stellar](https://github.com/ekza-space/solana-stellar) records asset origins and contributor shares.
