# Troubleshooting Guide

Copy-paste solutions for common problems.

## Setup Issues

### `VITE_DIAMOND_ADDRESS is undefined`

**Problem:** Environment variables not loading

**Solution:**
```bash
# 1. Check .env file exists in project root
ls .env

# 2. Make sure values are there
cat .env

# 3. Restart dev server (important!)
npm run dev

# 4. In code, use import.meta.env
const address = import.meta.env.VITE_DIAMOND_ADDRESS
console.log(address) // Should not be undefined
```

See: [Setup guide](/flows/setup#step-2-environment-variables)

### `window.ethereum is undefined`

**Problem:** MetaMask not installed or not available

**Solution:**
```typescript
// Check if wallet is available
if (!window.ethereum) {
  console.error('❌ MetaMask not installed')
  console.log('Install from: https://metamask.io')
  return
}

// Or use with fallback
const provider = window.ethereum || window.web3?.currentProvider
```

**Alternative:** Use [WalletConnect](https://walletconnect.com/) for mobile

### Network on Base Sepolia but SDK says "Invalid Chain"

**Solution:**
```typescript
import { baseSepolia } from 'viem/chains'

// Check chain config
console.log('Expected chain ID:', baseSepolia.id) // Should be 84532

// In MetaMask, switch to Base Sepolia:
// 1. Click network dropdown
// 2. Search "Base Sepolia"
// 3. Click to switch
```

## Order Issues

### "Insufficient Balance" Error

**Problem:** Not enough USDC or gas

```typescript
// Check balance first
const balance = await sdkClients.profile.getUsdcBalance({
  owner: userAddress
})

if (balance.isErr()) {
  console.error('Error checking balance:', balance.error)
} else {
  console.log('USDC balance:', balance.value)
  // Make sure balance >= amount you want to sell
}
```

**Solution:**
- [Buy USDC first](/flows/buy-first) if you have none
- Request testnet fiat from testnet faucet
- Check you're using correct amount (6 decimals)

### Approval Failed

**Problem:** USDC approval not working

```typescript
// Debug approval
const amount = BigInt('100000000') // 100 USDC

const result = await sdkClients.orders.approveUsdc.execute({
  walletClient,
  amount,
})

if (result.isErr()) {
  console.error('Code:', result.error.code)
  console.error('Message:', result.error.message)
}
```

**Solutions:**
- Check you have USDC balance
- Check gas is available (need ~50k gas units)
- Try smaller amount first
- Make sure wallet is connected

See: [SELL guide](/flows/sell)

### Order Stuck Waiting for Merchant

**Problem:** Merchant not accepting or responding

**Check order status:**
```typescript
// Get your orders
const orders = await sdkClients.orders.getOrders({
  address: userAddress,
})

// Check status
orders.forEach(order => {
  console.log(`Order ${order.id}: Status = ${order.status}`)
})
```

**Next steps:**
- Wait 24 hours (merchant may be offline)
- Contact merchant support
- Check order details in Dashboard

## Code Debugging

### Enable Logging

```typescript
// Log all API calls
const result = await sdkClients.orders.placeOrder.execute({...})

if (result.isErr()) {
  console.error('Error details:')
  console.error('- Code:', result.error.code)
  console.error('- Message:', result.error.message)
  console.error('- Data:', result.error.data)
} else {
  console.log('Success:', result.value)
}
```

### Test Each Step

```typescript
// Buy order: Break into steps
console.log('Step 1: Getting limits...')
const limits = await sdkClients.profile.getTxLimits({...})
console.log('Limits OK:', limits.isOk())

console.log('Step 2: Creating order...')
const order = await sdkClients.orders.placeOrder.execute({...})
console.log('Order OK:', order.isOk())
```

## Common SDK Integration Issues

### "BUY_ORDER_AMOUNT_EXCEEDS_LIMIT" Error

**Problem:** Wallet has 0 limit on testnet by default.

**Solution:**
1. Complete social verification (X, GitHub, LinkedIn) on app.p2p.me/limits
2. Each successful verification increases RP (Reputation Points)
3. For testnet: Contact support for RP allocation

**Note:** Mainnet has $100 default limit. Testnet starts at 0.

### Orders Stuck Waiting for Merchant

**Problem:** Order placed but no merchant accepts it.

**Testnet:**
- Merchants may not be running automatically
- Try checkout flow: `checkoutdemo.p2p.me`
- Contact support for merchant setup help

**Mainnet:**
- Live merchants auto-accept and auto-complete orders
- If stuck, check merchant availability

### What is Reputation Manager?

**Address:**
- Testnet: `0x45919D69E2154F46b6f6eA42ae23d2e9ee21B66f`
- Mainnet: `0xCF613e08EE1B4c2669DdCf06A7d22c9856f6Aa1D`

**Purpose:** Tracks user RP and transaction limits.

**Note:** Contract reads are automatic in SDK. Only needed if checking limits directly.

### msg.sender Mismatch in KYC

**Problem:** "User address mismatch" when sending ZK proof.

**Solution:**
- `msg.sender` must match wallet address in proof
- Use actual wallet: `walletClient.getAddresses()[0]`
- Don't pass smart contract addresses as wallet address

## Help Resources

- 📖 [Setup Guide](/flows/setup)
- 💻 [Code Examples](/flows/buy-first)
- 📋 [Order Types](/flows/order-types)
- 🗺️ [Journey Map](/flows/journey-map)
- 🔗 [API Reference](/reference/orders)
- ⚙️ [Environment Configuration](/reference/environments)
