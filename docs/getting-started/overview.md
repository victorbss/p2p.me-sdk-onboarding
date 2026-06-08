# Real User Journey Overview

The P2P.me protocol has 3 natural phases for new users.

## Phase 1: First Order (No KYC Required)

A user can immediately place their first order with just a wallet connection.

**For BUY (easiest):**
1. Connect wallet
2. (Optional) Run fraud check
3. Place buy order
4. Wait for merchant to accept
5. Complete - receive USDC

**For SELL or PAY (requires USDC):**
1. Connect wallet
2. Approve USDC spending
3. Place sell/pay order
4. Complete payment flow
5. Receive fiat or send to recipient

**Key Point:** No KYC, no reputation required for first order. The protocol has default limits for new users.

## Phase 2: KYC Verification (Optional but Recommended)

After the first order, users can verify their identity to unlock higher limits and better rates.

**Methods Available:**
- Social verification (Twitter, GitHub, etc.)
- Aadhaar verification (India)
- ZK Passport verification

**Benefits:**
- Higher transaction limits
- Better reputation multipliers
- Faster order matching

## Phase 3: Build Reputation

Reputation is earned through completed transactions.

Each completed order increases reputation and unlocks higher limits.

## Visual User Journey

```
┌─────────────────┐
│  PHASE 1        │
│  First Order    │
│  (No KYC)       │
└────────┬────────┘
         │
    ┌────▼────────────────────┬──────────────┐
    │ Choose Transaction Type  │              │
    └────┬────────────────┬───┘              │
         │                │                  │
    ┌────▼────┐      ┌────▼────┐       ┌────▼────┐
    │   BUY   │      │  SELL   │       │   PAY   │
    │         │      │         │       │         │
    │Simplest │      │Requires │       │Requires │
    │         │      │Approval │       │Approval │
    └────┬────┘      └────┬────┘       └────┬────┘
         │                │                  │
         └────────────────┼──────────────────┘
                          │
                          ▼
         ┌───────────────────────────────┐
         │ 💡 OPTIONAL: Get KYC Verified │
         │ (2-3x Reputation Multiplier)  │
         └───────────┬───────────────────┘
                     │
                     ▼
         ┌───────────────────────────────┐
         │  PHASE 3: Build Reputation    │
         │ (Repeat orders for points)    │
         └───────────────────────────────┘
```

## Quick Links

### Learn First (Conceptual)
- 📖 [Phase 1: First Order](/getting-started/first-order) - Understand BUY/SELL/PAY flows
- 🔐 [Phase 2: KYC Verification](/getting-started/kyc) - Identity verification methods
- ⭐ [Phase 3: Build Reputation](/getting-started/reputation) - How reputation works

### Implement (Copy-Paste Code)
- 🗺️ [Journey Map](/flows/journey-map) - Visual flow of all steps
- 📋 [Order Types Comparison](/flows/order-types) - Quick reference
- 💻 [Setup SDK](/flows/setup) - Environment & initialization
- 💻 [BUY Code](/flows/buy-first) - Simplest example to start
- 💻 [SELL Code](/flows/sell) - Two-step approval + placement
- 💻 [PAY Code](/flows/pay) - Direct P2P transfers
- 💻 [KYC Code](/flows/kyc) - Verification methods
- 💻 [Reputation Code](/flows/reputation) - Track your progress

### Need Help?
- 🆘 [Troubleshooting](/flows/troubleshooting) - Solutions for common errors
- 🔗 [API Reference](/reference/orders) - Full API docs

## Recommended Path

**First Time?** Start here:
1. Read [Phase 1: First Order](/getting-started/first-order)
2. Copy code from [Buy USDC Example](/flows/buy-first)
3. Run it on testnet
4. Come back and do [SELL](/flows/sell) or [PAY](/flows/pay)

**Ready for KYC?**
1. Review [Phase 2: KYC](/getting-started/kyc)
2. Implement from [KYC Code Example](/flows/kyc)
3. Get verified
4. Repeat orders with 3x reputation multiplier!
