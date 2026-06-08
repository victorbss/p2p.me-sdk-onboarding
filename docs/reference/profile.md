# Profile API

Check user balance, allowance, and transaction limits.

## getUsdcBalance()

Get user's USDC balance.

**Parameters:**
- owner: string - user address

**Returns:** bigint (6 decimals)

## getUsdcAllowance()

Check USDC approval amount for Diamond.

**Parameters:**
- owner: string
- spender: string - usually DIAMOND_ADDRESS

**Returns:** bigint approved amount

## getTxLimits()

Get buy/sell transaction limits.

**Parameters:**
- address: string
- currency: string

**Returns:**
- buyLimit: number
- sellLimit: number

Limits depend on:
- Reputation score
- KYC level
- Transaction history
- Account age

## getBalances()

Combined USDC + fiat balance with conversion.

**Parameters:**
- address: string
- currency: string

**Returns:**
- usdc: number
- fiat: number
- sellPrice: number
