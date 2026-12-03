import{c as u,j as a,n as k,r as m,P as S,s as x,t as M,f as W,T as D}from"./index-CMRx8zs-.js";const j=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],I=u("book-open",j);const A=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],O=u("camera",A);const R=[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]],E=u("coins",R);const L=[["path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",key:"1cjeqo"}],["path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",key:"19qd67"}]],N=u("link",L);const V=[["path",{d:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",key:"q3az6g"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",key:"1h4pet"}],["path",{d:"M12 17.5v-11",key:"1jc1ny"}]],z=u("receipt",V);const B=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],Y=u("shield-alert",B);const q=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],F=u("shield-check",q);const _=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]],H=u("wallet",_),g=/(\*\*(.+?)\*\*|`([^`]+)`)/g,v=/^(?:[\p{Extended_Pictographic}\u{FE0F}\u{200D}])+\s*/u,G=/^(#{1,3})\s+(.*)$/,T=/^[-•]\s+/,P=/^\d+\.\s+/,J=/^:?-{2,}:?$/;function y(t){const r=[];let o=0,i=0,e;for(g.lastIndex=0;(e=g.exec(t))!==null;)e.index>o&&r.push(t.slice(o,e.index)),e[2]!==void 0?r.push(a.jsx("strong",{children:e[2]},`b${i++}`)):e[3]!==void 0&&r.push(a.jsx("code",{children:e[3]},`c${i++}`)),o=e.index+e[0].length;return o<t.length&&r.push(t.slice(o)),r.length?r:[t]}function f(t){return T.test(t)?"ul":P.test(t)?"ol":null}function $(t){return t.replace(T,"").replace(P,"")}function U(t){return t.replace(/^\|/,"").replace(/\|$/,"").split("|").map(r=>r.trim())}function K(t,r){const o=t.replace(/\r\n?/g,`
`).split(`
`),i=[];let e=0;for(;e<o.length;){const n=o[e].trim();if(!n){e++;continue}if(n.startsWith("|")){const s=[];for(;e<o.length&&o[e].trim().startsWith("|");){const h=U(o[e].trim());h.every(w=>J.test(w))||s.push(h),e++}const[d=[],...p]=s;i.push({kind:"table",head:d.map(y),rows:p.map(h=>h.map(y))});continue}const l=f(n);if(l){const s=[];let d=e;for(;d<o.length;){const p=o[d].trim();if(!p){let h=d;for(;h<o.length&&!o[h].trim();)h++;if(h<o.length&&f(o[h].trim())===l){d=h;continue}break}if(f(p)!==l)break;s.push($(p)),d++}i.push({kind:l,items:s.map(y)}),e=d;continue}if(/^-{3,}$/.test(n)){i.push({kind:"hr"}),e++;continue}const c=G.exec(n);if(c){i.push({kind:"h",level:c[1].length,plain:c[2].trim(),nodes:y(c[2])}),e++;continue}if(r&&v.test(n)){const s=n.replace(v,"").trim(),d=s.length>0&&s.length<=60&&!/[.!?]$/.test(s);i.push(d?{kind:"h",level:3,plain:s,nodes:y(s)}:{kind:"p",level:1,nodes:y(s)}),e++;continue}i.push({kind:"p",level:1,nodes:y(n)}),e++}return i}function b(t,r,o){switch(t.kind){case"hr":return a.jsx("hr",{},r);case"ul":case"ol":{const i=t.kind;return a.jsx(i,{children:t.items.map((e,n)=>a.jsx("li",{children:e},n))},r)}case"table":return a.jsx("div",{className:"table-scroll",children:a.jsxs("table",{children:[t.head.length>0&&a.jsx("thead",{children:a.jsx("tr",{children:t.head.map((i,e)=>a.jsx("th",{scope:"col",children:i},e))})}),a.jsx("tbody",{children:t.rows.map((i,e)=>a.jsx("tr",{children:i.map((n,l)=>a.jsx("td",{children:n},l))},e))})]})},r);case"h":{const e=`h${Math.min(4,t.level+o)}`;return a.jsx(e,{children:t.nodes},r)}default:return a.jsx("p",{children:t.nodes},r)}}function ee({text:t,headingOffset:r=1,tutorial:o=!1,stepMedia:i}){const e=K(t,o);let n=!1;const l=[];for(let c=0;c<e.length;){const s=e[c],d=s.kind==="h"?i?.[s.plain]:void 0;if(d){n=!0;const p=c;for(c++;c<e.length&&e[c].kind!=="h"&&e[c].kind!=="hr";)c++;l.push(a.jsxs("div",{className:"prose__step",children:[a.jsx("div",{className:"prose__step-body",children:e.slice(p,c).map((h,w)=>b(h,p+w,r))}),a.jsx("div",{className:"prose__step-media",children:d})]},p));continue}l.push(b(s,c,r)),c++}return a.jsx("div",{className:k("prose",n&&"prose--illustrated"),children:l})}const Z=t=>[`https://i.ytimg.com/vi/${t}/mqdefault.jpg 320w`,`https://i.ytimg.com/vi/${t}/sddefault.jpg 640w`,`https://i.ytimg.com/vi/${t}/maxresdefault.jpg 1280w`].join(", ");function te({id:t,title:r,tag:o,sizes:i="(min-width: 1024px) 50rem, 100vw",className:e}){const[n,l]=m.useState(!1);return a.jsx("div",{className:k("video-frame",n&&"is-playing",e),children:n?a.jsx("iframe",{src:`https://www.youtube.com/embed/${t}?autoplay=1`,title:r,allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0}):a.jsxs("button",{type:"button",className:"video-frame__start",onClick:()=>l(!0),"aria-label":`Play: ${r}`,children:[a.jsx("img",{className:"video-frame__poster",src:`https://i.ytimg.com/vi/${t}/maxresdefault.jpg`,srcSet:Z(t),sizes:i,alt:"",width:1280,height:720,loading:"lazy",decoding:"async",onError:c=>{const s=c.currentTarget;s.onerror=null,s.removeAttribute("srcset"),s.src=`https://i.ytimg.com/vi/${t}/hqdefault.jpg`}}),a.jsx("span",{className:"video-frame__play","aria-hidden":"true",children:a.jsx(S,{size:24,fill:"currentColor",strokeWidth:1.5})}),o&&a.jsx("span",{className:"video-frame__tag glass",children:o})]})})}const ae=[{icon:a.jsx(x,{style:{width:"1.25rem",height:"1.25rem"}}),title:"Getting Started with JustDare",description:"From download to your first dare — everything you need to set up your account, wallet, and start exploring.",color:"#06b6d4",detailedContent:`JustDare is a decentralized platform where Creators set challenges, Participants prove their courage, and Viewers decide who wins the bounty. Here's how to get started:

