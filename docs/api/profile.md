# Profile API Reference

Access user balance, allowance, and transaction limit information.

## Factory Function

    import { createProfile } from '@p2pdotme/sdk/profile'

    const profile = createProfile({
      publicClient,
      contractAddresses: {
        usdc: '0x...',
        orderProcessor: '0x...',
        txLimits: '0x...',
      },
    })

## getUsdcBalance()

Get USDC balance for a user.

Signature:

    getUsdcBalance(params: {
      owner: string // User address
    }): ResultAsync<bigint, ProfileError>

Returns: Balance in smallest unit (6 decimals)

Example:

    const result = await profile.getUsdcBalance({
      owner: '0x742d35Cc6634C0532925a3b844Bc9e7595f42bE',
    })

    if (result.isOk()) {
      const balance = result.value
      const formatted = Number(balance) / 1e6 // Convert to USDC
      console.log('Balance:', formatted, 'USDC')
    }

## getUsdcAllowance()

Get approved USDC amount for spending.

Signature:

    getUsdcAllowance(params: {
      owner: string
      spender: string
    }): ResultAsync<bigint, ProfileError>

Returns: Allowed amount in smallest unit

Example:

    const result = await profile.getUsdcAllowance({
      owner: '0x742d35...',
      spender: '0x567890...', // Order processor address
    })

    if (result.isOk()) {
      const allowed = Number(result.value) / 1e6
      console.log('Approved for spending:', allowed, 'USDC')
    }

## getTxLimits()

Get transaction limits for a user.

Signature:

    getTxLimits(params: {
      user: string // User address
    }): ResultAsync<TransactionLimits, ProfileError>

Returns:

    {
      user: string
      dailyLimit: number // Daily transaction limit in USD
      monthlyLimit: number // Monthly transaction limit in USD
      dailyUsed: number // Amount used today
      monthlyUsed: number // Amount used this month
      dailyBuyLimit: number
      dailySellLimit: number
      monthlyBuyLimit: number
      monthlySellLimit: number
    }

Example:

    const result = await profile.getTxLimits({
      user: '0x742d35...',
    })

    if (result.isOk()) {
      const limits = result.value
      const dailyRemaining = limits.dailyLimit - limits.dailyUsed
      console.log('Daily remaining:', dailyRemaining)
    }

## Error Codes

- INVALID_ADDRESS - Invalid address format
- NETWORK_ERROR - RPC error
- CONTRACT_CALL_FAILED - Contract read failed

## Common Patterns

### Check if user can make purchase

    async function canBuy(user: string, amount: number) {
      const limitsResult = await profile.getTxLimits({ user })

      if (limitsResult.isErr()) return false

      const limits = limitsResult.value
      const remaining = limits.dailyBuyLimit - limits.dailyUsed

      return amount <= remaining
    }

### Ensure USDC approval

    async function ensureApproval(owner: string, spender: string, needed: bigint) {
      const allowanceResult = await profile.getUsdcAllowance({
        owner,
        spender,
      })

      if (allowanceResult.isErr()) return false

      return allowanceResult.value >= needed
    }

### Display user stats

    async function getUserStats(address: string) {
      const [balance, limits] = await Promise.all([
        profile.getUsdcBalance({ owner: address }),
        profile.getTxLimits({ user: address }),
      ])

      if (balance.isOk() && limits.isOk()) {
        return {
          balance: Number(balance.value) / 1e6,
          dailyRemaining: limits.value.dailyLimit - limits.value.dailyUsed,
          monthlyRemaining: limits.value.monthlyLimit - limits.value.monthlyUsed,
        }
      }
    }
