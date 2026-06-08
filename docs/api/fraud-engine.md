# Fraud Engine API Reference

Fraud detection and device fingerprinting.

## Factory Function

    import { createFraudEngine } from '@p2pdotme/sdk/fraud-engine'

    const fraudEngine = createFraudEngine({
      apiKey: process.env.VITE_SEON_API_KEY,
      sessionId: 'unique-session-id',
    })

## init()

Initialize fraud detection (call once at app startup).

Signature:

    init(): ResultAsync<void, FraudError>

Features:
- Loads FingerprintJS
- Initializes SEON session
- Prepares fingerprinting

Example:

    const result = await fraudEngine.init()

    if (result.isOk()) {
      console.log('Fraud engine ready')
    }

## checkBuyOrder()

Check fraud signals for a buy order (doesn't place order).

Signature:

    checkBuyOrder(params: {
      amount: number
      currency: string
      paymentMethod: string
    }): ResultAsync<FraudCheckResult, FraudError>

Returns:

    {
      riskScore: number // 0-100
      signals: Signal[]
      isApproved: boolean
    }

Example:

    const result = await fraudEngine.checkBuyOrder({
      amount: 5000,
      currency: 'INR',
      paymentMethod: 'upi',
    })

    if (result.isOk()) {
      const { riskScore } = result.value

      if (riskScore < 30) {
        console.log('Low risk - approved')
      } else if (riskScore > 75) {
        console.log('High risk - blocked')
      }
    }

## processBuyOrder()

Full workflow: fraud check + order placement + auto-link.

Signature:

    processBuyOrder(params: {
      amount: number
      currency: string
      paymentMethod: string
      onOrderPlaced: (orderId: string) => Promise<string>
    }): ResultAsync<ProcessResult, FraudError>

Example:

    const result = await fraudEngine.processBuyOrder({
      amount: 5000,
      currency: 'INR',
      paymentMethod: 'upi',
      onOrderPlaced: async (orderId) => {
        console.log('Order placed:', orderId)
        return orderId
      },
    })

    if (result.isOk()) {
      const { riskScore, linkedOrderId } = result.value
      console.log('Order linked with fraud signals')
    }

## logFingerprint()

Log device fingerprint for wallet address.

Signature:

    logFingerprint(params: {
      wallet: string
    }): ResultAsync<void, FraudError>

Use case: Link wallet to device for reputation

Example:

    const result = await fraudEngine.logFingerprint({
      wallet: '0x742d35...',
    })

## cleanupSeonStorage()

Clean up SEON session storage on logout.

Signature:

    cleanupSeonStorage(): void

Example:

    function handleLogout() {
      fraudEngine.cleanupSeonStorage()
      // User logged out
    }

## Risk Scores

- 0-20: Very Low Risk
- 21-40: Low Risk
- 41-60: Medium Risk
- 61-80: High Risk
- 81-100: Very High Risk / Blocked

## Fraud Signals

Detected signals include:
- Device fingerprint match
- Transaction pattern anomaly
- Velocity check failure
- SEON risk assessment
- IP reputation check
- Email verification status

## Error Codes

- SEON_API_ERROR - SEON service unavailable
- FINGERPRINT_ERROR - FingerprintJS failed
- NETWORK_ERROR - Connection error
- INVALID_PARAMETERS - Bad parameters

## Best Practices

1. Call init() once at app startup
2. Always check fraud before buy orders
3. Don't block on high risk (may be false positive)
4. Log fingerprints for new wallets
5. Clean up on logout
6. Cache fingerprints responsibly

## Common Scenarios

### New User (High Risk)

    const result = await fraudEngine.checkBuyOrder({
      amount: 5000,
      currency: 'INR',
      paymentMethod: 'upi',
    })

    // Likely higher risk score
    // Suggestion: Start with smaller amounts

### Returning User (Low Risk)

    // Same check with same wallet
    // Risk score should be lower

### Suspicious Activity

    if (riskScore > 80) {
      // Block transaction
      // Suggest additional verification
    }

## Integration with Orders

    import { orders } from './sdk'

    const fraudCheck = await fraudEngine.checkBuyOrder(...)

    if (fraudCheck.isOk() && fraudCheck.value.riskScore < 75) {
      const orderResult = await orders.placeOrder.execute(...)
    }

## Privacy

- No personal data is stored
- Device fingerprint is anonymized
- SEON complies with GDPR
- No cross-domain tracking

## Next Steps

- Fraud Detection Best Practices
- Risk Assessment Guide
- Multi-factor Authentication
