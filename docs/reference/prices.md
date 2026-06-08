# Prices API

Get currency configuration and pricing info.

## getPriceConfig()

Get all supported currencies, exchange rates, and fees.

**Returns:**
- currencies: string[] - list of supported currencies
- exchangeRates: object - USDC conversion rates
- fees: object - platform and payment method fees
- limits: object - min/max amounts per currency
- paymentMethods: object - available methods per currency

## getReputationPerUsdcLimit()

Get transaction limit based on reputation.

**Parameters:**
- reputation: number

**Returns:**
- maxUsdcAmount: bigint
- maxDailyLimit: bigint
- maxMonthlyLimit: bigint

Higher reputation = higher limits.

## Usage

    const config = await prices.getPriceConfig()
    
    if (config.isOk()) {
      const value = config.value
      console.log('INR min:', value.limits.minAmount['INR'])
      console.log('UPI fee:', value.fees.paymentMethodFees['upi'])
    }
