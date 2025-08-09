import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const WalletContext = createContext();

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

export const WalletProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState(null);
  const [chainId, setChainId] = useState(null);
  const navigate = useNavigate();

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window !== 'undefined' && window.ethereum && window.ethereum.isMetaMask;
  };

  // Get current account and chain ID
  const getCurrentAccount = async () => {
    if (!isMetaMaskInstalled()) return;

    try {
      const accounts = await window.ethereum.request({ method: 'eth_accounts' });
      if (accounts.length > 0) {
        setAccount(accounts[0]);
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        setChainId(chainId);
      }
    } catch (err) {
      console.error('Error getting current account:', err);
    }
  };

  // Connect wallet
  const connectWallet = async () => {
    if (!isMetaMaskInstalled()) {
      setError('MetaMask is not installed. Please install MetaMask to continue.');
      return false;
    }

    setIsConnecting(true);
    setError(null);

    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });

      if (accounts.length > 0) {
        setAccount(accounts[0]);
        
        // Get chain ID
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        setChainId(chainId);

        // Navigate to main app after successful connection
        navigate('/app');
        return true;
      } else {
        setError('No accounts found');
        return false;
      }
    } catch (err) {
      if (err.code === 4001) {
        setError('User rejected the connection request');
      } else {
        setError('Failed to connect wallet: ' + err.message);
      }
      return false;
    } finally {
      setIsConnecting(false);
    }
  };

  // Disconnect wallet
  const disconnectWallet = () => {
    setAccount(null);
    setChainId(null);
    setError(null);
    navigate('/');
  };

  // Switch network (for Avalanche)
  const switchNetwork = async (targetChainId) => {
    if (!isMetaMaskInstalled() || !account) return false;

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: targetChainId }],
      });
      return true;
    } catch (switchError) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: targetChainId,
                chainName: targetChainId === '0xa869' ? 'Avalanche Fuji Testnet' : 'Avalanche C-Chain',
                nativeCurrency: {
                  name: 'AVAX',
                  symbol: 'AVAX',
                  decimals: 18,
                },
                rpcUrls: [
                  targetChainId === '0xa869' 
                    ? 'https://api.avax-test.network/ext/bc/C/rpc'
                    : 'https://api.avax.network/ext/bc/C/rpc'
                ],
                blockExplorerUrls: [
                  targetChainId === '0xa869'
                    ? 'https://testnet.snowtrace.io'
                    : 'https://snowtrace.io'
                ],
              },
            ],
          });
          return true;
        } catch (addError) {
          setError('Failed to add network: ' + addError.message);
          return false;
        }
      } else {
        setError('Failed to switch network: ' + switchError.message);
        return false;
      }
    }
  };

  // Listen for account changes
  useEffect(() => {
    if (!isMetaMaskInstalled()) return;

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        // MetaMask is locked or the user has no accounts
        setAccount(null);
        setChainId(null);
        navigate('/');
      } else if (accounts[0] !== account) {
        // Account changed
        setAccount(accounts[0]);
        getCurrentAccount();
      }
    };

    const handleChainChanged = (chainId) => {
      setChainId(chainId);
      // Reload the page when chain changes
      window.location.reload();
    };

    // Set up event listeners
    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    // Get initial account
    getCurrentAccount();

    // Cleanup
    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, [account, navigate]);

  const value = {
    account,
    isConnecting,
    error,
    chainId,
    isMetaMaskInstalled,
    connectWallet,
    disconnectWallet,
    switchNetwork,
    getCurrentAccount
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};
