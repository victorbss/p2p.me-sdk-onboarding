/**
 * Setup Script - Mainnet (Base)
 * Run: npx tsx docs/scripts/setup.mainnet.ts
 */

import { createPublicClient, http } from 'viem'
import { base } from 'viem/chains'

async function setupSDKMainnet() {
  console.log('🚀 Initializing SDK - MAINNET (Base)\n')

  // Mainnet addresses
  const diamondAddress = process.env.VITE_DIAMOND_ADDRESS_MAINNET || '0x4cad6eC90e65baBec9335cAd728DDC610c316368'
  const usdcAddress = process.env.VITE_USDC_ADDRESS_MAINNET || '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'
  const rpcUrl = 'https://mainnet.base.org'

  console.log('📋 MAINNET Configuration:')
  console.log(`  Network: Base Mainnet (Chain ID: 8453)`)
  console.log(`  RPC: ${rpcUrl}`)
  console.log(`  Diamond: ${diamondAddress}`)
  console.log(`  USDC: ${usdcAddress}`)
  console.log(`  ⚠️  Subgraph: Requires custom deployment\n`)

  const publicClient = createPublicClient({
    chain: base,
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

  console.log('⚠️  MAINNET CONFIGURATION:')
  console.log('  This uses REAL contracts and REAL transactions!')
  console.log('  Be careful with wallet operations.\n')
  console.log('✨ Mainnet Setup Complete!')
}

setupSDKMainnet().catch(console.error)
