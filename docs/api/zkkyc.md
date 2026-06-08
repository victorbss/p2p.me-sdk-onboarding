# ZK KYC API Reference

Zero-knowledge KYC verification flows.

## Factory Function

    import { createZkkyc } from '@p2pdotme/sdk/zkkyc'

    const zkkyc = createZkkyc({
      publicClient,
      contractAddresses: {
        zkkycRegistry: '0x...',
      },
    })

## createReclaimFlow()

Verify via social media (Twitter, etc) using Reclaim Protocol.

Signature:

    createReclaimFlow(params: {
      appId: string
      appSecret: string
      userId: string
      provider: 'twitter' | 'github' | 'google'
    }): ResultAsync<ProofData, ZkkycError>

Prerequisites:
- Install @reclaimprotocol/js-sdk
- Register app at Reclaim Protocol

Example:

    const result = await createReclaimFlow({
      appId: process.env.VITE_RECLAIM_APP_ID,
      appSecret: process.env.VITE_RECLAIM_APP_SECRET,
      userId: '0x742d35...',
      provider: 'twitter',
    })

    if (result.isOk()) {
      const proof = result.value
      console.log('Proof generated:', proof.commitment)
    }

## createZkPassportFlow()

Verify via ZK Passport (passport verification).

Signature:

    createZkPassportFlow(params: {
      domain: string // Your app domain (required!)
      userAddress: string
    }): ResultAsync<PassportProof, ZkkycError>

Prerequisites:
- Install @zkpassport/sdk
- Domain must not be localhost

Important: Domain parameter prevents impersonation attacks

Example:

    const result = await createZkPassportFlow({
      domain: 'https://myapp.com',
      userAddress: '0x742d35...',
    })

    if (result.isOk()) {
      console.log('Passport verified')
    }

## prepareSocialVerify()

Prepare on-chain social verification transaction.

Signature:

    prepareSocialVerify(params: {
      proofData: ProofData
    }): ResultAsync<PreparedTx, ZkkycError>

Example:

    const proof = await createReclaimFlow({ ... })

    if (proof.isOk()) {
      const prepared = await zkkyc.prepareSocialVerify({
        proofData: proof.value,
      })

      if (prepared.isOk()) {
        // Execute on-chain
      }
    }

## submitSocialVerify.execute()

Submit social verification proof on-chain.

Signature:

    submitSocialVerify.execute(params: {
      walletClient: WalletClient
      ...preparedTx
    }): ResultAsync<TxResult, ZkkycError>

Example:

    const executeResult = await zkkyc.submitSocialVerify.execute({
      walletClient,
      ...preparedTx.value,
    })

## prepareSubmitAnonAadharProof()

Prepare Aadhaar verification (India only).

Signature:

    prepareSubmitAnonAadharProof(params: {
      proofData: AadhaarProof
      userAddress: string
    }): ResultAsync<PreparedTx, ZkkycError>

Verification Levels

- Level 0: Not verified
- Level 1: Social verified (Twitter)
- Level 2: Aadhaar verified (India)
- Level 3: ZK Passport verified (highest)

## Error Codes

- PEER_DEPENDENCY_MISSING - SDK not installed
- VERIFICATION_FAILED - User failed verification
- INVALID_DOMAIN - Invalid domain for ZK Passport
- NETWORK_ERROR - RPC or service error
- PROOF_GENERATION_FAILED - Could not generate proof

## Supported Providers

### Social Verification
- Twitter
- GitHub
- Google
- LinkedIn

### Aadhaar (India)
- AnonAadhaar protocol
- Zero-knowledge proof

### ZK Passport
- Any valid passport
- Zero-knowledge proof
- Country-independent

## Best Practices

1. Verify in this order: ZK Passport > Aadhaar > Social
2. ZK Passport gives highest reputation
3. Store domain constant to prevent domain confusion
4. Handle peer dependency errors gracefully
5. Show users their verification level

## Common Errors

### Error: Peer dependency missing

Solution: Install required SDK:
    npm install @reclaimprotocol/js-sdk
    npm install @zkpassport/sdk

### Error: Invalid domain

Solution: Domain must be your actual app domain, not localhost

### Error: Verification failed

Solution: User must complete verification flow correctly

## Next Steps

- Order Completion After KYC
- Reputation Boost Calculation
- Advanced Verification Levels
