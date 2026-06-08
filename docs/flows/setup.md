# Setup & Connect

Quick setup with SDK ready to use.

## 1. Install

```bash
npm install @p2pdotme/sdk viem
```

## 2. Environment

👉 **[Setup Environment Variables](/reference/environments)** - Complete guide with all contract addresses for testnet and mainnet

## 3. Client Setup

Create `src/sdk/client.ts`:

```typescript
import { createPublicClient, createWalletClient, http, custom } from 'viem'
import { baseSepolia } from 'viem/chains'
import { createOrders, createProfile, createPrices } from '@p2pdotme/sdk'

const publicClient = createPublicClient({
  chain: baseSepolia,
  transport: http(import.meta.env.VITE_RPC_URL),
})

const walletClient = createWalletClient({
  chain: baseSepolia,
  transport: custom(window.ethereum!),
})

export const sdkClients = {
  orders: createOrders({
    publicClient,
    diamondAddress: import.meta.env.VITE_DIAMOND_ADDRESS,
    usdcAddress: import.meta.env.VITE_USDC_ADDRESS,
    subgraphUrl: import.meta.env.VITE_SUBGRAPH_URL,
  }),
  profile: createProfile({
    publicClient,
    diamondAddress: import.meta.env.VITE_DIAMOND_ADDRESS,
    usdcAddress: import.meta.env.VITE_USDC_ADDRESS,
  }),
  prices: createPrices({
    publicClient,
    diamondAddress: import.meta.env.VITE_DIAMOND_ADDRESS,
  }),
}

export { publicClient, walletClient }
```

## Done!

✅ SDK is connected and ready to use.

👉 **Next:** [First Query](/flows/first-query) - Test with a simple GET request
