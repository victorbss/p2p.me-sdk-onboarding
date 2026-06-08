# Send - P2P Payment

Send USDC from one wallet to another. **Requires 2 transactions: Approval + Order.**

## Limits for SEND (Pay)

✅ **Up to $100**: No limit check, works immediately
❌ **Above $100**: Need Reputation Points (RP) / KYC

For larger amounts, do KYC first:
👉 **[KYC Implementation](/flows/kyc)**

## How Send Works

```
1. You have USDC
   ↓
2. Approve USDC spending (Tx 1)
   ↓
3. Send to escrow (Tx 2)
   ↓
4. Merchant accepts
   ↓
5. Merchant pays recipient
   ↓
6. Recipient gets payment ✅
```

## Before You Start

✅ USDC in your wallet
✅ Recipient's wallet address
✅ Base Sepolia connected
✅ Gas for 2 transactions
✅ SDK initialized ([Setup guide](/flows/setup))

**Sending > $100?** → Complete **[KYC](/flows/kyc)** first

## Code - Copy & Paste Ready

```typescript
import { sdkClients, walletClient } from './sdk/client'

async function sendPayment(
  senderAddress: string,
  recipientAddress: string,
  amountUSDC: number = 100
) {
  try {
    // Step 1: Approve USDC
    console.log('🔐 Approving USDC...')
    const amountBigInt = BigInt(amountUSDC * 1000000) // Convert to 6 decimals

    const approveResult = await sdkClients.orders.approveUsdc.execute({
      walletClient,
      amount: amountBigInt,
    })

    if (approveResult.isErr()) {
      console.error('❌ Approval failed:', approveResult.error)
      return null
    }

    console.log('✅ USDC approved!')

    // Step 2: Wait a moment (blockchain)
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Step 3: Send payment
    console.log('🚀 Sending payment...')
    const result = await sdkClients.orders.placeOrder.execute({
      walletClient,
      waitForReceipt: true,
      orderType: 2, // PAY = 2
      currency: 'USD',
      user: senderAddress,
      recipientAddr: recipientAddress, // ⚠️ Important: recipient address
      amount: amountBigInt, // 100 USDC
      fiatAmount: amountBigInt, // USD equivalent
      fiatAmountLimit: 0n,
    })

    if (result.isOk()) {
      const orderId = result.value.meta?.orderId
      console.log('✅ Payment sent to escrow!')
      console.log('📝 Order ID:', orderId)
      console.log('⏳ Waiting for merchant to pay recipient...')
      return orderId
    } else {
      console.error('❌ Payment failed:', result.error.code, result.error.message)
      return null
    }
  } catch (error) {
    console.error('❌ Error:', error)
    return null
  }
}

// Usage - Send 50 USDC to recipient
const senderAddress = '0x...' // Your wallet
const recipientAddress = '0x...' // Recipient's wallet
sendPayment(senderAddress, recipientAddress, 50)
```

## Payment Flow

1. **Approve USDC** (approveUsdc) - Authorization
2. **Send to escrow** (placeOrder with orderType: 2) - Funds locked
3. **Merchant pays recipient** - Off-chain payment
4. **Complete** - Escrow releases

Recipient gets USDC after merchant confirms payment.

## Key Differences from SELL

| BUY | SELL | PAY |
|-----|------|-----|
| No approval | ✓ Requires approval | ✓ Requires approval |
| You receive USDC | You send USDC | You send USDC |
| Merchant sends fiat | Merchant receives fiat | Merchant pays recipient |
| No recipient needed | No recipient needed | ✓ Needs recipient address |

## Common Use Cases

- Remittances (send money abroad)
- B2B payments (contractor payments)
- Direct transfers (peer-to-peer)

## Next: Build Reputation

- **[Buy Another Order](/flows/buy-first)** - Earn more reputation
- **[Track Your Progress](/flows/reputation)** - Monitor reputation growth
- **[Unlock Higher Limits](/flows/kyc)** - Get KYC verified
