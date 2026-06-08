# First Query

Simple GET request to verify SDK connection works.

## Get Prices (Simplest Test)

```typescript
import { sdkClients } from './client'

async function testConnection() {
  try {
    const prices = await sdkClients.prices.getPriceConfig({
      currency: 'INR'
    })

    if (prices.isOk()) {
      console.log('✅ SDK Connected!')
      console.log('Buy Price:', prices.value.buyPrice)
      console.log('Sell Price:', prices.value.sellPrice)
    } else {
      console.error('❌ Error:', prices.error)
    }
  } catch (error) {
    console.error('Connection failed:', error)
  }
}

// Run it
testConnection()
```

## Get User Balance

```typescript
async function checkBalance() {
  const userAddress = '0x...' // Your wallet

  const balance = await sdkClients.profile.getUsdcBalance({
    owner: userAddress
  })

  if (balance.isOk()) {
    console.log('Your USDC:', balance.value)
  }
}

checkBalance()
```

## Get Transaction Limits

```typescript
async function checkLimits() {
  const userAddress = '0x...' // Your wallet

  const limits = await sdkClients.profile.getTxLimits({
    user: userAddress
  })

  if (limits.isOk()) {
    console.log('Buy Limit:', limits.value.dailyBuyLimit)
    console.log('Sell Limit:', limits.value.dailySellLimit)
  }
}

checkLimits()
```

## Next

Ready to place orders? Go to:
- **Buy**: [/flows/buy-first](/flows/buy-first)
- **Sell**: [/flows/sell](/flows/sell)
- **Send**: [/flows/pay](/flows/pay)
