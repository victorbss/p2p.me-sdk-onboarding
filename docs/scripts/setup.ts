/**
 * Setup Script - Verifies SDK initialization
 * Run: npx tsx docs/scripts/setup.ts
 */

import { createPublicClient, http } from 'viem'
import { baseSepolia } from 'viem/chains'

async function setupSDK() {
  console.log('🚀 Initializing SDK...\n')

  // Check env vars
  const diamondAddress = process.env.VITE_DIAMOND_ADDRESS
  const usdcAddress = process.env.VITE_USDC_ADDRESS
  const subgraphUrl = process.env.VITE_SUBGRAPH_URL
  const rpcUrl = process.env.VITE_RPC_URL || 'https://sepolia.base.org'

  console.log('📋 Environment Variables:')
  console.log(`  DIAMOND_ADDRESS: ${diamondAddress ? '✅' : '❌'} ${diamondAddress || 'NOT SET'}`)
  console.log(`  USDC_ADDRESS: ${usdcAddress ? '✅' : '❌'} ${usdcAddress || 'NOT SET'}`)
  console.log(`  SUBGRAPH_URL: ${subgraphUrl ? '✅' : '❌'} ${subgraphUrl ? 'SET' : 'NOT SET'}`)
  console.log(`  RPC_URL: ${rpcUrl}\n`)

  // Create public client
  const publicClient = createPublicClient({
    chain: baseSepolia,
    transport: http(rpcUrl),
  })

  console.log('✅ Public Client Created')
  console.log(`  Chain: ${publicClient.chain.name}`)
  console.log(`  Chain ID: ${publicClient.chain.id}\n`)

  // Test RPC connection
  try {
    const blockNumber = await publicClient.getBlockNumber()
    console.log(`✅ RPC Connected`)
    console.log(`  Latest Block: ${blockNumber}\n`)
  } catch (error) {
    console.log(`❌ RPC Error: ${error}\n`)
    return
  }

  console.log('✨ Setup Complete! You can now:')
  console.log('  1. Run docs/scripts/first-query.ts for basic queries')
  console.log('  2. Set up wallet for Buy/Sell/Pay operations')
}

setupSDK().catch(console.error)
