# Reputation Tracking

Monitor and build your reputation through completed transactions.

> **Concept:** See [Phase 3: Build Reputation](/getting-started/reputation) for the complete overview

## Check Reputation

    async function getReputation() {
      const limits = await profile.getTxLimits({
        user: userAddress,
      })

      if (limits.isOk()) {
        // Reputation determines limits
        console.log('Buy limit:', limits.value.dailyBuyLimit)
        console.log('Sell limit:', limits.value.dailySellLimit)
      }
    }

## How to Build

1. Complete buy orders
2. Complete sell orders  
3. Get KYC verified
4. Higher reputation = higher limits

## Reputation Multipliers

With KYC verification, reputation earned is multiplied:

- No KYC: 1x
- Social KYC: 1.5x
- Aadhaar KYC: 2x
- Passport KYC: 3x

Example: A sell order at reputation tier 1 earns:
- Without KYC: 20 reputation
- With Passport: 60 reputation

## Limits Increase

As reputation grows, transaction limits increase automatically.

Track your limits with `getTxLimits()` periodically.

## Quick Reference: Earning Reputation

```
BUY Order (Tier 1)  → +10 rep base
SELL Order (Tier 1) → +20 rep base
PAY Order (Tier 1)  → +10 rep base

With KYC Multiplier Applied:
  × 1.5 (Social) = 15/30/15 rep
  × 2.0 (Aadhaar) = 20/40/20 rep
  × 3.0 (Passport) = 30/60/30 rep
```

## Strategy to Maximize Reputation

**Fastest path (3 weeks):**
1. ✅ Buy USDC (Tier 1) → 10 rep
2. ✅ Sell USDC (Tier 1) → 20 rep
3. 👉 **Get KYC verified** (3x multiplier)
4. ✅ Buy USDC (Tier 2) → 30 rep
5. ✅ Sell USDC (Tier 2) → 60 rep
6. **Total: 150 rep → Tier 3 unlocked!**

## Next Steps

- **[Place more orders](/flows/buy-first)** to earn reputation
- **[Get KYC verified](/flows/kyc)** for 3x multiplier
- **[Check limits](/reference/profile)** periodically to see progress

## Pro Tip

Get KYC verified with Passport (3x multiplier) BEFORE your second round of orders. It will triple your reputation gains!
