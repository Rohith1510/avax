import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const WalletConnectionIndicator = ({ className = '' }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState('0.00');
  const [network, setNetwork] = useState('Ethereum');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    // Check if MetaMask is installed
    const checkMetaMask = () => {
      if (typeof window !== 'undefined' && window.ethereum) {
        // Check if already connected
        checkConnection();
        
        // Listen for account changes
        window.ethereum.on('accountsChanged', (accounts) => {
          if (accounts.length > 0) {
            setAddress(accounts[0]);
            setIsConnected(true);
            fetchBalance(accounts[0]);
          } else {
            setIsConnected(false);
            setAddress('');
            setBalance('0.00');
          }
        });

        // Listen for chain changes
        window.ethereum.on('chainChanged', (chainId) => {
          // Update network based on chain ID
          const networks = {
            '0x1': 'Ethereum',
            '0xa86a': 'Avalanche',
            '0x89': 'Polygon',
            '0xa4b1': 'Arbitrum',
            '0xa': 'Optimism'
          };
          setNetwork(networks[chainId] || 'Unknown');
          
          // Refresh balance if connected
          if (isConnected && address) {
            fetchBalance(address);
          }
        });
      }
    };

    checkMetaMask();

    return () => {
      if (window.ethereum) {
        window.ethereum.removeAllListeners('accountsChanged');
        window.ethereum.removeAllListeners('chainChanged');
      }
    };
  }, [isConnected, address]);

  const checkConnection = async () => {
    try {
      if (window.ethereum) {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          setIsConnected(true);
          setAddress(accounts[0]);
          fetchBalance(accounts[0]);
          fetchNetwork();
        }
      }
    } catch (error) {
      console.error('Error checking connection:', error);
    }
  };

  const fetchBalance = async (accountAddress) => {
    try {
      if (window.ethereum) {
        const balance = await window.ethereum.request({
          method: 'eth_getBalance',
          params: [accountAddress, 'latest']
        });
        
        // Convert from wei to ETH/AVAX (assuming 18 decimals)
        const balanceInEth = (parseInt(balance, 16) / Math.pow(10, 18)).toFixed(4);
        setBalance(balanceInEth);
      }
    } catch (error) {
      console.error('Error fetching balance:', error);
      setBalance('0.00');
    }
  };

  const fetchNetwork = async () => {
    try {
      if (window.ethereum) {
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        const networks = {
          '0x1': 'Ethereum',
          '0xa86a': 'Avalanche',
          '0x89': 'Polygon',
          '0xa4b1': 'Arbitrum',
          '0xa': 'Optimism'
        };
        setNetwork(networks[chainId] || 'Unknown');
      }
    } catch (error) {
      console.error('Error fetching network:', error);
    }
  };

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const handleConnect = async () => {
    if (!window.ethereum) {
      alert('Please install MetaMask to connect your wallet');
      return;
    }

    setIsConnecting(true);
    
    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });
      
      if (accounts.length > 0) {
        setIsConnected(true);
        setAddress(accounts[0]);
        fetchBalance(accounts[0]);
        fetchNetwork();
      }
    } catch (error) {
      console.error('Connection failed:', error);
      if (error.code === 4001) {
        alert('Connection rejected by user');
      } else {
        alert('Failed to connect wallet. Please try again.');
      }
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setAddress('');
    setBalance('0.00');
    setIsDropdownOpen(false);
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      // Could add toast notification here
    } catch (error) {
      console.error('Failed to copy address:', error);
    }
  };

  if (!isConnected) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={handleConnect}
        iconName="Wallet"
        iconPosition="left"
        iconSize={16}
        className={className}
        disabled={isConnecting}
      >
        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
      </Button>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center space-x-3 px-3 py-2 rounded-lg glassmorphic hover:bg-white/10 transition-all duration-200"
      >
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse-subtle"></div>
          <span className="text-sm font-mono text-foreground">
            {truncateAddress(address)}
          </span>
        </div>
        <Icon 
          name={isDropdownOpen ? "ChevronUp" : "ChevronDown"} 
          size={14} 
          className="text-muted-foreground"
        />
      </button>

      {isDropdownOpen && (
        <div className="absolute top-full right-0 mt-2 w-72 glassmorphic border border-white/10 rounded-lg p-4 animate-slide-in z-1010">
          
            {/* Wallet Info */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Network</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-sm font-medium text-foreground">{network}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Balance</span>
                <span className="text-sm font-medium text-foreground">{balance} {network === 'Avalanche' ? 'AVAX' : 'ETH'}</span>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <span className="text-sm text-muted-foreground">Address</span>
              <div className="flex items-center space-x-2 p-2 rounded-md bg-muted/20">
                <span className="text-sm font-mono text-foreground flex-1">
                  {address}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={copyAddress}
                  className="h-6 w-6"
                >
                  <Icon name="Copy" size={12} />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-2 pt-2 border-t border-white/10">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const explorerUrl = network === 'Avalanche' 
                    ? `https://snowtrace.io/address/${address}`
                    : `https://etherscan.io/address/${address}`;
                  window.open(explorerUrl, '_blank');
                }}
                iconName="ExternalLink"
                iconPosition="left"
                iconSize={14}
                className="flex-1"
              >
                View on Explorer
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDisconnect}
                iconName="LogOut"
                iconSize={14}
              >
                Disconnect
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WalletConnectionIndicator;