/**
 * First Query Script - Testnet (Base Sepolia)
 * Run: npx tsx docs/scripts/first-query.testnet.ts
 */

import { createPublicClient, http } from 'viem'
import { baseSepolia } from 'viem/chains'

const WALLET_ADDRESS = '0x40458f16d820efDbce5E0778d6759A4698c73706'
const RPC_URL = 'https://sepolia.base.org'

async function runTestnetQueries() {
  console.log('📊 Running First Queries - TESTNET (Base Sepolia)\n')

  const publicClient = createPublicClient({
    chain: baseSepolia,
    transport: http(RPC_URL),
  })

  // Query 1: Get Block Number
  console.log('1️⃣  Getting latest block...')
  try {
    const blockNumber = await publicClient.getBlockNumber()
    console.log(`✅ Block Number: ${blockNumber}\n`)
  } catch (error) {
    console.log(`❌ Error: ${error}\n`)
  }

  // Query 2: Get Gas Price
  console.log('2️⃣  Getting gas price...')
  try {
    const gasPrice = await publicClient.getGasPrice()
    console.log(`✅ Gas Price: ${gasPrice.toString()} wei`)
    console.log(`   Gwei: ${(Number(gasPrice) / 10 ** 9).toFixed(2)}\n`)
  } catch (error) {
    console.log(`❌ Error: ${error}\n`)
  }

  // Query 3: Get Account Balance
  console.log(`3️⃣  Getting balance for ${WALLET_ADDRESS}...`)
  try {
    const balance = await publicClient.getBalance({
      address: WALLET_ADDRESS as `0x${string}`,
    })
    const balanceInEth = Number(balance) / 10 ** 18
    console.log(`✅ Balance: ${balanceInEth.toFixed(6)} ETH`)
    console.log(`   Raw: ${balance.toString()} wei\n`)
  } catch (error) {
    console.log(`❌ Error: ${error}\n`)
  }

  console.log('✨ Testnet Queries Complete!')
  console.log('Network: Base Sepolia (Chain ID: 84532)')
  console.log('Safe for testing and development 🧪')
}

runTestnetQueries().catch(console.error)
