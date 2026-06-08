/**
 * First Query Script - Basic SDK Queries
 * Run: npx tsx docs/scripts/first-query.ts
 */

import { createPublicClient, http } from 'viem'
import { baseSepolia } from 'viem/chains'

const WALLET_ADDRESS = '0x40458f16d820efDbce5E0778d6759A4698c73706'
const RPC_URL = process.env.VITE_RPC_URL || 'https://sepolia.base.org'
const USDC_ADDRESS = process.env.VITE_USDC_ADDRESS

async function runQueries() {
  console.log('📊 Running First Queries\n')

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
    console.log(`✅ Gas Price: ${gasPrice.toString()} wei\n`)
  } catch (error) {
    console.log(`❌ Error: ${error}\n`)
  }

  // Query 3: Get Account Balance
  console.log(`3️⃣  Getting balance for ${WALLET_ADDRESS}...`)
  try {
    const balance = await publicClient.getBalance({
      address: WALLET_ADDRESS as `0x${string}`,
    })
    const balanceInEth = balance / BigInt(10 ** 18)
    console.log(`✅ Balance: ${balanceInEth.toString()} ETH`)
    console.log(`   Raw: ${balance.toString()} wei\n`)
  } catch (error) {
    console.log(`❌ Error: ${error}\n`)
  }

  console.log('✨ Queries Complete!')
  console.log('\nNext Steps:')
  console.log('  • Set up wallet for transactions')
  console.log('  • Implement KYC for higher limits')
  console.log('  • Place Buy/Sell/Pay orders')
}

runQueries().catch(console.error)