📱 Download & Install
Download the JustDare APK from our official GitHub releases page. Install it on your Android device — the app is built with Tauri for a native, lightweight experience.

🔐 Two-Layer Security Setup
JustDare uses two separate security layers — both work entirely offline:

• Local Account Security — Your username and password secure your local profile, app settings, and encrypted media files. This is not network-dependent.

• Wallet Security — A separate wallet password encrypts your private keys used for signing blockchain transactions on the Polygon network. This is also fully offline.

⚠️ Important: Use different passwords for each layer. If you lose both your passwords and don't have your private keys backed up — not even we can recover your account. There is no reset button.

👛 Wallet Setup
After creating your account, you'll be prompted to set up a wallet:

1. Create a new wallet — the app generates a fresh private key for you.
2. Import an existing wallet — paste your private key to restore a previous wallet.
3. Fund with POL — send POL (the native token of the Polygon network) to your wallet address. You'll need POL for gas fees on all smart contract operations (creating dares, joining, voting, claiming rewards).

You can get POL from major exchanges like Binance, Coinbase, or OKX and withdraw directly to your JustDare wallet address.

🧭 Navigation Overview
• Landing Page — Browse public dares, see what's trending.
• Menu (burger icon) — Access all sections: Manage Participants, Viewer Library, My Dares, Wallet, Onboarding tutorials.
• Public Dares — The main feed where you discover and join dares as a participant or viewer.

You're now ready to create, compete, or vote!`},{icon:a.jsx(M,{style:{width:"1.25rem",height:"1.25rem"}}),title:"Creating Your First Dare",description:"Learn how to craft an engaging dare, set bounties, configure rules, and publish it to the blockchain.",color:"#a855f7",detailedContent:`As a Creator, you set the challenge and put up the bounty. Here's the full creation flow:

📝 Step 1: Open the Create Dare Modal
Tap the "Create Dare" button (usually accessible from the home screen or the final onboarding page). The CreateDareModal opens with a multi-step form.

📝 Step 2: Fill in the Details
• Title — A catchy, clear name for your dare.
• Description (Prompt) — Explain what participants need to do. Be specific — this is what viewers will judge against.
• Bounty Amount — The total POL prize pool participants compete for. This is held in decentralized escrow by the smart contract.

