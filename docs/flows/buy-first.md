# Buy - Onramp USDC

Buy USDC with fiat via merchant orders.

## ⚠️ Important Limitation

**New accounts have 0 BUY limit by default.**

You CANNOT buy without:
- ✅ Reputation Points (RP), OR
- ✅ KYC Verification

### New User? Two Options:

**Option 1: Quick KYC** (Recommended)
- Do social verification (X, GitHub, LinkedIn)
- Takes 5 minutes
- Increases limit & reputation
- 👉 **[KYC Implementation](/flows/kyc)**

**Option 2: Request RP from Support**
- Contact P2P.me team
- Get manual RP allocation
- For testnet testing only

## How Buy Works

```
1. Check limits (must be > $0)
   ↓
2. Place buy order on-chain
   ↓
3. Merchant accepts & waits for payment
   ↓
4. Send fiat to merchant UPI
   ↓
5. Merchant confirms receipt
   ↓
6. You get USDC ✅
```

## Before You Start

✅ SDK initialized ([Setup guide](/flows/setup))
✅ Wallet connected to Base Sepolia
✅ **Buy limit > $0** (check with code below - if 0, do KYC first!)
✅ No USDC approval needed

## Check Your Limit First

Run this to see if you can buy:

```typescript
import { sdkClients } from './sdk/client'

async function checkBuyLimit(userAddress: string) {
  const limits = await sdkClients.profile.getTxLimits({
    user: userAddress
  })

  if (limits.isOk()) {
    const buyLimit = limits.value.dailyBuyLimit

    if (buyLimit === 0) {
      console.log('❌ Buy limit is 0!')
      console.log('👉 Complete KYC to increase limit:')
      console.log('   https://yourapp.com/flows/kyc')
      return false
    }

    console.log(`✅ Buy limit: $${buyLimit}`)
    return true
  }
}
```

**Limit is 0?** → Go to **[KYC Implementation](/flows/kyc)** first

## Place Buy Order

⚠️ **Only works if buy limit > $0. Check above first!**

```typescript
import { sdkClients, walletClient } from './sdk/client'

async function buyUSDC(userAddress: string) {
  try {
    // Step 1: Check your limits (MUST be > 0)
    console.log('📊 Checking your limits...')
    const limits = await sdkClients.profile.getTxLimits({
      user: userAddress,
    })

    if (limits.isErr()) {
      console.error('❌ Could not fetch limits:', limits.error)
      console.log('👉 Do KYC first: /flows/kyc')
      return
    }

    if (limits.value.dailyBuyLimit === 0) {
      console.error('❌ Buy limit is 0! Cannot place order.')
      console.log('👉 Complete KYC to increase limit: /flows/kyc')
      return
    }

    console.log('✅ Your buy limit:', limits.value.dailyBuyLimit)

    // Step 2: Place the order
    console.log('🚀 Placing buy order...')
    const result = await sdkClients.orders.placeOrder.execute({
      walletClient,
      waitForReceipt: true,
      orderType: 0, // BUY = 0
      currency: 'INR',
      user: userAddress,
      recipientAddr: userAddress,
      amount: BigInt('100000000'), // 100 USDC (6 decimals)
      fiatAmount: BigInt('850000000'), // 850 INR (6 decimals)
      fiatAmountLimit: 0n,
    })

    if (result.isOk()) {
      const orderId = result.value.meta?.orderId
      console.log('✅ Order placed successfully!')
      console.log('📝 Order ID:', orderId)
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
buyUSDC(myAddress)
```

## Common Amounts by Currency

| Currency | Common Amount | USDC Amount | Notes |
|----------|--------------|-------------|-------|
| INR | 850 | 100 | ≈ $1.20 |
| BRL | 250 | 100 | ≈ $20 |
| ARS | 40 | 100 | ≈ $0.50 |
| USD | 100 | 100 | Direct |

## Adjust Amount in Code

```typescript
// Buy 50 USDC instead of 100:
amount: BigInt('50000000'),        // 50 USDC
fiatAmount: BigInt('425000000'),   // 425 INR
```

**Note:** Values use 6 decimals (USDC standard)

## Important: KYC for Higher Limits

✅ No KYC/approval needed to CODE the buy function
❌ **But you CANNOT place orders without RP**

**Your first buy requires:**
1. KYC verification (social, passport, etc)
2. Or manual RP allocation from support

## Increase Your Limit

👉 **[Complete KYC Implementation](/flows/kyc)** to:
- ✅ Unlock buy limit ($100+)
- ✅ Increase sell limit
- ✅ Get reputation multiplier
- ✅ Access better rates

## Next

- **[KYC Implementation](/flows/kyc)** - Do this FIRST if limit is 0
- **[Sell USDC](/flows/sell)** - After you have USDC
- **[Send Money](/flows/pay)** - P2P transfers
