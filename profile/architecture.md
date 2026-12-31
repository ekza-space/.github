# Ekza Space architecture

[System map](README.md) · [RU](architecture.ru.md)

## Protocols and validation

| Contract | Producer | Consumer | Compatibility check |
| --- | --- | --- | --- |
| Realtime events | Browser and Rust room server | Other members of the same room | Join claim, room ID and server revision |
| [Avatar releases](https://github.com/ekza-space/ekza-stellar-sdk/tree/main/src/catalog) | Hosted Registry | TypeScript, Swift and Bevy SDKs | Target application, release and file digest |
| Game module | [Game SDK](https://github.com/ekza-space/space-game-sdk) | Space experience player | Manifest and release hashes, supported capabilities |
| [Character turn](https://github.com/wotori/Kepos/tree/main/tools/kepos-core/npc) | Guide and Kepos NPC | A single dialogue in the hall | Speaker, target, validated decision and current memory |
| [Compute v1](https://github.com/ekza-space/space/blob/main/docs/compute/openapi.yaml) · local pilot | Guide and enrolled agents | [Regional scheduler](https://github.com/ekza-space/ekza-rust-server/tree/007662682766d02cff8f2d0ad6ddc0d2e53a26b6/src/bin/compute) | Installation grant, session epoch, assignment number and deadline |

## A guest joins a room

1. The [Space client](https://github.com/ekza-space/space/tree/main/src/engine) runs React Three Fiber, Three.js and Rapier. The iOS and Android shells display the web client. A separate offline experience has its own build.
2. The [room client](https://github.com/ekza-space/space/blob/main/src/features/realtime/useRoomSession.ts) sends `join-space` over Socket.IO. The [Rust service](https://github.com/ekza-space/ekza-rust-server/blob/main/src/realtime/mod.rs) checks the room ID, returns the roster in `existing clients` and confirms the join with `presence ready`. Guests can chat and move without signing a wallet challenge.
3. For a `room program update`, the server checks edit access and compares `serverRevision` with its stored revision. A stale write returns `stale_revision` and the current state. [The room store](https://github.com/ekza-space/ekza-rust-server/blob/main/src/store.rs) saves a new revision before broadcast. A rental, a local draft and a shared sandbox use separate rules.

## An avatar arrives in the hall

[Studio](https://github.com/ekza-space/ekza-studio) edits a character. The [Hub library](https://hub.ekza.io/library/) exposes available models. The Registry service manages account permissions and approved versions for each application. The selected SDK checks the download for its platform. The [browser renderer](https://github.com/ekza-space/ekza-avatar-renderer) displays the model. The room server separately checks whether the player may wear it.

Hub and Registry are hosted services. To start locally, choose a bundled avatar. A library item has its own licence even when the SDK code is public.

## A creator adds a game

1. Start with [Pulse Cube](https://github.com/ekza-space/space-game-sdk/blob/main/examples/pulse-cube.mjs). Export `createExperience` with `createSession`, `Scene` and `Hud`.
2. Build the game with the Game SDK and upload the release directory to a static HTTPS host.
3. In **Room Builder → Games**, paste the manifest URL and select **Verify and place**. Save the room with edit access. The room stores the SHA-256 digest of that release. Publishing a new build leaves existing rooms on their selected version.

A reviewed first-party game portal can launch a separately built web game. Community games use the isolated experience player.

## A visitor asks Orbit Kitten a question

Guide handles common directions locally. For a conversation it supplies recent history for that visitor to Kepos NPC. The character engine prepares the prompt and validates the proposed decision. Guide controls what can appear in the public chat.

In the [local Compute pilot](https://github.com/ekza-space/space/blob/main/docs/compute/pilot.md), a trusted GPU agent polls for one task. It receives the text only after accepting the assignment. Compute records attempts and delivery events in PostgreSQL. Guide keeps the conversation in its own SQLite database. A retry may use another machine, while one reply ID follows the answer through publication and client confirmation.

The integration suite uses two simulated generation backends. Live volunteer routing, cross-region failover and payments are outside this pilot. The [server test guide](https://github.com/ekza-space/ekza-rust-server/blob/007662682766d02cff8f2d0ad6ddc0d2e53a26b6/docs/compute-pilot.md) covers the isolated database and restart behaviour.

## Where Solana fits

The room server reads [Space configuration and ownership](https://github.com/ekza-space/solana-ekza-space) over RPC. A guest needs no wallet to join. Wallet signatures and on-chain access checks matter when editing an owned space. [Stellar](https://github.com/ekza-space/solana-stellar) separately describes collaborative universes, asset lineage and release shares. Neither system grants Compute rewards.

### [Ekza Compute · Devnet](https://github.com/ekza-space/solana-ekza-compute/releases/tag/v0.1.0)

In a [separate experiment](https://github.com/ekza-space/solana-ekza-compute/blob/v0.1.0/docs/protocol.md), the local PostgreSQL journal exports a sealed summary without message text. A trusted crank submits cumulative counts. The program limits spending and prevents duplicate transfers. Task execution is verified off-chain. Acknowledged donations use a separate record. Trial issuance is closed. Local wallet pairing does not authorize payouts.