💰 Step 3: Configure Economics
• View Price — The POL amount viewers pay to access participant media and vote. This generates additional revenue for you and the platform.
• Minimum Participant Wage — A percentage (≥10%) of the bounty reserved as a safety net. This is **only** paid out when the dare has viewers but **zero votes** were cast — in that case, all participants equally share the minimum wage pool instead of the normal top-3 prize split. If votes are cast, only the top 3 participants win prizes; the minimum wage pool is not used.
• End Date — When the dare closes and voting ends.

⚠️ Zero Fee Warning
If you set a very low or zero bounty, the app will show a ZeroFeeCreatorWarningModal reminding you that participants may not be incentivized to join.

💳 Step 4: Checkout & Sign
Review all parameters on the CheckoutView screen. When you confirm:
1. The app builds a blockchain transaction with all dare parameters.
2. You sign the transaction with your wallet password (or biometrics if enabled).
3. The smart contract creates the dare, locks the bounty in escrow, and emits an on-chain event.
4. Your dare appears in the Public Dares feed for everyone to discover.

💸 Fee Breakdown
• Platform fee: 10% of the bounty is deducted upfront.
• After the dare ends, you earn 50% of all accumulated viewer fees.

Once live, you can monitor your dare from the "My Dares" page — track participants, viewers, and votes in real time.`},{icon:a.jsx(W,{style:{width:"1.25rem",height:"1.25rem"}}),title:"Earning Rewards as a Participant",description:"From joining a dare to recording your entry, going public, and claiming your bounty.",color:"#22c55e",detailedContent:`Participants are the heart of JustDare — they perform the dares, create the content, and compete for the bounty. Here's the complete participant journey:

✅ Step 1: Join a Dare
Browse Public Dares on the landing page. When you find one you want to tackle, join as a participant. The smart contract registers your wallet address as a participant for that dare.

📍 Step 2: Navigate to Manage Participants
After joining, tap the menu burger icon and go to the "Manage Participant" page. You'll see all dares you've joined as cards showing the dare title, description, prize pool, and status.

📸 Step 3: Record Your Entry
On each dare card, tap the camera icon to record your dare entry. The app captures your media (video or photo) directly — no need to switch to another app.

🔒 Step 4: Media is Encrypted Automatically
All media you upload is encrypted locally on your device using nonce-based encryption before being stored. Your files are never saved in plain text.

🔖 Step 5: Review & Set Primary
After saving, your media appears in the media list on the dare card. You can:
• Preview your media before publishing.
• Tap the bookmark icon to set a specific media file as your "primary" — this is the one shared with viewers.
• Upload multiple entries and choose the best one.

🌐 Step 6: Go Public
When you're happy with your entry, tap the settings icon on the dare card to toggle your visibility to Public. This tells the system you're ready for viewers to request your media.

⚠️ Zero Fee Warning
If the dare has a very low bounty, you'll see a ZeroFeeParticipantWarningModal letting you know the potential earnings before you commit.

📡 Step 7: Stay in the Game
Leave the app running in the background! Viewers connect to you via peer-to-peer WebRTC to pull your media. If the app is closed, viewers can't access your entry. The more viewers who watch and vote for you, the higher you rank.

🏆 Step 8: Claim Your Winnings
After the dare ends and votes are tallied:
1. Go to "My Dares" to see the results.
2. The ParticipantClaimModal shows your placement and earnings.
3. Sign the claim transaction to withdraw your POL directly to your wallet.

💰 Payout Structure
• 1st Place: 60% of the bounty pool
• 2nd Place: 30% of the bounty pool
• 3rd Place: 10% of the bounty pool
• Minimum wage guarantee: Only applies when the dare has viewers but **zero votes** were cast. In that scenario, all participants equally share the minimum wage pool instead of the top-3 prize split. If votes are cast, only the top 3 win prizes.`},{icon:a.jsx(I,{style:{width:"1.25rem",height:"1.25rem"}}),title:"Viewer's Guide to Voting & Engagement",description:"How to browse dares, pay viewer fees, watch participant media, and vote for the best.",color:"#f59e0b",detailedContent:`Viewers are the jury of JustDare — they watch, evaluate, and vote to decide who earns the bounty. Here's your complete viewer journey:

🔍 Step 1: Navigate to Viewer Library
Tap the menu burger icon and select "Viewer Library." This page shows all dares you've registered as a viewer for, displayed as cards with title, description, prize pool, and status.

🎯 Step 2: Find Your Dare
Scroll through the dare cards or use the search bar to find a specific dare by name or ID. Each card shows key info: prize pool, viewer price, participant count, viewer count, and total votes.

