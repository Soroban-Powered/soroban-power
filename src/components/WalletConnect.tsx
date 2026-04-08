'use client'

import { useState, useEffect } from 'react'
import { Wallet, WalletOff, Copy, Check } from 'lucide-react'
import { WalletInfo } from '@/types'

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

export default function WalletConnect() {
  const [walletInfo, setWalletInfo] = useState<WalletInfo>({
    publicKey: '',
    isConnected: false,
    network: 'testnet'
  })
  const [isConnecting, setIsConnecting] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    checkConnection()
  }, [])

  const checkConnection = async () => {
    if (typeof window !== 'undefined' && window.freighter) {
      try {
        const connected = await window.freighter.isConnected()
        const network = await window.freighter.getNetwork()
        
        if (connected) {
          const userInfo = await window.freighter.getUserInfo()
          setWalletInfo({
            publicKey: userInfo.publicKey,
            isConnected: true,
            network: network.includes('testnet') ? 'testnet' : 'mainnet'
          })
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error)
      }
    }
  }

  const connectWallet = async () => {
    if (!window.freighter) {
      window.open('https://www.freighter.app/', '_blank')
      return
    }

    setIsConnecting(true)
    try {
      const userInfo = await window.freighter.connect()
      const network = await window.freighter.getNetwork()
      
      setWalletInfo({
        publicKey: userInfo.publicKey,
        isConnected: true,
        network: network.includes('testnet') ? 'testnet' : 'mainnet'
      })
    } catch (error) {
      console.error('Error connecting wallet:', error)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setWalletInfo({
      publicKey: '',
      isConnected: false,
      network: 'testnet'
    })
  }

  const copyAddress = () => {
    navigator.clipboard.writeText(walletInfo.publicKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (!walletInfo.isConnected) {
    return (
      <button
        onClick={connectWallet}
        disabled={isConnecting}
        className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Wallet className="h-4 w-4" />
        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
      </button>
    )
  }

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2 bg-white border rounded-lg px-3 py-2">
        <div className="h-2 w-2 bg-green-500 rounded-full"></div>
        <span className="text-sm text-gray-600">
          {walletInfo.network === 'testnet' ? 'Testnet' : 'Mainnet'}
        </span>
      </div>
      
      <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
        <span className="text-sm font-mono text-gray-700">
          {formatAddress(walletInfo.publicKey)}
        </span>
        <button
          onClick={copyAddress}
          className="text-gray-500 hover:text-gray-700 transition-colors"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>

      <button
        onClick={disconnectWallet}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <WalletOff className="h-4 w-4" />
        Disconnect
      </button>
    </div>
  )
}
