# Environment Configuration

Environment variables for P2P.me SDK integration. Keep these in `.env.local` (never commit!)

## Base Sepolia Testnet (Development & Testing)

```bash
# Network Configuration
VITE_CHAIN_ID=84532
VITE_RPC_URL=https://sepolia.base.org

# ✅ Official Contract Addresses (Verified from Community)
VITE_DIAMOND_ADDRESS=0xce868398FDaDcA368EAc203222874D6888532aE2
VITE_CONTRACT_ADDRESS_REPUTATION_MANAGER=0x45919D69E2154F46b6f6eA42ae23d2e9ee21B66f
VITE_USDC_ADDRESS=0xDABa329Ed949f28F64019f22c33c3B253B2Ded60

# Subgraph URL - The Graph Studio endpoint
VITE_SUBGRAPH_URL=https://api.studio.thegraph.com/query/110312/indexer-one/version/latest

# Optional: KYC (Reclaim Protocol)
VITE_RECLAIM_APP_ID=your_app_id
VITE_RECLAIM_APP_SECRET=your_app_secret

# Development Only (never use in production!)
VITE_PRIVATE_KEY=<your-private-key-for-testing-only>
```

## Base Mainnet (Production - Real Money)

```bash
# Network Configuration
VITE_CHAIN_ID=8453
VITE_RPC_URL=https://mainnet.base.org

# ✅ Official Contract Addresses (Verified from Community)
VITE_DIAMOND_ADDRESS=0x4cad6eC90e65baBec9335cAd728DDC610c316368
VITE_CONTRACT_ADDRESS_REPUTATION_MANAGER=0xCF613e08EE1B4c2669DdCf06A7d22c9856f6Aa1D
VITE_USDC_ADDRESS=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913

# Subgraph URL - Deploy your own using P2P.me Subgraph repo
VITE_SUBGRAPH_URL=<your-deployed-subgraph-url>
# Reference: https://github.com/p2pdotme/subgraph

# KYC (Reclaim Protocol)
VITE_RECLAIM_APP_ID=your_app_id
VITE_RECLAIM_APP_SECRET=your_app_secret
```

## Important Notes from P2P Foundation & Community

⚠️ **Contract Verification:** Diamond contracts may not be verified on BaseScan - this is normal.

⚠️ **Testnet Limits:** New users start with 0 limit. Complete social verification (X, GitHub, LinkedIn) to increase Reputation Points (RP).

⚠️ **Reputation Points (RP):** Required to place orders. Increase through:
- Social verification on app.p2p.me/limits
- Successful buy/sell transactions
- Contact support for testnet RP allocation

