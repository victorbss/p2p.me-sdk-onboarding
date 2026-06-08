# Quick Start: Code to Live in 5 Minutes

Want to skip the theory and just code? Here's the fastest path.

## Step 1: Setup (2 min)

```bash
npm install @p2pdotme/sdk viem
```

**Environment Setup:**
- **Testnet:** Copy `.env.example.testnet` to `.env.local`
- **Mainnet:** Copy `.env.example.mainnet` to `.env.local`

👉 **[Environment Variables Reference](/reference/environments)** - Full guide with all contract addresses

## Step 2: Initialize SDK (1 min)

👉 **[Full Setup Guide](/flows/setup)**

## Step 3: Your First Transaction (2 min)

Choose ONE and copy-paste:

### BUY USDC (Easiest)
👉 **[Full Code Example](/flows/buy-first)**

### SELL USDC
👉 **[Full Code Example](/flows/sell)**

### SEND MONEY (P2P)
👉 **[Full Code Example](/flows/pay)**

## Step 4: Track Progress (Optional)

👉 **[Check Your Limits](/flows/reputation)** - Monitor your reputation and transaction limits

## Next: Unlock Higher Limits

After 1-2 successful orders:

👉 **[Get KYC Verified](/flows/kyc)** - Boost reputation 2-3x

## Troubleshooting

**"Not enough balance"** → Need USDC? [Buy first](/flows/buy-first)  
**"Approval failed"** → Make sure token approval worked  
**"Order rejected"** → Check transaction limits in [Profile API](/reference/profile)

## API Reference

- **[Orders](/reference/orders)** - Buy, sell, pay
- **[Profile](/reference/profile)** - Check balances & limits  
- **[Prices](/reference/prices)** - Get exchange rates
