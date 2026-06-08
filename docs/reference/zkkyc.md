# ZK KYC API

Identity verification methods (advanced feature).

⚠️ **Status:** KYC features require additional SDK setup and external service credentials.

## Available Methods

### 1. Social Verification (Reclaim Protocol)

Verify via social media accounts (Twitter/X, GitHub, LinkedIn, Google).

**Status:** Requires Reclaim Protocol credentials
- App ID and Secret from [Reclaim Protocol Dashboard](https://dev.reclaimprotocol.org)
- Optional peer dependency: `@reclaimprotocol/js-sdk`

### 2. ZK Passport

Verify via zero-knowledge passport proof.

**Status:** Requires ZK Passport SDK
- Optional peer dependency: `@zkpassport/sdk`
- Domain-based verification (prevents spoofing)

### 3. Aadhaar (India Only)

Zero-knowledge Aadhaar verification for Indian users.

**Status:** Regional, India-specific verification

## Verification Levels

- **Level 0:** Not verified (0x limit)
- **Level 1:** Social verified (1.5x reputation multiplier)
- **Level 2:** Aadhaar verified (2x multiplier)
- **Level 3:** Passport verified (3x multiplier - highest)

## Setup

To enable KYC features:

1. **Choose your verification method** (Social, Passport, or Aadhaar)
2. **Register with service provider** and get credentials
3. **Install peer dependencies** if needed:
   ```bash
   npm install @reclaimprotocol/js-sdk  # For social verification
   npm install @zkpassport/sdk          # For passport verification
   ```
4. **Add credentials to `.env.local`:**
   ```
   VITE_RECLAIM_APP_ID=your_app_id
   VITE_RECLAIM_APP_SECRET=your_app_secret
   ```

## Important

- Verification is **optional** - you can trade without KYC on testnet
- On mainnet, higher limits require KYC verification
- Verification is **permanent** once completed
- No personal data is exposed (zero-knowledge proofs)
- Use **after your first successful order** for best results

## Current Limitations

- Reclaim Protocol integration may require format adjustments
- ZK Passport availability depends on region
- Test thoroughly on testnet before mainnet

👉 **Learn more:** See [KYC Integration Guide](/flows/kyc)