💳 Step 3: Pay the Viewer Fee
To access participant media and vote, you pay a small POL fee set by the dare creator. This is a one-time payment per dare. The transaction is processed through the smart contract — no middlemen.

📺 Step 4: Request Participant Media
Click the dare title to open the media players. You'll see a list of registered participants. For each participant:
1. Tap "Request Media" — the app sends a request through the signaling server.
2. The server verifies your viewer status on-chain via the confirmViewernGetRoomID contract function.
3. If verified, a WebRTC peer-to-peer connection is established directly to the participant's device.
4. The media streams to you in real time — no centralized server ever touches the content.

⚠️ Availability Note: Participants must have their app running and be marked as "available" for you to pull their media. If a participant is offline, you'll see a "not available" indicator.

👍 Step 5: Vote for the Best
After watching the entries, cast your vote for the participant you think performed the best:
• You get one vote per dare — use it wisely.
• The VoteConfirmModal shows your choice and asks for confirmation.
• Your vote is recorded on-chain and directly influences the prize distribution.
• "Be Just" — vote based on the dare criteria, not favoritism.

📊 Step 6: Check the Leaderboard
The ViewerLeaderboard shows real-time vote tallies for all participants. Watch as votes come in and see who's leading the pack.

🏆 Viewer Fees at Work
Your viewer fee is split three ways:
• 50% goes to the dare creator as revenue.
• 25% goes to the platform for development and infrastructure.
• 25% is added to the bounty pool — increasing the prize for participants.`},{icon:a.jsx(O,{style:{width:"1.25rem",height:"1.25rem"}}),title:"Managing Media Uploads & Privacy",description:"Encrypted storage, bookmarking your primary entry, visibility controls, and how media reaches viewers.",color:"#ec4899",detailedContent:`Every piece of media you upload on JustDare is protected by client-side encryption. Here's how media management works:

🔐 Encryption by Default
When you record or upload media (video/photo) for a dare:
1. The file is encrypted locally on your device using a unique nonce before being written to storage.
2. The encrypted file path, nonce, MIME type, and metadata are tracked — but the raw file is never stored in plain text.
3. Only authorized viewers (verified on-chain) can trigger a decryption and streaming request.

📋 Media List View
On each dare card in the Manage Participants page, you'll find a media list showing all your uploads for that dare:
• File name and type (video/photo)
• Whether the media is active or archived
• Bookmark status (which one is your primary entry)

🔖 Setting Your Primary Media
Tap the bookmark icon on any media file to set it as your primary entry. This is the specific file that gets shared with viewers when they request your media. Think of it as your "best take" — you can change it anytime before the dare ends.

👁️ Preview & Review
Use the preview button to review your media before publishing. The ParticipantPreviewModal opens a full-screen viewer so you can check quality and content. If you're not happy, record a new take and set it as primary instead.

🗑️ Delete Media
Made a mistake? Use the delete function (with confirmation via DeleteConfirmModal) to remove a media file. Note: once viewers have already streamed a file, deleting it only removes it from future requests.

