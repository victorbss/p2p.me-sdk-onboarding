/**
 * Setup Script - Testnet (Base Sepolia)
 * Run: npx tsx docs/scripts/setup.testnet.ts
 */

import { createPublicClient, http } from 'viem'
import { baseSepolia } from 'viem/chains'

async function setupSDKTestnet() {
  console.log('🚀 Initializing SDK - TESTNET (Base Sepolia)\n')

  // Testnet addresses
  const diamondAddress = process.env.VITE_DIAMOND_ADDRESS || '0xce868398FDaDcA368EAc203222874D6888532aE2'
  const usdcAddress = process.env.VITE_USDC_ADDRESS || '0xDABa329Ed949f28F64019f22c33c3B253B2Ded60'
  const subgraphUrl = process.env.VITE_SUBGRAPH_URL || 'https://api.studio.thegraph.com/query/110312/indexer-one/version/latest'
  const rpcUrl = 'https://sepolia.base.org'

  console.log('📋 TESTNET Configuration:')
  console.log(`  Network: Base Sepolia (Chain ID: 84532)`)
  console.log(`  RPC: ${rpcUrl}`)
  console.log(`  Diamond: ${diamondAddress}`)
  console.log(`  USDC: ${usdcAddress}`)
  console.log(`  Subgraph: ${subgraphUrl}\n`)

  const publicClient = createPublicClient({
    chain: baseSepolia,
    transport: http(rpcUrl),
  })

  console.log('✅ Public Client Created')
  console.log(`  Chain: ${publicClient.chain.name}`)
  console.log(`  Chain ID: ${publicClient.chain.id}\n`)

  try {
    const blockNumber = await publicClient.getBlockNumber()
    console.log(`✅ RPC Connected`)
    console.log(`  Latest Block: ${blockNumber}\n`)
  } catch (error) {
    console.log(`❌ RPC Error: ${error}\n`)
    return
  }

  console.log('✨ Testnet Setup Complete!')
  console.log('  Ready for development and testing')
}

setupSDKTestnet().catch(console.error)
