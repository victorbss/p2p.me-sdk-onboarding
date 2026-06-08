# FAQ - Frequently Asked Questions

Common questions from the community.

## Getting Started

### Do I need to register an account before placing orders?

No. There is no `registerAccount` process needed. You can place orders immediately with just a wallet connection. The SDK handles everything on-chain.

### Do I need an API key to integrate the SDK?

No. The SDK is open source and available as an npm package. Just add `@p2pdotme/sdk` to your dependencies and configure the environment variables with the contract addresses.

**Ref:** [Setup SDK](/flows/setup)

### Is the diamond contract open source?

The contracts are available in the [P2P GitHub repository](https://github.com/p2pdotme). Check the relevant repos for verified contract implementations.

## KYC & Verification

### Do I need KYC to trade?

**Testnet:** No, KYC is optional. You can test trading without verification.

**Mainnet:** Higher limits require KYC verification. Starting limit is $100 without KYC.

### What KYC methods are available?

Three options:
1. **Social Verification** (X, GitHub, LinkedIn, Google) - Quickest
2. **ZK Passport** - Requires valid passport, highest limits (3x multiplier)
3. **Aadhaar** - India-specific, zero-knowledge proof

Each provides different reputation multipliers.

**Ref:** [KYC Integration](/flows/kyc)

### How do I set up KYC?

1. Choose your verification method
2. Register with the service provider and get credentials
3. Add credentials to `.env.local`
4. Call the appropriate `create*Flow()` function

This is currently a **manual process** - full integration examples coming soon.

### My KYC verification failed or limits didn't increase

KYC verification has specific requirements:
- Verification must be completed on-chain
- Some providers have stricter criteria than others
- Status may take a few minutes to reflect
- Test on testnet first before mainnet

Contact support if verification consistently fails.

## Limits & Trading

### How do I increase my buy limit on testnet?

**Testnet limits start at 0.** To increase:
1. Complete social verification (X, GitHub, LinkedIn)
2. Each successful verification increases your limit
3. On mainnet: Limits are based on reputation and KYC level

For testnet support, contact the community support group.

### My transaction reverted with "BUY_ORDER_AMOUNT_EXCEEDS_LIMIT"

Your current limit is too low for the order amount. Check your limits:

```typescript
const limits = await sdkClients.profile.getTxLimits({
  user: userAddress,
})
console.log('Buy limit:', limits.value.dailyBuyLimit)
```

**Solution:**
- Reduce order amount to be within limits
- Increase limit through KYC verification
- Build reputation through completed orders

**Ref:** [Phase 2: KYC](/getting-started/kyc)

### How do I calculate the correct fiat amount?

Use the price config to get accurate conversions:

```typescript
const priceConfig = await sdkClients.prices.getPriceConfig({ 
  currency: 'BRL' 
})
```

**Note:** The values include decimals (6 places). Example: 180000000 with 6 decimals = $180.

## SDK Integration

### What is ResultAsync pattern?

All SDK methods return `Result` types from `neverthrow`. They never throw exceptions.

```typescript
const result = await orders.placeOrder.execute(params)

// ✅ Always check before using
if (result.isOk()) {
  console.log('Success:', result.value)
} else {
  console.error('Error:', result.error)
}
```

This makes error handling explicit and predictable.

### How do I handle errors in the SDK?

```typescript
const result = await profile.getUsdcBalance({ owner: userAddress })

// Option 1: Use .isOk()
if (!result.isOk()) {
  console.error(`Error code: ${result.error.code}`)
  console.error(`Message: ${result.error.message}`)
  return
}

// Option 2: Use .match()
result.match(
  (success) => console.log('Balance:', success),
  (error) => console.error('Failed:', error.code)
)
```

### How long do on-chain transactions take?

- **Testnet (Base Sepolia):** 5-30 seconds
- **Mainnet (Base):** 2-10 seconds

Use `waitForReceipt: true` in execute functions to wait for confirmation.

## SDK Patterns

### What are Result types?

All SDK methods return `Result` types (from neverthrow library). They never throw exceptions.

**Always use .match() or .isOk() to handle results:**

```typescript
// Option 1: Use .match()
const result = await orders.placeOrder.execute(params);
result.match(
  (success) => console.log('Success:', success.hash),
  (error) => console.error('Error:', error.code)
);

// Option 2: Use .isOk()
if (result.isOk()) {
  console.log('Hash:', result.value.hash);
} else {
  console.error('Error:', result.error.code);
}
```

This prevents unexpected exceptions and ensures you always handle errors properly.

## Support

### Something is still wrong - where do I get help?

1. **SDK Issues:** Check [Troubleshooting](/flows/troubleshooting) guide
2. **Official Docs:** [P2P Foundation Docs](https://docs.p2p.foundation/pt/for-builders/sdk)
3. **Community:** [Discord](https://discord.gg/p2pdotme) / [Telegram](https://t.me/P2Pdotme)
4. **Code Examples:** See [Setup](/flows/setup) and [Order Examples](/flows/buy-first)
5. **Contribute:** Check [GitHub repos](https://github.com/p2pdotme)

### How can I contribute to P2P.me?

Check out:
- [P2P GitHub repositories](https://github.com/p2pdotme)
- [P2P Foundation Docs](https://docs.p2p.foundation/for-community/four-tracks) - Ambassador program
- SDK, user app, docs and more repositories available
