import { TransactionBuilder, Networks, Asset, Operation, BASE_FEE } from '@stellar/stellar-sdk'
import { Project, Campaign, Milestone, Vote } from '@/types'

export class StellarService {
  private serverUrl: string
  private networkPassphrase: string

  constructor(network: 'testnet' | 'mainnet' = 'testnet') {
    this.serverUrl = network === 'testnet' 
      ? 'https://horizon-testnet.stellar.org' 
      : 'https://horizon.stellar.org'
    this.networkPassphrase = network === 'testnet' 
      ? Networks.TESTNET 
      : Networks.PUBLIC
  }

  // Helper function to get Freighter API
  private getFreighter() {
    if (typeof window !== 'undefined' && window.freighter) {
      return window.freighter
    }
    throw new Error('Freighter wallet not found. Please install Freighter extension.')
  }

  // Get current wallet address
  async getWalletAddress(): Promise<string> {
    const freighter = this.getFreighter()
    const { publicKey } = await freighter.getUserInfo()
    return publicKey
  }

  // Get current network
  async getNetwork(): Promise<string> {
    const freighter = this.getFreighter()
    return await freighter.getNetwork()
  }

  // Create donation transaction
  async createDonationTransaction(
    contractAddress: string,
    amount: number,
    donorAddress: string
  ): Promise<string> {
    const server = new stellarSdk.Server(this.serverUrl)
    const account = await server.loadAccount(donorAddress)
    
    // USDC asset on Stellar testnet (you'll need to use the correct asset code and issuer)
    const usdcAsset = new Asset('USDC', 'GBBD47IF6LWS7RH7U6PIVREHRKJ4CAPFBSW5AUYJ2HFLBKY4ARHQGIBAX')
    
    const transaction = new TransactionBuilder(account, {
      fee: BASE_FEE,
      networkPassphrase: this.networkPassphrase,
    })
      .addOperation(Operation.payment({
        destination: contractAddress,
        asset: usdcAsset,
        amount: amount.toString(),
      }))
      .setTimeout(30)
      .build()

    return transaction.toXDR()
  }

  // Sign and submit transaction
  async signAndSubmitTransaction(xdr: string): Promise<string> {
    const freighter = this.getFreighter()
    
    try {
      const signedXdr = await freighter.signTransaction(xdr, {
        network: this.networkPassphrase,
      })
      
      // Submit to network
      const server = new stellarSdk.Server(this.serverUrl)
      const transaction = TransactionBuilder.fromXDR(signedXdr, this.networkPassphrase)
      const result = await server.submitTransaction(transaction)
      
      return result.hash
    } catch (error) {
      console.error('Transaction failed:', error)
      throw error
    }
  }

  // Create vote transaction for Soroban contract
  async createVoteTransaction(
    contractAddress: string,
    milestoneId: number,
    vote: boolean,
    voterAddress: string
  ): Promise<string> {
    const server = new stellarSdk.Server(this.serverUrl)
    const account = await server.loadAccount(voterAddress)
    
    // This would be a Soroban contract invocation
    // For now, this is a placeholder showing the structure
    const transaction = new TransactionBuilder(account, {
      fee: BASE_FEE,
      networkPassphrase: this.networkPassphrase,
    })
      .addOperation(Operation.invokeContract({
        contract: contractAddress,
        function: 'vote',
        args: [
          // Convert parameters to Soroban format
          // This would need proper Soroban SDK integration
        ]
      }))
      .setTimeout(30)
      .build()

    return transaction.toXDR()
  }

  // Get account balance
  async getAccountBalance(address: string): Promise<{ asset: string; balance: string }[]> {
    const server = new stellarSdk.Server(this.serverUrl)
    const account = await server.loadAccount(address)
    
    return account.balances.map((balance: any) => ({
      asset: balance.asset_type === 'native' ? 'XLM' : `${balance.asset_code}:${balance.asset_issuer}`,
      balance: balance.balance,
    }))
  }

  // Get transaction details
  async getTransactionDetails(txHash: string) {
    const server = new stellarSdk.Server(this.serverUrl)
    try {
      const transaction = await server.transactions()
        .transaction(txHash)
        .call()
      return transaction
    } catch (error) {
      console.error('Failed to get transaction details:', error)
      throw error
    }
  }

  // Format address for display
  formatAddress(address: string): string {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  // Validate Stellar address
  isValidStellarAddress(address: string): boolean {
    try {
      stellarSdk.StrKey.decodeEd25519PublicKey(address)
      return true
    } catch {
      return false
    }
  }

  // Convert USD to USDC amount (smallest unit)
  usdToUsdc(amount: number): string {
    // USDC typically has 7 decimals on Stellar
    return (amount * 10000000).toString()
  }

  // Convert USDC amount to USD
  usdcToUsd(amount: string): number {
    return parseFloat(amount) / 10000000
  }
}

// Create singleton instance
export const stellarService = new StellarService('testnet')

// Type declarations for Freighter
declare global {
  interface Window {
    freighter?: {
      isConnected: () => Promise<boolean>
      getUserInfo: () => Promise<{ publicKey: string }>
      connect: () => Promise<{ publicKey: string }>
      signTransaction: (xdr: string, options?: { network: string }) => Promise<string>
      getNetwork: () => Promise<string>
    }
  }
}
