# Sell - Convert to Fiat

Convert USDC back to fiat. **Requires 2 transactions: Approval + Order.**

## Limits for SELL

✅ **Up to $100**: No limit check, works immediately
❌ **Above $100**: Need Reputation Points (RP) / KYC

For larger amounts, do KYC first:
👉 **[KYC Implementation](/flows/kyc)**

## How Sell Works

```
1. Check your USDC balance
   ↓
2. Approve USDC spending (Tx 1)
   ↓
3. Place sell order (Tx 2)
   ↓
4. Merchant accepts
   ↓
5. Send UPI/bank details
   ↓
6. Merchant sends fiat
   ↓
7. Fiat arrives ✅
```

## Before You Start

✅ USDC in your wallet
✅ Base Sepolia connected
✅ Gas for 2 transactions
✅ SDK initialized ([Setup guide](/flows/setup))

**Selling > $100?** → Complete **[KYC](/flows/kyc)** first

## Code - Copy & Paste Ready

```typescript
import { sdkClients, walletClient } from './sdk/client'

async function sellUSDC(userAddress: string) {
  try {
    // Step 1: Check USDC balance
    console.log('💰 Checking USDC balance...')
    const balance = await sdkClients.profile.getUsdcBalance({
      owner: userAddress,
    })

    if (balance.isErr()) {
      console.error('❌ Could not fetch balance:', balance.error)
      return
    }

    console.log('✅ Your USDC balance:', balance.value)

    // Step 2: Approve USDC (REQUIRED!)
    console.log('🔐 Approving USDC spending...')
    const approveResult = await sdkClients.orders.approveUsdc.execute({
      walletClient,
      amount: balance.value, // Approve full balance
    })

    if (approveResult.isErr()) {
      console.error('❌ Approval failed:', approveResult.error)
      return null
    }

    console.log('✅ USDC approved!')

    // Step 3: Wait a moment (blockchain)
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Step 4: Place sell order
    console.log('🚀 Placing sell order...')
    const result = await sdkClients.orders.placeOrder.execute({
      walletClient,
      waitForReceipt: true,
      orderType: 1, // SELL = 1
      currency: 'INR',
      user: userAddress,
      recipientAddr: userAddress,
      amount: BigInt('100000000'), // 100 USDC
      fiatAmount: BigInt('850000000'), // 850 INR
      fiatAmountLimit: 0n,
    })

    if (result.isOk()) {
      const orderId = result.value.meta?.orderId
      console.log('✅ Sell order placed!')
      console.log('📝 Order ID:', orderId)

      // Next: Send payment destination (UPI, bank, etc)
      console.log('⏭️  Next step: Send your payment destination to merchant')
      return orderId
    } else {
      console.error('❌ Order failed:', result.error.code, result.error.message)
      return null
    }
  } catch (error) {
    console.error('❌ Error:', error)
    return null
  }
}

// Usage
const myAddress = '0x...' // Your wallet address
sellUSDC(myAddress)
```

## After Merchant Accepts

Once the merchant accepts your order, send your payment destination:

```typescript
async function sendPaymentDestination(orderId: string, upiId: string) {
  try {
    console.log('📤 Sending payment destination...')

    const result = await sdkClients.orders.setSellOrderUpi.execute({
      walletClient,
      orderId,
      upiId, // e.g., "user@bankname"
    })

    if (result.isOk()) {
      console.log('✅ Payment destination sent!')
      console.log('Waiting for merchant to confirm...')
    } else {
      console.error('❌ Failed:', result.error)
    }
  } catch (error) {
    console.error('❌ Error:', error)
  }
}
```

## ⚠️ Important: Two-Step Required for SELL

1. **Approve USDC first** (approveUsdc) - Required every time
2. **Place order** (placeOrder) - Only after approval

You cannot skip the approval step.

## What Happens Next

After placing your sell order:
1. Merchant reviews and accepts
2. You send payment destination via `setSellOrderUpi`
3. Merchant confirms payment received
4. You receive fiat in your account

## Troubleshooting

**"Approval failed"** → Check you have enough balance
**"Order failed"** → Make sure approval was successful first
**Stuck waiting for merchant** → Check your sell order status in Profile

## Next: Build More Transactions

- **[Send Money](/flows/pay)** - Try direct P2P transfers
- **[Track Reputation](/flows/reputation)** - Monitor your transaction history
- **[Add KYC](/flows/kyc)** - Unlock higher limits
