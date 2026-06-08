# Orders API

Place, manage, and execute P2P orders.

## placeOrder.execute()

Place a buy, sell, or pay order.

**Parameters:**
- walletClient: WalletClient - for signing
- waitForReceipt: boolean - wait for on-chain confirmation
- orderType: 0 (buy) | 1 (sell) | 2 (pay)
- currency: string - 'INR', 'BRL', etc
- user: string - user address
- recipientAddr: string - recipient address
- amount: bigint - USDC amount (6 decimals)
- fiatAmount: bigint - fiat amount (6 decimals)
- fiatAmountLimit: bigint - optional limit

**Returns:** Result with orderId in meta

## approveUsdc.execute()

Approve USDC for spending (required for SELL and PAY).

**Parameters:**
- walletClient: WalletClient
- amount: bigint - approval amount

**Returns:** Transaction result

## getOrder()

Fetch an order by ID.

**Returns:**
- id, status, type, currency, amount
- from, to addresses
- timestamps

## getOrders()

List orders for a user.

**Parameters:**
- user: string
- statuses: string[] - filter by status
- skip, limit - pagination

**Returns:** Array of orders

## setSellOrderUpi()

Send encrypted payment destination for SELL orders.

Only used for SELL orders after merchant accepts.

## Error Codes

- VALIDATION_ERROR - Invalid parameters
- INSUFFICIENT_BALANCE - Not enough USDC
- CIRCLE_SELECTION_FAILED - No available merchants
- TRANSACTION_FAILED - On-chain revert
