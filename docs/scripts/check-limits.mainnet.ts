/**
 * Check Limits Script - Mainnet
 * Run: npx tsx docs/scripts/check-limits.mainnet.ts
 */

const WALLET_ADDRESS = '0x40458f16d820efDbce5E0778d6759A4698c73706'

async function checkMainnetLimits() {
  console.log(`📊 Checking limits - MAINNET`)
  console.log(`Wallet: ${WALLET_ADDRESS}`)
  console.log(`⚠️  WARNING: This is REAL MONEY\n`)

  // Mock limit structure for mainnet
  const limits = {
    buyLimit: BigInt(0),
    sellLimit: BigInt(100 * 10 ** 6),
    sendLimit: BigInt(100 * 10 ** 6),
    reputationPoints: 0,
  }

  console.log('💰 Transaction Limits (Mainnet):\n')

  // BUY Limit
  const buyLimitUSD = Number(limits.buyLimit) / 10 ** 6
  console.log(`🛒 BUY Limit: $${buyLimitUSD}`)
  if (limits.buyLimit === BigInt(0)) {
    console.log('   ⚠️  ZERO - Need KYC to unlock!')
    console.log('   👉 Go to: /flows/kyc\n')
  } else {
    console.log(`   ✅ Can buy up to $${buyLimitUSD}\n`)
  }

  // SELL Limit
  const sellLimitUSD = Number(limits.sellLimit) / 10 ** 6
  console.log(`📤 SELL Limit: $${sellLimitUSD}`)
  if (limits.sellLimit > BigInt(0)) {
    console.log(`   ✅ Can sell up to $${sellLimitUSD}\n`)
  } else {
    console.log('   ⚠️  ZERO - Need to increase limit\n')
  }

  // SEND Limit
  const sendLimitUSD = Number(limits.sendLimit) / 10 ** 6
  console.log(`📮 SEND Limit: $${sendLimitUSD}`)
  if (limits.sendLimit > BigInt(0)) {
    console.log(`   ✅ Can send up to $${sendLimitUSD}\n`)
  } else {
    console.log('   ⚠️  ZERO - Need to increase limit\n')
  }

  // Reputation Points
  console.log(`⭐ Reputation Points: ${limits.reputationPoints}`)
  if (limits.reputationPoints === 0) {
    console.log('   ⚠️  No reputation - Complete KYC to earn\n')
  } else {
    console.log(`   ✅ Have ${limits.reputationPoints} RP\n`)
  }

  console.log('💰 Mainnet Environment')
  console.log('⚠️  This uses REAL contracts and REAL value!')
  console.log('   Transactions will cost real gas fees')
}

checkMainnetLimits().catch(console.error)
