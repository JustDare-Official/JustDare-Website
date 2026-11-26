import{c as v,u as x,r as c,j as e,S as D,C as A,A as R,m as N,E as I,a as y,b as E,L as f,d as w,e as W,f as z,g as J,P as O,h as L}from"./index-FIDOIyA3.js";import{C as M}from"./ContentsNav-D2WHY1As.js";import{P as V}from"./PageHeader-BFKJ8kVU.js";import{u as U,t as p,R as F}from"./useReadProgress-DjphWlUC.js";import"./index-CPPIKvJG.js";import"./seo-DdmgncFu.js";const q=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],B=v("chevron-up",q);const G=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],$=v("circle-check",G),H=["Vision & Mission — Decentralized dare economy on Polygon","Protocol Architecture — Modular UUPS-upgradeable smart contracts with OpenZeppelin","Dare Lifecycle — Creation, participation, voting, and claim flows","Tokenomics & Economic Model — POL bounties, viewer fees, prize splits, and minimum wage","Trophy & Achievement System — Soulbound ERC-721 NFTs auto-minted on-chain","WebRTC Media Layer — Peer-to-peer encrypted streams with contract-verified access","Governance & Multi-Sig — Time-locked operations, emergency controls, and roadmap to DAO","Security Model — Reentrancy guards, wallet auth, rate limiting, and ban system"],b=`
# JustDare Whitepaper

## 1. Vision & Mission

JustDare was born from a simple belief: courage should be rewarded. In a world where social media incentivizes conformity and engagement farming, JustDare flips the script by creating a decentralized platform where individuals can challenge themselves, inspire others, and earn real cryptocurrency.

Our mission is to build a global community where daring is a currency. By combining blockchain smart contracts with real-time peer-to-peer media sharing, we empower users to create, perform, and judge dares in a transparent, trustless environment — no middlemen, no hidden fees, no centralized arbiters deciding who wins.

JustDare runs on Polygon, leveraging its low transaction costs and high throughput to make micro-transactions viable for every dare interaction. Every bounty, every viewer fee, and every prize payout is handled by auditable on-chain logic that anyone can verify.

---

## 2. Protocol Architecture

The JustDare protocol is built on a modular smart contract system deployed on Polygon. Rather than a single monolithic contract, the logic is split across purpose-built modules that inherit from a shared storage layer — enabling clean upgrades via the UUPS proxy pattern while preserving all user funds and state.

### 2.1 Contract Inventory

| Contract | Purpose |
|---|---|
| **JustDareV1_UUPS** | Main protocol contract — composes all dare logic modules |
| **JustDareFacadeV1_UUPS** | Off-loaded read-only queries with pagination and search |
| **MultiSigWallet** | Governance wallet with time-locked transactions |
| **TrophyV1_UUPS** | Soulbound ERC-721 achievement NFTs |
| **JustDareBanListV1_UUPS** | Modular ban list with batch operations |

### 2.2 Module Breakdown (JustDareV1_UUPS)

The main contract is assembled from six specialized modules:

- **JustDareStorage** — Canonical storage layout with a 199-slot gap reserved for future upgrades. Declares all state variables, custom errors, events, and the core \`JustDare\` struct (which contains nested mappings for participants, viewers, votes, and claim flags).
- **JustDareCore** — Dare creation and join flows. Two overloads of \`createJustDare\` (full params vs. defaults), plus \`joinAsParticipant\` and \`joinAsViewer\`.
- **JustDareVoting** — Vote casting with real-time top-3 leaderboard, tie-breaking logic, and judge integration.
- **JustDareClaims** — Every post-dare payout path: prize claims, minimum wage, viewer fee distribution, and bounty refunds.
- **JustDareAdmin** — Owner-only parameter tuning (platform fee, max duration, minimum bounty), emergency pause, judge management, and platform fee withdrawal.
- **JustDareQueries** — Lightweight on-chain read helpers (dare summaries, user statistics, room IDs).
- **JustDareTrophies** — Trophy trigger functions called at key lifecycle moments.

### 2.3 UUPS Upgrade Pattern

All upgradeable contracts use OpenZeppelin's UUPS pattern. The storage layer enforces a strict variable ordering rule — new variables must be appended, never inserted or reordered. A 199-slot \`__gap\` array provides ample room for future state additions without breaking proxy layout.

### 2.4 Facade Contract

Complex read operations (paginated dare listings, filtered searches, batch user statistics) are offloaded to a separate \`JustDareFacadeV1_UUPS\` contract. This keeps gas costs on the main contract low while enabling rich discovery features for the frontend.

---

## 3. Dare Lifecycle

A dare progresses through four phases: creation, participation, voting, and claims.

### 3.1 Creation

Any user can create a dare by calling \`createJustDare\` with:

- **Title** — A human-readable heading shown in listings.
- **Prompt** — The dare challenge description.
- **View Price** — The fee (in POL) a viewer must pay to access media and vote.
- **Minimum Percentage Wage** — A floor guarantee for participants (≥ 10% of the bounty after platform fees). Default: 10%.
- **End Date** — Unix timestamp when the dare closes. Must be in the future and within the maximum duration (default: 90 days). A shorthand overload defaults to 7 days.

The creator deposits a bounty in POL at the time of creation. A minimum bounty threshold (configurable by the owner, minimum 1 POL) prevents spam. The platform fee is deducted upfront and the remaining bounty is pre-allocated into a prize ladder and a minimum wage pool.

### 3.2 Participation

Joining a dare as a participant is **free** — no POL deposit is required, only standard Polygon gas fees. The process is a two-step flow orchestrated by the Tauri desktop client:

**Step 1 — On-Chain Registration**

The user's encrypted private key (stored locally with Argon2 key derivation and ChaCha20-Poly1305 AEAD encryption) is decrypted in memory after the user enters their wallet password (or unlocks via OS biometric authentication). The client then constructs and signs a transaction calling \`joinAsParticipant(dareId, roomId)\` on the smart contract. Gas is estimated on-chain with a 30% safety margin (defaulting to 300,000 gas if estimation fails), and the signed raw transaction is broadcast to Polygon via an RPC endpoint (with automatic fallback across multiple RPC providers).

The smart contract validates:
- The dare exists and has not expired.
- The caller has not already joined as a participant in this dare.
- The caller is not banned (checked against the modular \`JustDareBanList\` contract).

On success, the contract records the participant's address, their WebRTC room ID (used for live media streaming), initializes their vote count to zero, and automatically enrolls them in the minimum wage claim pool — ensuring they are eligible for the guaranteed minimum payout even if no votes are cast. The contract also updates the participant's on-chain statistics (dares participated) and the creator's participant count, triggering trophy evaluations for both the participant (joining milestones) and the creator (total participant milestones, single-dare participant records).

**Step 2 — WebRTC Room Auto-Join**

After the on-chain transaction is confirmed, the Tauri client automatically connects the user to the WebRTC signaling server and joins the live media room for that dare, using the room ID submitted on-chain. This enables real-time peer-to-peer video streaming between the participant and viewers.

**Auto-Reconnection on App Restart**

When the user unlocks their wallet (via password or biometric), the client automatically:
1. Connects (or reconnects) to the WebSocket signaling server.
2. Scans the local data store for all participating dares marked as public.
3. Rejoins the WebRTC rooms for each active public dare — ensuring the participant's media stream is restored without manual intervention.

This auto-reconnection also runs during app reloads and network recovery (with a maximum of 10 automatic reconnection attempts before requiring manual intervention).

### 3.3 Viewing & Voting

Viewers join by calling \`joinAsViewer(dareId, viewerViewTkn)\` and paying the dare's view price. The Tauri client performs **client-side pre-checks** before submitting the transaction: it queries the smart contract to determine if the caller is a designated judge or the dare creator. If either condition is true, the transaction is sent with zero POL value (no viewer fee). Otherwise, the full view price is attached. This avoids unnecessary failed transactions and gas waste.

The viewer must submit a unique, non-empty viewer token (preventing replay and duplicate viewers). The contract validates that at least one participant exists before allowing a viewer to join. On success, the viewer's on-chain statistics are updated (dares viewed, fees paid, highest single fee), and the creator's viewer count statistics are incremented — triggering trophy evaluations for viewer milestones and creator viewer milestones.

Each viewer can cast one vote for any participant via \`voteForParticipant(dareId, participantAddress)\`. The contract maintains a real-time top-3 leaderboard with tie-breaking by participant join order. A minimum of 10 POL in accumulated viewer fees must be present before fee distribution is allowed.

### 3.4 Claims

After the dare end date passes, funds are claimed through one of five pathways:

1. **Prize Claim** — Top-3 winners (or sole participant) claim their share of the bounty.
2. **Minimum Wage Claim** — If viewers exist but nobody voted, all participants equally share the minimum wage pool.
3. **Minimum Wage Refund** — The creator reclaims the bounty remainder above the minimum wage pool (no-vote scenario).
4. **Viewer Fee Distribution** — Creator gets 50%, platform gets 25%, participants split 25%.
5. **Bounty Refund (No Viewers)** — If zero viewers joined, the creator reclaims the bounty minus the platform fee.

All claim functions use OpenZeppelin's \`ReentrancyGuardUpgradeable\` and include per-address claim flags to prevent double-claims.

---

## 4. Tokenomics & Economic Model

JustDare uses POL (the native token of Polygon) as its sole currency. The economic model is designed to align incentives across three roles: creators, participants, and viewers.

### 4.1 Platform Fee

A configurable platform fee (default: 10%, maximum: 20%) is deducted from every bounty at creation time. A separate 25% share of accumulated viewer fees is allocated to the platform. All platform fees are withdrawable only by the contract owner via the governance multi-sig.

### 4.2 Prize Distribution

The bounty (after platform fee deduction) is split according to participant count:

| Participants | Prize Split |
|---|---|
| 1 | 100% to sole participant |
| 2 | 70% / 30% |
| 3+ | 60% / 30% / 10% |

Winners are determined by viewer votes. Tie-breaking uses participant join order (first-joined wins).

### 4.3 Minimum Wage Guarantee

The minimum wage is a safety net that is **only** invoked when a dare has viewers but zero votes were cast. In that scenario, instead of the normal top-3 prize split, all participants equally share the minimum wage pool. The minimum percentage wage is set by the creator at dare creation (≥ 10%), ensuring even participants who receive no votes walk away with something — but **only** in the viewers-but-no-votes scenario. If votes are cast, only the top 3 participants receive prizes (60%/30%/10%); the minimum wage pool is not distributed. The creator can reclaim the bounty remainder above the minimum wage pool via the minimum wage refund claim.

### 4.4 Viewer Fee Flow

Viewer fees accumulate per-dare and are distributed as follows:

- **50% → Dare Creator** — Rewards the creator for attracting an audience.
- **25% → Platform** — Funds infrastructure, development, and ecosystem growth.
- **25% → Participants** — Split equally among all participants, rewarding participation itself.

If the creator is also a participant, they receive both the 50% creator share and their proportional participant share in a single transaction.

### 4.5 No-Viewer Refund

If a dare expires with zero viewers, the creator can reclaim the full bounty minus the platform fee — ensuring funds aren't permanently locked while still covering protocol costs.

---

## 5. Trophy & Achievement System

JustDare features an on-chain achievement system implemented as soulbound (non-transferable) ERC-721 NFTs via the \`TrophyV1_UUPS\` contract. Trophies are auto-minted when users hit specific on-chain milestones.

### 5.1 Trophy Tracks

Trophies span three tracks:

- **Creator Track** — Awards for creating dares, attracting participants/viewers, highest single bounty, minimum wage claims, and bounty refunds.
- **Participant Track** — Awards for joining dares, placement wins (1st/2nd/3rd), total prizes won, and minimum wage claims.
- **Viewer Track** — Awards for viewing dares and cumulative viewer fees paid.

### 5.2 Soulbound Design

Trophy NFTs are permanently non-transferable. Once minted to an address, they cannot be sold, traded, or transferred. This ensures achievements represent genuine on-chain activity and cannot be gamed through secondary markets.

---

## 6. WebRTC Media Layer

JustDare's real-time media sharing is powered by WebRTC, ensuring direct peer-to-peer connections between participants and viewers.

### 6.1 Signaling Server

A custom Node.js signaling server (built on Socket.IO) orchestrates the initial WebRTC handshake. It handles three key operations:

- **join-room** — Standard room join with wallet signature verification.
- **join-room-participant** — Participants join by calling the smart contract's \`getMyRoomId\` function on-chain to retrieve their assigned room ID, ensuring only verified participants can host media.
- **request-room-media** — Viewers request access to a participant's media by calling the contract's \`confirmViewernGetRoomID\` function, which verifies the viewer has paid the viewer fee and returns the participant's room ID.

### 6.2 Wallet Authentication

Every WebSocket connection is authenticated via ECDSA signature verification. The client signs a message containing their wallet address, the contract address, and a timestamp. The server verifies the signature against the on-chain identity, with a 120-second timestamp window to prevent replay attacks.

### 6.3 Privacy & Encryption

- The signaling server never touches actual media content — it only exchanges connection metadata (SDP offers/answers and ICE candidates).
- All WebRTC media streams are encrypted via DTLS-SRTP.
- Connection state recovery supports up to 2 minutes of disconnection without requiring re-authentication.

---

## 7. Governance & Multi-Sig

### 7.1 MultiSigWallet

Protocol ownership is secured by a \`MultiSigWallet\` contract requiring M-of-N confirmations (up to 5 owners). All sensitive operations — fee changes, contract upgrades, fund withdrawals — must go through the multi-sig.

Two time-lock tiers provide security:

- **Standard (48 hours)** — Regular parameter updates, fee adjustments.
- **Admin (7 days)** — Critical operations like owner changes, with a 3.5× multiplier on the standard lock.

Transactions expire after 30 days if not executed, preventing stale operations from being triggered. Any multi-sig owner can cancel a pending transaction before execution.

### 7.2 Emergency Controls

The contract includes a pause mechanism that blocks new dare creation and joins while allowing claims to continue — ensuring users can always retrieve their funds. If the pause lasts 90+ days, an emergency drain function becomes available as a last-resort fund recovery mechanism.

### 7.3 Judge System

A designated set of judge addresses can join dares as viewers without paying viewer fees. Judges are managed by the contract owner and are intended for dispute resolution and content moderation roles.

### 7.4 Ban List

A modular \`JustDareBanListV1_UUPS\` contract provides on-chain address banning with batch add/remove operations. The main contract checks the ban list before allowing any dare creation, participation, or viewing.

### 7.5 Roadmap to Decentralization

- **Phase 1 (Current)** — Multi-sig governance with time-locked operations; community feedback drives parameter tuning.
- **Phase 2** — Launch of the JustDare Governance Token; fee parameters and protocol upgrades become voteable by token holders.
- **Phase 3** — Full on-chain DAO with delegated voting, treasury management, and community-driven protocol evolution.

---

## 8. Security Model

Security is foundational to JustDare's design. The protocol implements defense-in-depth across smart contracts, server infrastructure, and client applications.

### 8.1 Smart Contract Security

- **Reentrancy Protection** — All payout functions use OpenZeppelin's \`ReentrancyGuardUpgradeable\`, preventing reentrancy attacks on claim flows.
- **Custom Errors** — Gas-optimized custom errors replace string-based require messages, reducing transaction costs.
- **UUPS Storage Gaps** — A 199-slot storage gap ensures safe future upgrades without layout corruption.
- **No Direct Transfers** — The contract rejects direct POL transfers via \`receive()\`, preventing accidental fund locks.
- **Double-Claim Prevention** — Per-address claim flags on prizes, minimum wages, viewer fees, and refunds prevent any function from paying out twice.
- **Input Validation** — Every external function validates parameters (non-empty strings, future dates, sufficient payments, valid addresses).

### 8.2 Authentication & Key Management

- **Wallet-Based Identity** — All actions are authorized by the caller's wallet address; no passwords, no centralized accounts. Private keys never leave the user's device.
- **Client-Side Key Encryption** — Private keys are encrypted locally using Argon2 key derivation (with random 16-byte salt) and ChaCha20-Poly1305 AEAD encryption (with random 12-byte nonce). Encrypted keys are stored per-user in the app's local data store, tied to the authenticated user session.
- **Biometric Unlock** — The Tauri client supports OS-level biometric authentication (fingerprint, face recognition) to unlock the wallet without entering the master password, using the platform's secure credential store.
- **Password Rate Limiting** — Wallet password retrieval is rate-limited to 5 attempts, after which a 60-second cooldown is enforced before further attempts are allowed.
- **Memory Zeroing** — After signing a transaction, the raw private key bytes are explicitly zeroed out in memory to prevent extraction through memory dumps.
- **RPC Fallback** — The client maintains multiple RPC endpoints and automatically falls back to the next available provider if the primary RPC fails, ensuring reliable transaction broadcasting without exposing users to single points of failure.
- **ECDSA Signature Verification** — The signaling server verifies cryptographic signatures against on-chain addresses before allowing WebSocket connections.
- **Timestamp Validation** — Server-side block timestamp checks ensure authentication messages are fresh (within 120 seconds).

### 8.3 Infrastructure Security

- **Rate Limiting** — Both the HTTP API (100 requests/minute per IP) and WebSocket signaling (100 points/60 seconds per socket) enforce strict rate limits.
- **Report Rate Limiting** — Report submissions are capped at 5 per hour per IP to prevent spam.
- **API Key Authentication** — All admin endpoints (report management, statistics) require a server-side API key.
- **Graceful Shutdown** — The signaling server notifies all connected clients before shutting down, allowing clean disconnections.

### 8.4 User Statistics & Transparency

Every user's on-chain activity is tracked in a comprehensive \`UserStats\` struct — dares created, participated, viewed; bounties earned; placement wins; fees paid and earned. This data powers the trophy system and provides full transparency into each user's contribution to the ecosystem.

---

*This is a living document. The latest version will always be available on our blog and GitHub repository.*
`,T="n5QeAYTqoWc",Z=`https://www.youtube.com/embed/${T}?si=1W-3tXJLW1IVYZ03&autoplay=1`,m="JustDare - Official Trailer 2 | Features & UI Showcase",j=[{id:"whitepaper",label:"Whitepaper"},{id:"tutorials",label:"Tutorials"},{id:"release-notes",label:"Release notes"}],K=j.map(a=>a.id);function Y(a){const[n,d]=c.useState(a[0]??"");return c.useEffect(()=>{const s=a.map(r=>{const i=document.getElementById(r);if(!i)return null;const l=new IntersectionObserver(([o])=>{o.isIntersecting&&d(r)},{rootMargin:"-20% 0px -70% 0px",threshold:0});return l.observe(i),l}).filter(r=>r!==null);return()=>s.forEach(r=>r.disconnect())},[a]),n}function Q(){const a=c.useRef(null),n=x();return c.useEffect(()=>{const d=a.current;if(!d)return;let s=0;const r=()=>{s=0;const l=document.documentElement.scrollHeight-window.innerHeight,o=l>0?Math.min(1,Math.max(0,window.scrollY/l)):0;d.style.transform=`scaleX(${o})`},i=()=>{s||(s=requestAnimationFrame(r))};return window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i,{passive:!0}),r(),()=>{window.removeEventListener("scroll",i),window.removeEventListener("resize",i),cancelAnimationFrame(s)}},[]),n?null:e.jsx("div",{ref:a,className:"reading-progress","aria-hidden":"true"})}function X(){const[a,n]=c.useState(!1);return e.jsx("div",{className:L("yt",a&&"is-playing"),children:a?e.jsx("iframe",{src:Z,title:m,allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0}):e.jsxs("button",{type:"button",className:"yt__start",onClick:()=>n(!0),"aria-label":`Play: ${m}`,children:[e.jsx("img",{className:"yt__poster",src:`https://i.ytimg.com/vi/${T}/hqdefault.jpg`,alt:"",width:480,height:360,loading:"lazy",decoding:"async"}),e.jsx("span",{className:"yt__play","aria-hidden":"true",children:e.jsx(O,{size:24,fill:"currentColor",strokeWidth:1.5})})]})})}function se(){const{readIndices:a,readCount:n}=U(),d=Y(K),s=x(),r=s?{duration:0}:{duration:.32,ease:I},[i,l]=c.useState(!1),[o,g]=c.useState(!1),k=c.useMemo(()=>{const t=p.map((h,_)=>({...h,index:_})),u=t.filter(h=>!a.includes(h.index)),C=t.filter(h=>a.includes(h.index));return[...u,...C].slice(0,4)},[a]);c.useEffect(()=>{if(!o)return;const t=setTimeout(()=>g(!1),2e3);return()=>clearTimeout(t)},[o]);const P=()=>{const t=!i;l(t),t||setTimeout(()=>{document.getElementById("whitepaper")?.scrollIntoView({behavior:s?"auto":"smooth",block:"start"})},r.duration*1e3+20)},S=async()=>{await J(b)&&g(!0)};return e.jsxs(e.Fragment,{children:[e.jsx(D,{route:"blog"}),e.jsxs("div",{className:"sr-only","aria-hidden":"true",children:[e.jsx("h2",{children:"JustDare Blog — Whitepaper, Tutorials & Release Notes for the App That Pays Real Money"}),e.jsx("p",{children:"The JustDare blog is your complete resource for the app that pays you real money for completing online challenges and dares. Read the full whitepaper explaining how blockchain smart contracts enable trustless dare creation, how WebRTC powers secure peer-to-peer streaming, and how you get paid in POL crypto rewards on the Polygon network — no scams, no gimmicks."}),e.jsx("p",{children:"Browse our complete tutorial library covering everything from wallet setup to creating dares, earning crypto rewards, managing media uploads, understanding payouts, and earning soulbound NFT trophies. Track the latest v1.0.5 release notes. Whether you're looking for apps that pay you real money or the best side hustle app, JustDare delivers."}),e.jsx("p",{children:"The JustDare blog covers: how to earn real money online, apps that pay you real money, get paid to do dares, crypto earning guides, side hustle apps 2026, blockchain dare platform tutorials, Web3 creator economy insights, make money from your phone, and POL token tips."})]}),e.jsxs("div",{className:"page blog",children:[e.jsx(Q,{}),e.jsxs("div",{className:"container",children:[e.jsx(V,{eyebrow:"Blog",title:"Insights, guides & updates",lede:"Everything you need to master the art of daring — from whitepaper deep-dives to step-by-step tutorials and the latest release notes."}),e.jsxs("div",{className:"with-contents",children:[e.jsx(M,{links:j,activeId:d}),e.jsxs("div",{className:"with-contents__body",children:[e.jsxs("section",{id:"whitepaper",className:"blog__section","aria-labelledby":"whitepaper-title",children:[e.jsxs("header",{className:"blog__section-head",children:[e.jsx("h2",{id:"whitepaper-title",children:"Whitepaper"}),e.jsx("p",{className:"blog__section-sub",children:"The foundation of JustDare"})]}),e.jsx("p",{className:"blog__intro",children:"The JustDare whitepaper outlines the complete vision, technical architecture, and economic model behind the platform. It details how blockchain smart contracts enable trustless dare creation, how WebRTC powers secure peer-to-peer media sharing, and how the POL-based incentive system rewards courage and community participation."}),e.jsx("ul",{className:"topic-list",children:H.map(t=>e.jsxs("li",{children:[e.jsx($,{size:18,strokeWidth:1.75,"aria-hidden":"true"}),e.jsx("span",{children:t})]},t))}),e.jsxs("button",{type:"button",className:"btn btn--secondary","aria-expanded":i,"aria-controls":"whitepaper-full",onClick:P,children:[i?"Collapse whitepaper":"Read full whitepaper",i?e.jsx(B,{size:18,"aria-hidden":"true"}):e.jsx(A,{size:18,"aria-hidden":"true"})]}),e.jsx(R,{initial:!1,children:i&&e.jsx(N.div,{id:"whitepaper-full",role:"region","aria-labelledby":"whitepaper-title",className:"blog__expand",initial:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},transition:r,children:e.jsxs("div",{className:"blog__expand-inner",children:[e.jsxs("button",{type:"button",className:`link-button${o?" is-copied":""}`,onClick:S,children:[o?e.jsx(y,{size:14,"aria-hidden":"true"}):e.jsx(E,{size:14,"aria-hidden":"true"}),o?"Copied!":"Copy Markdown"]}),e.jsx(F,{text:b})]})})})]}),e.jsxs("section",{id:"tutorials",className:"blog__section","aria-labelledby":"tutorials-title",children:[e.jsxs("header",{className:"blog__section-head",children:[e.jsx("h2",{id:"tutorials-title",children:"Tutorials"}),n>0&&e.jsxs("span",{className:"blog__count",children:[n,"/",p.length," read"]}),e.jsx("p",{className:"blog__section-sub",children:n===0?"Start learning — pick a tutorial below":`Keep going — ${p.length-n} tutorials remaining`})]}),e.jsx(X,{}),e.jsx("p",{className:"blog__caption",children:m}),e.jsx("p",{className:"blog__intro",children:n===0?"Get started with these recommended tutorials:":"Continue where you left off — unread tutorials shown first:"}),e.jsx("ul",{className:"tutorial-list",children:k.map(t=>{const u=a.includes(t.index);return e.jsx("li",{children:e.jsxs(f,{to:`/how-it-works#tutorial-${t.index}`,className:"tutorial-row",children:[e.jsx("span",{className:"tutorial-row__icon","aria-hidden":"true",children:t.icon}),e.jsxs("span",{className:"tutorial-row__text",children:[e.jsxs("span",{className:"tutorial-row__title",children:[t.title,u&&e.jsx(y,{size:14,strokeWidth:2.5,className:"is-read","aria-label":"Read"})]}),e.jsx("span",{className:"tutorial-row__desc",children:t.description})]}),e.jsx(w,{size:18,className:"tutorial-row__arrow","aria-hidden":"true"})]})},t.index)})}),e.jsxs(f,{to:"/how-it-works",className:"link-button blog__all",children:["View all ",p.length," tutorials",e.jsx(w,{size:16,"aria-hidden":"true"})]})]}),e.jsxs("section",{id:"release-notes",className:"blog__section","aria-labelledby":"release-notes-title",children:[e.jsxs("header",{className:"blog__section-head",children:[e.jsx("h2",{id:"release-notes-title",children:"Release notes: V1.0.5"}),e.jsx("p",{className:"blog__section-sub",children:"What's new in the latest build"})]}),e.jsx("p",{className:"blog__intro",children:"Version 1.0.5 is our biggest update yet — on-chain trophies, upgradeable smart contracts, biometric security, major WebRTC and Android fixes, and a complete UI overhaul. Here's everything that changed:"}),e.jsx("ul",{className:"note-list",children:W.map((t,u)=>e.jsxs("li",{children:[e.jsx("span",{className:"note-list__icon","aria-hidden":"true",children:t.icon}),e.jsx("span",{children:t.text})]},u))}),e.jsxs("p",{className:"callout",children:[e.jsx(z,{size:16,"aria-hidden":"true"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Coming in V1.0.6 [Performance & Finance]:"})," FFmpeg media compressions, passkey authentication, Private Dares, Live Streaming capabilities (Public & Private — Big Brother competition style), Trails Money integration (sends directly to your JustDare wallet), Liquid Staking for dare use, and an Affiliate Program."]})]})]})]})]})]})]})]})}export{se as default};