⚠️ **Mainnet Subgraph:** Deploy your own using [P2P.me Subgraph repository](https://github.com/p2pdotme/subgraph)

⚠️ **SDK vs Merchant App:** SDK is for user-side functionalities (buy/sell). Merchants use a separate merchant app to accept/complete orders.

## Getting Contract Addresses

### Source: "Pinned in the Chat"

According to the community, contract addresses are typically shared in the official P2P.me Discord or Telegram channels.

**Official Channels:**
- 💬 **Discord:** [P2P.me Community](https://discord.gg/p2pdotme)
- 🔗 **Telegram:** [@P2Pdotme](https://t.me/P2Pdotme)
- 🐙 **GitHub:** [github.com/p2pdotme](https://github.com/p2pdotme)

Look for pinned messages in #sdk-support or similar channels.

### 1. Diamond Contract
The main P2P.me smart contract handling all orders and operations.

**How to find:**
- Check [P2P GitHub](https://github.com/p2pdotme) organization
- Look in contracts repository for deployment scripts
- Search deployments folder for addresses
- Ask in Discord #sdk-support channel

**Note:** May not be verified on BaseScan (this is normal)

### 2. USDC Contract
The ERC20 token contract used for all transactions.

**⚠️ IMPORTANT:** Use official USDC, not random addresses

**Base Sepolia:**
- Search "USDC" on [BaseScan Sepolia](https://sepolia.basescan.org/)
- Use the official USDC contract marked as verified
- Or check Base documentation for standard contracts

**Base Mainnet:**
- Search "USDC" on [BaseScan](https://basescan.org/)
- Official USDC contract on Base
- Standard bridge contract from Ethereum

### 3. Subgraph URL
GraphQL endpoint for querying P2P.me orders and user data.

**How to find:**
1. Visit [The Graph Studio](https://thegraph.com/studio)
2. Search for "p2pdotme"
3. Copy the deployment URL
4. Format: `https://api.thegraph.com/subgraphs/name/p2pdotme/p2p-base-sepolia`

**Suggested URLs (based on community naming):**
- Sepolia: `https://api.thegraph.com/subgraphs/name/p2pdotme/p2p-base-sepolia`
- Mainnet: `https://api.thegraph.com/subgraphs/name/p2pdotme/p2p-base`

## Quick Links to Find Values

| Value | Where to Find |
|-------|---------------|
| **Diamond Address** | [P2P GitHub Deployments](https://github.com/p2pdotme) |
| **USDC Address** | [BaseScan Sepolia](https://sepolia.basescan.org/) or [BaseScan Mainnet](https://basescan.org/) |
| **Subgraph URL** | [The Graph Studio](https://thegraph.com/studio) |
| **Reclaim Credentials** | [Reclaim.ai Dashboard](https://reclaim.ai) |

## Setup Instructions

1. **Find your addresses** using the Quick Links above
2. **Copy the environment template** for your network (Sepolia or Mainnet)
3. **Replace placeholders** with actual addresses
4. **For KYC:** Get Reclaim Protocol credentials from [Reclaim](https://reclaim.ai)
5. **Save as `.env`** or `.env.local` in project root
6. **Restart dev server** for changes to take effect

See: [Setup SDK](/flows/setup#step-2-environment-variables)

## RPC Endpoints

### Public (Free, Rate-Limited)

| Network | URL |
|---------|-----|
| **Base Sepolia** | `https://sepolia.base.org` |
| **Base Mainnet** | `https://mainnet.base.org` |

### Commercial (Recommended for Production)

Free tier available with better reliability:

- **Alchemy** - [Sign up free](https://www.alchemy.com/)
  - Sepolia: `https://base-sepolia.g.alchemy.com/v2/{API_KEY}`
  - Mainnet: `https://base-mainnet.g.alchemy.com/v2/{API_KEY}`

- **Infura** - [Sign up free](https://www.infura.io/)
  - Sepolia: `https://base-sepolia.infura.io/v3/{API_KEY}`
  - Mainnet: `https://base-mainnet.infura.io/v3/{API_KEY}`

- **QuickNode** - [Sign up free](https://quicknode.com/)
  - Base Sepolia and Mainnet endpoints available

## Common Issues from Community

### "BUY_ORDER_AMOUNT_EXCEEDS_LIMIT" Error

**Cause:** Testnet wallet limit is set to 0 by default.

**Solution:**
1. Complete social verification (X, GitHub, LinkedIn)
2. Each successful verification increases your limit
3. Mainnet has different limits than testnet (100$ mainnet ≠ testnet)

**From chat:** "When trying to place buy orders, transactions are reverting with BUY_ORDER_AMOUNT_EXCEEDS_LIMIT because Smart Wallet's testnet limit is currently set to 0"

### Social Verification Success But Limits Don't Increase

**Cause:** Verification success ≠ reputation points. Verification must meet specific criteria.

**Solution:**
- Try multiple providers (X, GitHub, LinkedIn)
- Use different social accounts
- Ensure verification meets platform criteria
- Wait for on-chain confirmation

**From chat:** "Social verification seems to succeed (X and GitHub) but USDC buy limit does not increase"

### Price Calculation Incorrect

**Issue:** UI shows wrong conversion (e.g., $18 USDC = 180,000,000 BRL)

**Solution:**
- Remember values include 6 decimals
- 180,000,000 with 6 decimals = $180, not $180 million
- Use `getPriceConfig()` to get correct rates

**Example:**
```typescript
const priceConfig = await sdkClients.prices.getPriceConfig({ currency: 'BRL' })
// Values already include decimal places
console.log('Buy price:', priceConfig.value.buyPrice) // BigInt with 6 decimals
```

### KYC msg.sender Mismatch

**Issue:** "User address mismatch" error when sending ZK proof

**Solution:**
- `msg.sender` must match the wallet address in proof
- Don't use contract addresses as wallet address
- Use actual user wallet: `walletClient.getAddresses()[0]`

**From chat:** "msg.sender must be the same owner proof at prepareSocialVerify"

## Troubleshooting

See: [Full Troubleshooting Guide](/flows/troubleshooting) for more issues

**Quick Links:**
- [BaseScan Mainnet](https://basescan.org) - Check contract verification
- [BaseScan Sepolia](https://sepolia.basescan.org/) - Testnet explorer
- [The Graph Studio](https://thegraph.com/studio) - Subgraph status
- [P2P GitHub](https://github.com/p2pdotme) - Deployment info
