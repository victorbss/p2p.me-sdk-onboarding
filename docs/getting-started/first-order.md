# Phase 1: First Order

Your first order requires only a wallet connection. No KYC or reputation needed.

**New to these concepts?** → [Quick comparison of BUY vs SELL vs PAY](/flows/order-types)

## BUY Order (Simplest)

**Flow:**
1. User connects wallet
2. (Optional) Fraud check runs
3. User specifies currency, amount, payment method
4. Order placed on-chain via placeOrder()
5. Merchant accepts
6. User completes payment
7. User receives USDC

Environment defaults apply - new users have standard limits.

👉 **[View Code Example](/flows/buy-first)** - Copy-paste ready implementation

## SELL Order (Requires USDC)

**Flow:**
1. User must already own USDC
2. User approves USDC (approveUsdc)
3. User specifies currency and amount
4. Order placed on-chain
5. Merchant accepts
6. User sends payment destination (setSellOrderUpi)
7. User receives fiat

👉 **[View Code Example](/flows/sell)** - Two-step approval + placement

## PAY Order (Requires USDC)

**Flow:**
1. User owns USDC
2. User approves USDC (approveUsdc)
3. User specifies recipient and amount
4. Order placed on-chain (goes to escrow)
5. Merchant accepts and pays recipient
6. Complete

👉 **[View Code Example](/flows/pay)** - Send USDC directly to recipients
