# Fraud Engine API

Optional fraud detection and device fingerprinting (beta).

⚠️ **Status:** Optional peer dependency. May not be available in all SDK versions.

## Overview

The fraud engine helps detect suspicious patterns before placing buy orders using:
- Device fingerprinting (FingerprintJS)
- Behavior analysis (SEON)
- Transaction pattern detection

## Availability

Check if available in your SDK version:

```typescript
import { createFraudEngine } from '@p2pdotme/sdk/fraud-engine'
// If import fails, fraud engine is not available in your version
```

## Usage Example

```typescript
const fraudEngine = createFraudEngine({
  apiKey: process.env.VITE_SEON_API_KEY,
  sessionId: 'unique-session-id',
})

const result = await fraudEngine.init()
if (result.isOk()) {
  console.log('Fraud detection ready')
}
```

## Note

This feature is optional. Most use cases don't require fraud detection on testnet. Enable only if specifically needed for your application.
