# Follow a request through Ekza Space

[Community home](https://github.com/ekza-space) · [По-русски](architecture.ru.md) · [Service map](map.en.svg)

## A guest joins a room

1. The [Space client](https://space.ekza.io/space/1) runs React Three Fiber, Three.js and Rapier. The iOS and Android shells display the web client. A separate offline experience has its own build.
2. The client opens Socket.IO and requests membership. The [Rust service](https://github.com/ekza-space/ekza-rust-server/blob/main/src/realtime/mod.rs) checks the room ID, records presence and sends a snapshot. Guests can chat and move without signing a wallet challenge.
3. For an edit to a shared room document the server checks authority and the previous revision. [The room store](https://github.com/ekza-space/ekza-rust-server/blob/main/src/store.rs) saves a new revision before broadcast. A rental, a local draft and a shared sandbox use separate rules.

| Contract | Producer | Consumer | Compatibility check |
| --- | --- | --- | --- |
| Realtime events | Browser and Rust room server | Other members of the same room | Join claim, room ID and server revision |
| [Avatar releases](https://github.com/ekza-space/ekza-stellar-sdk/tree/main/src/catalog) | Hosted Registry | TypeScript, Swift and Bevy SDKs | Target application, release and file digest |
| Game module | [Game SDK](https://github.com/ekza-space/space-game-sdk) | Space experience player | Manifest and release hashes, supported capabilities |
| [Character turn](https://github.com/wotori/Kepos/tree/main/tools/kepos-core/npc) | Guide and Kepos NPC | A single dialogue in the hall | Speaker, target, validated decision and current memory |
| Compute v1 · local pilot | Guide and enrolled agents | [Regional scheduler](https://github.com/ekza-space/ekza-rust-server/tree/007662682766d02cff8f2d0ad6ddc0d2e53a26b6/src/bin/compute) | Installation grant, session epoch, assignment number and deadline |

## An avatar arrives in the hall

[Studio](https://github.com/ekza-space/ekza-studio) edits a character. The [Hub library](https://hub.ekza.io/library/) exposes available models. The Registry service manages account permissions and approved versions for each application. The selected SDK checks the download for its platform. The [browser renderer](https://github.com/ekza-space/ekza-avatar-renderer) displays the model. The room server separately checks whether the player may wear it.

Hub and Registry are hosted services. To start locally, choose a bundled avatar. A library item has its own licence even when the SDK code is public.

## A creator adds a game

Develop a scene in a separate repository. Export a session, scene and HUD, then publish the release files to a static host. Place the manifest in Room Builder and save the room if you have edit access. The room keeps the selected release when you publish a newer one. [Try the smallest example](https://github.com/ekza-space/space-game-sdk/blob/main/examples/pulse-cube.mjs).

A reviewed first-party game portal can launch a separately built web game. Community games use the isolated experience player.

## A visitor asks Orbit Kitten a question

Guide handles common directions locally. For a conversation it supplies recent history for that visitor to Kepos NPC. The character engine prepares the prompt and validates the proposed decision. Guide controls what can appear in the public chat.

In the local Compute pilot, a trusted GPU agent polls for one task. It receives the text only after accepting the assignment. Compute records attempts and delivery events in PostgreSQL. Guide keeps the conversation in its own SQLite database. A retry may use another machine, while one reply ID follows the answer through publication and client confirmation.

The integration suite uses two simulated generation backends. Live volunteer routing, cross-region failover and payments are outside this pilot. The [server test guide](https://github.com/ekza-space/ekza-rust-server/blob/007662682766d02cff8f2d0ad6ddc0d2e53a26b6/docs/compute-pilot.md) covers the isolated database and restart behaviour.

## Where Solana fits

The room server reads [Space configuration and ownership](https://github.com/ekza-space/solana-ekza-space) over RPC. A guest needs no wallet to join. Wallet signatures and on-chain access checks matter when editing an owned space. [Stellar](https://github.com/ekza-space/solana-stellar) separately describes collaborative universes, asset lineage and release shares. Neither system grants Compute rewards.

## Maintaining the map

Update the matching row above when a protocol changes. Edit labels and links in both profile READMEs. Run `node scripts/map.mjs` from the repository root to regenerate both diagrams. Keep private deployment addresses, identifiers and credentials out of these pages.
