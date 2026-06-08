/**
 * Check Limits Script - Verify transaction limits for wallet
 * Run: npx tsx docs/scripts/check-limits.ts
 */

const WALLET_ADDRESS = '0x40458f16d820efDbce5E0778d6759A4698c73706'

async function checkLimits() {
  console.log(`📊 Checking limits for ${WALLET_ADDRESS}\n`)

  // Mock limit structure (in real scenario, would call SDK)
  const limits = {
    buyLimit: BigInt(0),
    sellLimit: BigInt(100 * 10 ** 6), // 100 USDC
    sendLimit: BigInt(100 * 10 ** 6), // 100 USDC
    reputationPoints: 0,
  }

  console.log('💰 Transaction Limits:\n')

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

  // Summary
  console.log('📋 Summary:')
  const canBuy = limits.buyLimit > BigInt(0)
  const canSell = limits.sellLimit > BigInt(0)
  const canSend = limits.sendLimit > BigInt(0)

  if (canBuy && canSell && canSend) {
    console.log('✨ All operations unlocked!')
  } else {
    console.log('⚠️  Need KYC to unlock all features')
    console.log('👉 Complete KYC: /flows/kyc')
  }
}

checkLimits().catch(console.error)
