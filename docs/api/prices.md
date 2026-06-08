# Prices API Reference

Access pricing configuration and fee information.

## Factory Function

    import { createPrices } from '@p2pdotme/sdk/prices'

    const prices = createPrices({
      publicClient,
      contractAddresses: {
        p2pConfig: '0x...',
        reputationManager: '0x...',
      },
    })

## getPriceConfig()

Get current pricing configuration for all supported currencies.

Signature:

    getPriceConfig(): ResultAsync<PriceConfig, PricesError>

Returns:

    {
      currencies: string[] // ['INR', 'BRL', 'ARS', ...]
      exchangeRates: Record<string, number> // Current USDC conversion rates
      fees: {
        platformFee: number // Platform fee percentage
        networkFee: number // Network fee in USDC
        paymentMethodFees: Record<string, number>
      }
      limits: {
        minAmount: Record<string, number> // Min per currency
        maxAmount: Record<string, number> // Max per currency
      }
      paymentMethods: Record<string, string[]> // Available methods per currency
    }

Example:

    const result = await prices.getPriceConfig()

    if (result.isOk()) {
      const config = result.value
      console.log('Min INR buy:', config.limits.minAmount['INR'])
      console.log('UPI fee:', config.fees.paymentMethodFees['upi'])
    }

## getReputationPerUsdcLimit()

Get USDC transaction limit based on reputation score.

Signature:

    getReputationPerUsdcLimit(params: {
      reputation: number
    }): ResultAsync<ReputationLimits, PricesError>

Returns:

    {
      reputation: number
      maxUsdcAmount: bigint // Max USDC allowed
      maxUsdcAmountFormatted: string // Human-readable format
      dailyLimit: bigint
      monthlyLimit: bigint
    }

Example:

    const result = await prices.getReputationPerUsdcLimit({
      reputation: 100,
    })

    if (result.isOk()) {
      const limits = result.value
      console.log('Max USDC:', limits.maxUsdcAmountFormatted)
    }

## Error Codes

- NETWORK_ERROR - Failed to fetch from subgraph
- CONTRACT_CALL_FAILED - Contract read failed
- INVALID_REPUTATION - Invalid reputation value

## Caching

Price config changes rarely. Consider caching:

    let cachedConfig = null

    async function getPriceConfig() {
      if (cachedConfig) return cachedConfig

      const result = await prices.getPriceConfig()
      if (result.isOk()) {
        cachedConfig = result.value
        // Refresh every 1 hour
        setTimeout(() => { cachedConfig = null }, 3600000)
        return cachedConfig
      }
    }

## Common Use Cases

### Check if amount is within limits

    const config = await prices.getPriceConfig()
    const minINR = config.value.limits.minAmount['INR']
    const maxINR = config.value.limits.maxAmount['INR']

    if (amount < minINR || amount > maxINR) {
      console.error('Amount out of bounds')
    }

### Calculate total cost including fees

    const amount = 5000 // INR
    const fee = config.fees.platformFee
    const total = amount + (amount * fee / 100)

### Get available payment methods for currency

    const methods = config.paymentMethods['INR']
    // ['upi', 'bank_transfer', 'paytm']
