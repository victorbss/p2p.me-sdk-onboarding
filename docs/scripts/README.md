# Quick Start Scripts

Direct scripts to test SDK functionality. Scripts for **Testnet** (Base Sepolia) and **Mainnet** (Base).

## Setup

1. Install dependencies:
```bash
npm install
```

2. For Testnet, copy environment template:
```bash
cp .env.example.testnet .env.local
```

3. For Mainnet, copy environment template:
```bash
cp .env.example.mainnet .env.local
```

4. Update `.env.local` with your contract addresses (optional - defaults are included)

## Available Scripts

### Testnet (Base Sepolia - Safe for Testing)

#### 1. Setup - Testnet
```bash
npx tsx docs/scripts/setup.testnet.ts
```
Verifies SDK on Base Sepolia testnet (Chain ID: 84532)

#### 2. First Query - Testnet
```bash
npx tsx docs/scripts/first-query.testnet.ts
```
Runs basic queries on testnet

#### 3. Check Limits - Testnet
```bash
npx tsx docs/scripts/check-limits.testnet.ts
```
Shows transaction limits for testnet testing

#### 4. Setup - Mainnet
```bash
npx tsx docs/scripts/setup.mainnet.ts
```
Verifies SDK on Base Mainnet (Chain ID: 8453) **⚠️ REAL MONEY**

#### 5. First Query - Mainnet
```bash
npx tsx docs/scripts/first-query.mainnet.ts
```
Runs basic queries on mainnet **⚠️ REAL TRANSACTIONS**

#### 6. Check Limits - Mainnet
```bash
npx tsx docs/scripts/check-limits.mainnet.ts
```
Shows transaction limits for mainnet **⚠️ REAL VALUE**

## Default Addresses

**Testnet (Base Sepolia):**
- Diamond: `0xce868398FDaDcA368EAc203222874D6888532aE2`
- USDC: `0xDABa329Ed949f28F64019f22c33c3B253B2Ded60`
- Subgraph: `https://api.studio.thegraph.com/query/110312/indexer-one/version/latest`

**Mainnet (Base):**
- Diamond: `0x4cad6eC90e65baBec9335cAd728DDC610c316368`
- USDC: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- Subgraph: Custom deployment required

## Security Notes

⚠️ **Always use Testnet first!**
- Testnet is safe for development
- Mainnet uses real contracts and real funds
- Be careful with private keys and transactions on mainnet

## What Each Script Does

All scripts check:
- ✅ RPC connection
- ✅ Chain ID validation
- ✅ Block number
- ✅ Gas prices
- ✅ Wallet balance
- ✅ Transaction limits
