# Orders API Reference

Complete reference for order operations (buy, sell, pay).

## Factory Function

    import { createOrders } from '@p2pdotme/sdk/orders'

    const orders = createOrders({
      publicClient,
      subgraphUrl: 'https://...',
      contractAddresses: {
        orderFlow: '0x...',
        orderProcessor: '0x...',
        p2pConfig: '0x...',
        reputationManager: '0x...',
      },
    })

## getOrder()

Fetch a single order by ID.

Signature:

    getOrder(params: {
      orderId: string
    }): ResultAsync<Order, OrdersError>

Returns:

    {
      id: string
      from: string // Buyer address
      to: string // Seller address
      type: 0 | 1 | 2 // Buy, Sell, or Pay
      currency: string // 'INR', 'BRL', etc
      amount: bigint
      status: 'placed' | 'accepted' | 'paid' | 'completed' | 'cancelled'
      paymentMethod: string
      createdAt: number // Unix timestamp
      completedAt?: number
    }

Example:

    const result = await orders.getOrder({
      orderId: 'order-123',
    })

    if (result.isOk()) {
      console.log('Order status:', result.value.status)
    }

## getOrders()

List orders with filtering.

Signature:

    getOrders(params: {
      user: string
      statuses?: string[]
      types?: number[]
      limit?: number
      offset?: number
    }): ResultAsync<Order[], OrdersError>

Example:

    const result = await orders.getOrders({
      user: '0x742d35...',
      statuses: ['completed'],
      limit: 10,
    })

## placeOrder.prepare()

Prepare an order transaction (buy, sell, or pay).

Signature:

    placeOrder.prepare(params: {
      orderType: 0 | 1 | 2
      currency: string
      amount: number
      paymentMethod: string
      recipient?: string // For Pay orders
      settleWithUpi?: boolean // For Sell orders
    }): ResultAsync<PreparedTx, OrdersError>

## placeOrder.execute()

Execute a prepared order transaction.

Signature:

    placeOrder.execute(params: {
      walletClient: WalletClient
      waitForReceipt?: boolean
      ...preparedTx
    }): ResultAsync<TxResult, OrdersError>

## cancelOrder.prepare()

Prepare order cancellation.

Signature:

    cancelOrder.prepare(params: {
      orderId: string
    }): ResultAsync<PreparedTx, OrdersError>

## cancelOrder.execute()

Execute order cancellation.

Signature:

    cancelOrder.execute(params: {
      walletClient: WalletClient
      ...preparedTx
    }): ResultAsync<TxResult, OrdersError>

## approveUsdc.prepare()

Prepare USDC approval.

Signature:

    approveUsdc.prepare(params: {
      amount: bigint // In smallest unit (6 decimals)
    }): ResultAsync<PreparedTx, OrdersError>

## approveUsdc.execute()

Execute USDC approval.

Signature:

    approveUsdc.execute(params: {
      walletClient: WalletClient
      ...preparedTx
    }): ResultAsync<TxResult, OrdersError>

## Order Types

- 0: Buy (user buys USDC with fiat)
- 1: Sell (user sells USDC for fiat)
- 2: Pay (direct peer-to-peer transfer)

## Order Statuses

- placed: Order created, waiting for match
- accepted: Counterparty accepted
- paid: Payment made
- completed: Order finished
- cancelled: Order cancelled

## Error Codes

- ORDER_NOT_FOUND
- INVALID_ORDER_ID
- INSUFFICIENT_BALANCE
- INVALID_PARAMETERS
- TRANSACTION_FAILED
- NETWORK_ERROR
- FRAUD_CHECK_FAILED
- ALREADY_COMPLETED

## Best Practices

1. Always use prepare() before execute()
2. Handle Result types with isOk()/isErr()
3. Validate amounts before submitting
4. Check fraud score for buy orders
5. Wait for receipt confirmation
6. Handle network timeouts gracefully

## Next Steps

- Prices API Reference
- Profile API Reference
- ZK KYC Integration
