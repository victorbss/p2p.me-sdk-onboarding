# Developer Journey Map

Quick visual guide showing how all the pieces fit together.

## Step-by-Step Journey

```
START: Developer needs to implement P2P payments

    ↓
    
1️⃣  SETUP
   └─→ [Setup SDK](/flows/setup)
       Install packages, initialize clients
       
    ↓
    
2️⃣  FIRST ORDER - Pick ONE path:
   ├─→ [Buy USDC](/flows/buy-first) ⭐ START HERE
   │   (No approval, simplest)
   │
   ├─→ [Sell USDC](/flows/sell)
   │   (Needs approval)
   │
   └─→ [Send Money](/flows/pay)
       (Needs approval)

   🆘 Not sure which one? → [See Order Types Comparison](/flows/order-types)

    ↓
    
3️⃣  UNLOCK HIGHER LIMITS (Optional but Recommended)
   └─→ [Add KYC Verification](/flows/kyc)
       Choose: Social, Aadhaar, or Passport
       Benefit: 2-3x reputation multiplier
       
    ↓
    
4️⃣  REPEAT & BUILD REPUTATION
   └─→ [Repeat orders + track progress](/flows/reputation)
       Earn points with KYC multiplier
       Limits increase automatically
```

## Code Implementation Map

| Conceptual (Theory) | Code (Implementation) | Time |
|---|---|---|
| [Phase 1: First Order](/getting-started/first-order) | [Buy Code](/flows/buy-first) | 5 min |
| | [Sell Code](/flows/sell) | 5 min |
| | [Pay Code](/flows/pay) | 5 min |
| [Phase 2: KYC](/getting-started/kyc) | [KYC Code](/flows/kyc) | 10 min |
| [Phase 3: Reputation](/getting-started/reputation) | [Reputation Code](/flows/reputation) | 5 min |

## Feature Comparison

```
BUY              SELL             PAY
────────────────────────────────────────
✓ Simplest       ✓ Convert fiat    ✓ P2P transfer
✗ No approval    ✓ Requires app    ✓ Requires app
✓ Any user       ✓ For sellers     ✓ Needs recipient
✓ Start here     → Do after BUY    → Do after BUY
```

## Most Common Paths

**Path A: Get Started Fast**
- Buy → Sell → Repeat
- Time: 15 minutes
- Code: Copy-paste from [Buy](/flows/buy-first) + [Sell](/flows/sell)

**Path B: Optimize from Day 1**
- Buy → KYC Verified → Sell with 3x boost → Repeat
- Time: 25 minutes  
- Code: [Buy](/flows/buy-first) + [KYC](/flows/kyc) + [Sell](/flows/sell)

**Path C: Full Integration**
- Setup → All 3 order types → KYC → Track reputation
- Time: 1 hour
- Code: All flows

## Next Step

👉 **[Go to Quick Start](/getting-started/quick-start)** if you want to start coding now
