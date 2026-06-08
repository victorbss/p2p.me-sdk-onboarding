# P2P.me SDK Onboarding

Complete onboarding guide for the P2P.me SDK.
<img width="1817" height="935" alt="image" src="https://github.com/user-attachments/assets/d7845dc2-59e2-4309-b3f6-29507f100da4" />


## Running the Project Locally

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```

The documentation site will be available at `http://localhost:5173`

### 3. Build for production
```bash
npm run build
```

## Tech Stack

- VitePress - Documentation site
- Vue 3 - Frontend
- TypeScript - Type safety
- Viem - Blockchain interactions

## Network

All examples configured for:
- **Testnet**: Base Sepolia (84532)
- **Mainnet**: Base Mainnet (8453)

## Documentation Contents

### 1. User Journey (6-Step Flow)
- Step 1: SDK Setup
- Step 2: KYC Verification
- Step 3: Build Reputation
- Step 4: Buy USDC
- Step 5: Sell USDC
- Step 6: Send Money (Pay)

### 2. Code Examples
- TypeScript code examples for each step
- Environment variables documentation
- Error handling examples

### 3. API Reference
- Orders API
- Prices API
- Profile API
- ZK KYC API
- Fraud Engine API

### 4. React Integration
- Wallet connection
- Complete workflow examples

## Support

SDK issues: https://github.com/p2pdotme/p2pdotme-sdk
Documentation: Open an issue in this repository
