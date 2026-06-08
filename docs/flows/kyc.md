# KYC Integration

Add identity verification to unlock higher trading limits and better reputation multipliers.

> **Concept:** See [Phase 2: KYC Verification](/getting-started/kyc) for the complete overview

⚠️ **Status:** KYC is optional on testnet. On mainnet, higher limits require verification.

## Available Methods

### 1. Social Verification (Reclaim Protocol)

Verify with social media accounts (Twitter/X, GitHub, LinkedIn, Google).

**Setup:**
1. Get credentials from [Reclaim Protocol Dashboard](https://dev.reclaimprotocol.org)
2. Add to `.env.local`:
   ```
   VITE_RECLAIM_APP_ID=your_app_id
   VITE_RECLAIM_APP_SECRET=your_app_secret
   ```
3. Call `createReclaimFlow()` from `@p2pdotme/sdk/zkkyc`

**Reputation Multiplier:** 1.5x

### 2. ZK Passport

Verify with a valid passport (country-independent).

**Setup:**
1. Install: `npm install @zkpassport/sdk`
2. Use your application domain (not localhost)
3. Call `createZkPassportFlow()` from `@p2pdotme/sdk/zkkyc`

**Reputation Multiplier:** 3x (highest)

### 3. Aadhaar (India Only)

Zero-knowledge Aadhaar verification for Indian residents.

**Reputation Multiplier:** 2x

## Verification Methods Comparison

| Method | Speed | Security | Best For |
|--------|-------|----------|----------|
| **Social (Reclaim)** | ⚡ Fastest | 🔒 Basic | Quick start |
| **Aadhaar (ZK)** | 🔄 Medium | 🔐 Strong | India users |
| **Passport (ZK)** | ⏱️ Varies | 🔐 Highest | Maximum limits |

## Reputation Multiplier Impact

After KYC, your reputation gains multiply:
- Social verified: **1.5x** (e.g., 20 rep → 30 rep)
- Aadhaar verified: **2x** (e.g., 20 rep → 40 rep)
- Passport verified: **3x** (e.g., 20 rep → 60 rep)

## Recommended Timing

✅ **After:** First successful order (Buy/Sell/Pay)
⏱️ **Before:** You need higher limits
🎯 **Best:** Passport for maximum multiplier

## Next Steps

1. **[Go back and complete your first order](/flows/buy-first)** if you haven't
2. **Choose your verification method** (Social easiest, Passport best)
3. **Start earning multiplied reputation** with KYC active