🌐 Visibility Controls
Each dare card has a settings icon that lets you toggle your visibility:
• Private — Viewers cannot request your media (you're still registered as a participant).
• Public — Viewers can stream your primary media via P2P.

Toggle to Public only when you're ready for viewers to see your entry. You can switch back to Private at any time.

🔒 How Media Reaches Viewers
1. A viewer requests your media through the app.
2. The signaling server verifies the viewer's on-chain status.
3. If authorized, a direct WebRTC connection is established between your device and the viewer's device.
4. Your encrypted media is decrypted in-memory and streamed directly — no server ever stores or touches the content.

This means your media stays on your device until a verified viewer requests it. There is no cloud storage, no CDN, no intermediary.`},{icon:a.jsx(D,{style:{width:"1.25rem",height:"1.25rem"}}),title:"Understanding Trophies & The Trophy Cabinet",description:"On-chain NFT trophies, tier system, how to earn them, and showcasing your achievements.",color:"#eab308",detailedContent:`JustDare rewards top performers with on-chain trophy NFTs — digital badges of courage that live on the Polygon blockchain forever. Here's everything you need to know:

🏆 What Are Trophies?
Trophies are non-fungible tokens (NFTs) minted by the TrophyContract on Polygon. They represent your achievements in completed dares and are permanently tied to your wallet address. Unlike off-chain badges, these are verifiable, **non-transferable (soulbound)**, and truly yours — once minted to your address, they cannot be sold, traded, or transferred.

🥉 Trophy Tiers
JustDare features four tiers of trophies, each representing a different level of achievement:
• Bronze — Awarded for strong performances and consistent participation.
• Silver — Earned by placing in the top ranks of competitive dares.
• Gold — Reserved for first-place winners of high-bounty dares.
• Platinum — The rarest tier, awarded only to the most exceptional dare performances.

🏅 How to Earn Trophies
Trophies are earned through on-chain milestones but must be **manually claimed** by the user:
1. The smart contract tallies all viewer votes and finalizes results.
2. Placement results are computed (1st, 2nd, 3rd place).
3. Based on the dare's bounty size, competition level, and your placement, you become **eligible** for a specific tier trophy.
4. Navigate to the Trophies section in the app to view your eligible trophies.
5. Tap "Mint" on an eligible trophy — the app estimates gas, then you sign the minting transaction.
6. The TrophyContract mints the soulbound NFT to your address. You'll see a TrophyOverlay animation celebrating your achievement.

💡 Tip: Check the Trophies section after each dare ends — unclaimed trophies wait for you to mint them.

🎁 Trophy Cabinet
Your trophy collection is displayed in the ViewerTrophyCabinet — a visual showcase of all your on-chain achievements:
• View all trophies sorted by tier and date earned.
• Each trophy displays the dare it was earned from, your placement, and the tier.
• Other users can view your cabinet to see your track record.

📱 Viewing Trophies in the App
• From the menu, navigate to the Trophies section to see your personal cabinet.
• Trophy overlays appear when you earn a new one — celebrate your wins!
• Each trophy is linked to the dare it came from, so you can always look back at the challenge that earned it.

🔄 On-Chain Verification
Since trophies are NFTs on Polygon:
• Anyone can verify your trophies on a blockchain explorer.
• They **cannot be transferred** — trophies are soulbound and permanently locked to the wallet that earned them.
• They serve as proof of your daring history and community reputation.`},{icon:a.jsx(F,{style:{width:"1.25rem",height:"1.25rem"}}),title:"Wallet Security & Biometrics",description:"Two-password system, biometric unlock, private key management, and why backups are critical.",color:"#ef4444",detailedContent:`Security is foundational to JustDare. The app is designed so that you — and only you — control your funds and data. There is no central server that can reset your password or recover your keys.

🔐 The Two-Password System
JustDare uses two completely independent security layers:

1. Local Account Password
• Secures your user profile, app settings, and encrypted media files.
• Required to open the app and access your account.
• Works entirely offline — no network needed.

2. Wallet Password
• Encrypts your private keys used for signing blockchain transactions.
• Required for every on-chain operation: creating dares, joining, voting, claiming rewards.
• Also works offline — the encryption/decryption happens locally on your device.

⚠️ Critical: Use different passwords for each layer. If someone gets your account password, they still can't access your funds without the wallet password.

🛡️ Why This Matters
JustDare has no centralized backend storing your credentials. Everything is encrypted locally. If you lose your passwords and don't have your private keys backed up — not even God can help you. We cannot reset your password. We cannot recover your keys. This is the price of true decentralization.

👆 Biometric Unlock
For convenience, JustDare supports biometric authentication (fingerprint/face recognition) for wallet operations:
• Enable biometrics via the EnableWalletBiometricsModal in wallet settings.
• Once enabled, you can sign transactions with a quick fingerprint or face scan instead of typing your wallet password.
• The DisableWalletBiometricsModal lets you turn this off anytime.
• Biometrics are stored securely in your device's secure enclave — they never leave your phone.

🔑 Private Key Management
Your private key is the master key to your funds and trophies:
• Create Wallet — The app generates a new random private key, encrypted with your wallet password.
• Import Wallet — Paste an existing private key to restore a previous wallet.
• Export — You can export your private key from the wallet section (secured by wallet password or biometrics). Store it somewhere safe — offline, encrypted, preferably on paper.

📱 Best Practices
1. Back up your private key immediately after creating a wallet.
2. Store the backup in a secure, offline location (not in a cloud note or screenshot).
3. Use a strong, unique wallet password — at least 12 characters.
4. Enable biometrics for daily convenience, but keep the password as fallback.
5. Never share your private key or wallet password with anyone.`},{icon:a.jsx(E,{style:{width:"1.25rem",height:"1.25rem"}}),title:"How Dare Payouts Work",description:"The complete breakdown of bounty splits, viewer fee distribution, claiming rewards, and platform fees.",color:"#10b981",detailedContent:`All financial operations on JustDare are handled by audited smart contracts on the Polygon blockchain. Funds are held in decentralized escrow and distributed automatically based on the rules encoded in the contract. No human intervention, no delays, no disputes.

💰 Where the Money Comes From
A dare's prize pool is funded from two sources:

1. Creator's Bounty — The initial POL deposit when creating the dare (minus 10% platform fee).
2. Viewer Fees — Each viewer pays a POL amount set by the creator. A portion is added to the bounty pool.

🏆 Bounty Distribution (Participant Rewards)
After the dare ends and all votes are tallied, the bounty pool is split among the top three participants:

• 1st Place — 60% of the total bounty pool
• 2nd Place — 30% of the total bounty pool
• 3rd Place — 10% of the total bounty pool

Example: If the bounty pool is 100 POL after a dare ends:
• 1st place receives 60 POL
• 2nd place receives 30 POL
• 3rd place receives 10 POL

🛡️ Minimum Wage Guarantee (Viewers but No Votes Scenario)
The creator sets a minimum participant wage (≥10% of the bounty) when creating the dare. This is a safety net that is **only** invoked when the dare has viewers but **zero votes** were cast. In that case, instead of the top-3 prize split, all participants equally share the minimum wage pool. If votes are cast, only the top 3 participants receive prizes — the minimum wage pool is not used.

Example: If the bounty is 100 POL and minimum wage is 10%, and the dare ends with viewers but no votes — all participants equally split the 10 POL minimum wage pool. The creator can then reclaim the remaining 90 POL as a refund.

⚠️ Important: If votes are cast, the minimum wage does NOT apply — only the top 3 win prizes (60%/30%/10%).

👁️ Viewer Fee Distribution
When a viewer pays to access a dare, the fee is split three ways:

• 50% → Dare Creator (as revenue for organizing the dare)
• 25% → Platform (for development, infrastructure, and growth)
• 25% → Bounty Pool (increases the total prize for participants)

This means popular dares with many viewers generate larger prize pools and more creator revenue — a virtuous cycle.

💸 Platform Fees
• 10% of the creator's initial bounty deposit is taken as a platform fee upfront.
• 25% of viewer fees go to the platform.
• These fees fund server infrastructure, signaling servers, development, and ecosystem growth.

📋 Claiming Your Rewards
Creators — Use the CreatorClaimModal from "My Dares" after the dare ends to claim your share of viewer fee revenue. Sign the transaction and POL is sent to your wallet.

Participants — Use the ParticipantClaimModal from "My Dares" after results are finalized. Your placement and exact earnings are displayed. Sign once, and the bounty is yours.

All claims are on-chain transactions — transparent, verifiable, and instant.`},{icon:a.jsx(Y,{style:{width:"1.25rem",height:"1.25rem"}}),title:"Community Safety: Reporting & Blocking",description:"How to report inappropriate content, block users, and how the moderation system protects the community.",color:"#6366f1",detailedContent:`JustDare is built on trust and community standards. To keep the platform safe and enjoyable, we provide robust reporting and blocking tools.

🚩 Reporting Inappropriate Content
If you encounter content or behavior that violates community guidelines, use the ReportModal to submit a report:

1. Open the report dialog from the viewer interface.
2. Select a category:
   • Inappropriate Content
   • Harassment
   • Spam
   • Fake/Misleading
   • Violence
   • Other
3. Provide a detailed description of the issue.
4. Submit — the report is sent to the server API with your wallet address, the reported user's address, and the dare ID.

Rate Limiting: To prevent abuse, each user can submit up to 5 reports per hour. This ensures the system isn't flooded with spam reports.

🔍 Report Review Process
Reports go through a structured review pipeline:

1. Pending — Your report enters the queue. All reports are stored with timestamps and full context.
2. Reviewing — An admin picks up the report and evaluates the content, context, and user history.
3. Resolved — The report is acted upon. Appropriate measures are taken against the offending user.
4. Dismissed — If the report is found to be without merit, it's dismissed.

Admins can add notes to reports, track review history, and filter reports by status, dare ID, category, date range, or user address.

🚫 Blocking Users
If you don't want to see content from a specific user:
1. Use the BlockModal from the viewer interface to block them.
2. Blocked users are listed in the BlockedUsersModal — accessible from your settings.
3. You can unblock anyone at any time via the UnblockConfirmModal.

When you block a user:
• Their content is hidden from your view.
• They cannot interact with you on the platform.

⏱️ Data Retention & Garbage Collection
Resolved and dismissed reports are automatically cleaned up after a configurable period (default: 1 hour). Only pending and reviewing reports are retained long-term. This ensures privacy while maintaining active moderation capability.

🤝 Community Standards
JustDare works best when everyone plays fair:
• Be authentic — don't submit fake or misleading content.
• Be respectful — dare challenges should be fun, not harmful.
• Be just — as a viewer, vote honestly based on the dare criteria.
• Be safe — don't attempt anything that puts yourself or others in real danger.`},{icon:a.jsx(z,{style:{width:"1.25rem",height:"1.25rem"}}),title:"Creator's Complete Claim Guide",description:"Every way a dare creator can claim funds after a dare ends — viewer fees, refunds, and bounty recovery.",color:"#14b8a6",detailedContent:`As a dare creator, you've put up the bounty and attracted participants and viewers. After the dare ends, you have up to **three separate claim paths** — each is its own on-chain transaction. Here's when and how to use each one:

💰 Claim 1: Viewer Fee Revenue
**When:** After the dare end date passes (regardless of whether votes were cast).
**What:** You receive 50% of all accumulated viewer fees from your dare.
**How:**
1. Go to "My Dares" and open the completed dare.
2. The CreatorClaimModal shows your viewer fee earnings.
3. Sign the transaction — the smart contract sends your 50% share directly to your wallet.

Example: If 10 viewers each paid 1 POL, total viewer fees = 10 POL. You receive 5 POL.

🔄 Claim 2: Minimum Wage Refund (No-Vote Scenario)
**When:** The dare has viewers but **zero votes** were cast.
**What:** Since no winners were determined by votes, all participants equally share the minimum wage pool. You, as the creator, can reclaim the **remaining bounty** above the minimum wage pool.
**How:**
1. After participants have claimed their minimum wage shares, go to "My Dares."
2. The CreatorClaimModal shows the refundable amount (bounty minus platform fee minus minimum wage pool).
3. Sign the transaction to reclaim the remaining POL.

Example: Bounty was 100 POL. Platform fee = 10 POL. Minimum wage pool (10%) = 9 POL. Your refund = 81 POL (remaining after fees and minimum wage pool are distributed).

🛡️ Claim 3: Bounty Refund (No Viewers)
**When:** The dare expired with **zero viewers** who joined.
**What:** You can reclaim the full bounty minus the platform fee — ensuring your funds aren't permanently locked.
**How:**
1. Go to "My Dares" and open the dare.
2. The CreatorClaimModal shows the refundable amount (full bounty minus platform fee).
3. Sign the transaction to recover your POL.

Example: Bounty was 100 POL. Platform fee = 10 POL. You receive 90 POL back.

📋 Summary Table

| Scenario | Creator Gets |
|---|---|
| Votes were cast | 50% of viewer fees |
| Viewers but no votes | 50% of viewer fees + bounty refund (minus min wage pool) |
| No viewers at all | Bounty refund (minus platform fee) |

⚠️ Important Notes
• Each claim is a **separate** on-chain transaction — you may need to sign multiple times.
• Claims can only be made after the dare end date has passed.
• All claims are protected by reentrancy guards and per-address claim flags to prevent double-claims.
• If the contract is paused, claims are still allowed — you can always retrieve your funds.`},{icon:a.jsx(H,{style:{width:"1.25rem",height:"1.25rem"}}),title:"Multi-Account Wallet Management",description:"Managing multiple wallet accounts, switching between them, exporting keys, and sending POL.",color:"#0ea5e9",detailedContent:`JustDare supports **multiple wallet accounts** within a single app installation. This is useful if you want separate identities for creating dares vs. participating, or if you manage funds across different wallets. Here's how to manage multiple accounts:

➕ Adding Additional Accounts
You can have multiple wallets in your JustDare app:

**Create a New Wallet:**
1. Go to the Wallet section in the menu.
2. Tap "Create Wallet" — the app generates a brand new private key.
3. Set your wallet password to encrypt the new key.
4. The new account appears in your account list.

**Import an Existing Wallet:**
1. Go to the Wallet section and tap "Import Wallet."
2. Paste the private key of the wallet you want to add.
3. The app imports the account and encrypts the key with your wallet password.
4. The imported account appears alongside your existing accounts.

🔄 Switching Between Accounts
When you have multiple accounts, you can switch which one is active:

1. Go to the Wallet section to see your account list.
2. Tap "Select Account" and choose the wallet address you want to use.
3. The selected account becomes your **active wallet** for all operations — creating dares, joining, voting, and claiming.

**Primary Account:** You can also set a "primary" account — this is your default wallet that the app uses on startup. Use "Set Primary Account" to designate your preferred wallet.

📤 Exporting Private Keys
Always back up your private keys! If you lose access to your device, the private key is the only way to recover your funds:

1. Go to the Wallet section.
2. Select the account you want to back up.
3. Tap "Export Private Key" — you'll need to authenticate with your wallet password or biometrics.
4. The raw private key is displayed. **Write it down on paper** or store it in a secure, offline location.

⚠️ Warning: Never share your private key with anyone. Anyone with your private key has full access to your funds and trophies.

🗑️ Deleting a Wallet Account
If you no longer need an account:

1. Go to the Wallet section.
2. Select the account you want to remove.
3. Tap "Delete Wallet" — this removes the encrypted key from your device.
4. ⚠️ Make sure you've exported and safely stored the private key first — deletion is irreversible.

💡 Best Practices
• Keep your primary account for high-value operations (creating dares with large bounties).
• Use a secondary account for experimentation or smaller dares.
• Export and securely back up every private key — don't skip this step.
• Use strong, unique passwords for your wallet encryption.`},{icon:a.jsx(N,{style:{width:"1.25rem",height:"1.25rem"}}),title:"How P2P Media Transfer Works",description:"The technical journey of how participant media reaches viewers through WebRTC peer-to-peer streaming.",color:"#8b5cf6",detailedContent:`JustDare uses WebRTC (Web Real-Time Communication) to stream participant media directly to viewers — no cloud storage, no CDN, no intermediary. Here's how the entire pipeline works:

🏗️ Architecture Overview
The media transfer system has three components:

1. Tauri App (Participant & Viewer) — The mobile app handles WebRTC connections, media encryption/decryption, and signaling.
2. Signaling Server — A lightweight Node.js server (Socket.IO) that orchestrates the initial handshake between participants and viewers. It never touches the actual media content.
3. Smart Contract — The on-chain source of truth that verifies who is allowed to view what.

📡 Step-by-Step: How Media Gets from Participant to Viewer

Step 1: Participant Registers
When a participant joins a dare and opens the app:
1. The app calls the smart contract to get the participant's assigned room ID.
2. The app connects to the signaling server via Socket.IO with wallet authentication (cryptographic signature verification).
3. The server creates a "participant room" — a unique socket room tied to that participant's dare entry.
4. The participant's app stays listening in that room, waiting for viewer requests.

Step 2: Viewer Requests Media
When a viewer wants to watch a participant's entry:
1. The viewer's app sends a "request-room-media" event to the signaling server, specifying the dare ID and participant address.
2. The server calls the smart contract's confirmViewernGetRoomID function — this on-chain check verifies:
   • The viewer has paid the viewer fee for this dare.
   • The participant address is valid for this dare.
   • The function returns the participant's room ID.
3. If verification passes, the server forwards the media request to the participant's device.

Step 3: WebRTC Connection Established
1. The participant's app receives the media request signal.
2. A WebRTC peer-to-peer connection is negotiated through the signaling server (SDP offer/answer exchange and ICE candidate exchange).
3. Once the connection is established, media flows directly between the two devices — the signaling server is no longer in the path.

Step 4: Encrypted Media Streaming
• All WebRTC media streams are encrypted with DTLS-SRTP — the industry standard for secure real-time communication.
• The participant's encrypted media file is decrypted in-memory and streamed to the viewer.
• The viewer's app receives and displays the media in real time.

🔐 Privacy Guarantees
• The signaling server only sees connection metadata (room IDs, socket IDs) — never the actual media content.
• Media is stored encrypted on the participant's device. It is only decrypted in-memory during an active P2P stream.
• No centralized server ever stores a copy of the media.
• The WebRTC connection is end-to-end encrypted by default.

⚡ Performance & Reliability
• Connection state recovery: If a connection drops, Socket.IO supports reconnection with a 2-minute disconnection recovery window.
• Ping/pong heartbeat: The server sends pings every 15 seconds to detect stale connections.
• Rate limiting: Signal messages are rate-limited (100 per minute per connection) to prevent abuse.
• Graceful shutdown: When the server restarts, all clients are notified and connections are cleanly terminated.

This architecture ensures that media delivery is fast, private, and censorship-resistant — perfectly aligned with JustDare's decentralized ethos.`}],C="justdare-read-tutorials",X=()=>{try{const t=localStorage.getItem(C);if(!t)return[];const r=JSON.parse(t);return Array.isArray(r)?r.filter(o=>typeof o=="number"):[]}catch{return[]}};function re(){const[t,r]=m.useState(X);m.useEffect(()=>{try{localStorage.setItem(C,JSON.stringify(t))}catch{}},[t]);const o=m.useCallback(e=>{r(n=>n.includes(e)?n.filter(l=>l!==e):[...n,e])},[]),i=m.useCallback(()=>r([]),[]);return{readIndices:t,readCount:t.length,toggle:o,reset:i}}export{ee as R,te as V,ae as t,re as u};