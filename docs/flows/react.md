# React Integration

Use SDK in React with hooks.

## Setup Provider

    import { SdkProvider } from '@p2pdotme/sdk/react'

    function App() {
      return (
        <SdkProvider
          publicClient={publicClient}
          diamondAddress={DIAMOND_ADDRESS}
          usdcAddress={USDC_ADDRESS}
        >
          <YourComponent />
        </SdkProvider>
      )
    }

## useOrders Hook

    import { useOrders } from '@p2pdotme/sdk/react'

    function OrderForm() {
      const orders = useOrders()

      const handleBuy = async () => {
        const result = await orders.placeOrder.execute({
          walletClient,
          orderType: 0,
          currency: 'INR',
          user: address,
          recipientAddr: address,
          amount: BigInt('100000000'),
          fiatAmount: BigInt('850000000'),
          fiatAmountLimit: 0n,
        })

        if (result.isOk()) {
          console.log('Order:', result.value.meta?.orderId)
        }
      }

      return <button onClick={handleBuy}>Buy USDC</button>
    }

## useProfile Hook

    import { useProfile } from '@p2pdotme/sdk/react'

    function Balance() {
      const profile = useProfile()
      const [balance, setBalance] = React.useState(0)

      React.useEffect(() => {
        profile.getUsdcBalance({ owner: address }).then(result => {
          if (result.isOk()) {
            setBalance(Number(result.value) / 1e6)
          }
        })
      }, [address])

      return <div>Balance: {balance} USDC</div>
    }

## usePrices Hook

    import { usePrices } from '@p2pdotme/sdk/react'

    function PriceInfo() {
      const prices = usePrices()
      const [config, setConfig] = React.useState(null)

      React.useEffect(() => {
        prices.getPriceConfig().then(result => {
          if (result.isOk()) {
            setConfig(result.value)
          }
        })
      }, [])

      return <div>Currencies: {config?.currencies.join(', ')}</div>
    }
