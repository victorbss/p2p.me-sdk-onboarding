# Order Types Comparison

Quick reference for choosing the right order type.

## Side-by-Side Comparison

| Feature | BUY | SELL | PAY |
|---------|-----|------|-----|
| **Get USDC from** | Merchant | Convert to fiat | Use your USDC |
| **Start with** | Fiat (INR, BRL, etc) | USDC | USDC |
| **Approval needed** | ❌ No | ✅ Yes | ✅ Yes |
| **Transactions** | 1️⃣ One | 2️⃣ Two | 2️⃣ Two |
| **Complexity** | ⭐ Easiest | ⭐⭐ Medium | ⭐⭐ Medium |
| **Time to code** | 5 min | 10 min | 10 min |
| **Use when** | New to crypto | Cash out | Send to others |
| **Code example** | [Buy USDC](/flows/buy-first) | [Sell USDC](/flows/sell) | [Send Money](/flows/pay) |

## Visual Flow Diagrams

### BUY: Get USDC

```
START: Have fiat (INR/BRL/etc)
  ↓
1. Place buy order ✓ (no approval)
  ↓
2. Merchant accepts
  ↓
3. You send fiat payment
  ↓
4. Merchant confirms
  ↓
END: You have USDC ✅
```

### SELL: Convert to Fiat

```
START: Have USDC
  ↓
1. Approve USDC ✓ (required)
  ↓
2. Place sell order ✓
  ↓
3. Merchant accepts
  ↓
4. You send payment destination (UPI, bank, etc)
  ↓
5. Merchant confirms payment
  ↓
END: You have fiat ✅
```

### PAY: Send to Recipient

```
START: Have USDC + recipient address
  ↓
1. Approve USDC ✓ (required)
  ↓
2. Send to escrow ✓
  ↓
3. Merchant accepts
  ↓
4. Merchant pays recipient off-chain
  ↓
5. Merchant confirms
  ↓
END: Recipient has payment ✅
```

## Choose Your Order Type

**Starting out?**
👉 [Buy USDC](/flows/buy-first) - No approval needed, simplest

**Have USDC, want cash?**
👉 [Sell USDC](/flows/sell) - Cash out to your bank

**Sending to someone?**
👉 [Send Money](/flows/pay) - Direct P2P transfer

## Code Snippet Comparison

All three use `placeOrder()` with different `orderType`:

```typescript
// BUY (orderType: 0)
await orders.placeOrder.execute({
  orderType: 0, // BUY
  // No approval needed
})

// SELL (orderType: 1)
await orders.approveUsdc.execute({ amount })  // Step 1
await orders.placeOrder.execute({
  orderType: 1, // SELL
  // Approval required above
})

// PAY (orderType: 2)
await orders.approveUsdc.execute({ amount })  // Step 1
await orders.placeOrder.execute({
  orderType: 2, // PAY
  recipientAddr: recipientAddress, // Different recipient
})
```

## Common Mistakes

| Order | Common Error | Fix |
|-------|--------------|-----|
| **BUY** | None really! | Just follow the code |
| **SELL** | Forget to approve | Always approve FIRST |
| **SELL** | Wrong payment destination | Use correct UPI/bank account |
| **PAY** | Wrong recipient address | Check address carefully |
| **PAY** | Not enough balance | Check getTxLimits() first |

## Gas Costs

- **BUY**: 1 transaction ⚡
- **SELL**: 2 transactions (approval + order) ⚡⚡
- **PAY**: 2 transactions (approval + send) ⚡⚡

Estimate ~$0.10-0.50 per transaction on Mumbai testnet.
