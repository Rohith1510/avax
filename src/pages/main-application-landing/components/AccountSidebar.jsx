import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AccountSidebar = () => {
  const navigate = useNavigate();
  const [accountData, setAccountData] = useState(null);
  const [deployments, setDeployments] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAccountData = async () => {
      try {
        // Check if MetaMask is connected
        if (typeof window !== 'undefined' && window.ethereum) {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          
          if (accounts.length > 0) {
            const address = accounts[0];
            const chainId = await window.ethereum.request({ method: 'eth_chainId' });
            
            // Get balance
            const balance = await window.ethereum.request({
              method: 'eth_getBalance',
              params: [address, 'latest']
            });
            
            const balanceInEth = (parseInt(balance, 16) / Math.pow(10, 18)).toFixed(4);
            
            // Determine network
            const networks = {
              '0x1': 'Ethereum Mainnet',
              '0xa86a': 'Avalanche Mainnet',
              '0x89': 'Polygon Mainnet',
              '0xa4b1': 'Arbitrum One',
              '0xa': 'Optimism'
            };
            
            const network = networks[chainId] || 'Unknown Network';
            
            const accountInfo = {
              address: address,
              balance: `${balanceInEth} ${chainId === '0xa86a' ? 'AVAX' : 'ETH'}`,
              network: network,
              joinedDate: new Date('2024-01-15'), // This could be fetched from backend
              totalSubnets: 3,
              totalTemplates: 7,
              reputation: 4.8
            };
            
            setAccountData(accountInfo);
          } else {
            // No wallet connected
            setAccountData({
              address: '',
              balance: '0.00',
              network: 'No Wallet Connected',
              joinedDate: new Date(),
              totalSubnets: 0,
              totalTemplates: 0,
              reputation: 0
            });
          }
        } else {
          // MetaMask not installed
          setAccountData({
            address: '',
            balance: '0.00',
            network: 'MetaMask Not Installed',
            joinedDate: new Date(),
            totalSubnets: 0,
            totalTemplates: 0,
            reputation: 0
          });
        }
      } catch (error) {
        console.error('Error fetching account data:', error);
        setAccountData({
          address: '',
          balance: '0.00',
          network: 'Error Loading',
          joinedDate: new Date(),
          totalSubnets: 0,
          totalTemplates: 0,
          reputation: 0
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchAccountData();

    // Listen for account changes
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', () => {
        fetchAccountData();
      });
      
      window.ethereum.on('chainChanged', () => {
        fetchAccountData();
      });
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeAllListeners('accountsChanged');
        window.ethereum.removeAllListeners('chainChanged');
      }
    };
  }, []);

  const mockDeployments = [
    {
      id: 'subnet-001',
      name: 'DeFi Hub Alpha',
      status: 'active',
      uptime: 99.8,
      tps: 1250,
      validators: 5,
      network: 'Mainnet'
    },
    {
      id: 'subnet-002',
      name: 'Gaming Beta',
      status: 'deploying',
      progress: 85,
      validators: 8,
      network: 'Fuji Testnet'
    },
    {
      id: 'subnet-003',
      name: 'NFT Marketplace',
      status: 'paused',
      validators: 6,
      network: 'Fuji Testnet'
    }
  ];

  useEffect(() => {
    setDeployments(mockDeployments);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-success';
      case 'deploying':
        return 'text-warning';
      case 'paused':
        return 'text-muted-foreground';
      case 'failed':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return 'CheckCircle';
      case 'deploying':
        return 'Loader';
      case 'paused':
        return 'Pause';
      case 'failed':
        return 'XCircle';
      default:
        return 'Clock';
    }
  };

  const truncateAddress = (address) => {
    if (!address) return 'Not Connected';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatJoinDate = (date) => {
    return date?.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    });
  };

  if (isLoading) {
    return (
      <div className="w-80 glassmorphic border border-white/10 rounded-xl p-6 h-fit">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-white/10 rounded"></div>
          <div className="h-4 bg-white/10 rounded"></div>
          <div className="h-4 bg-white/10 rounded"></div>
        </div>
      </div>
    );
  }

  if (!accountData) {
    return null;
  }

  return (
    <div className="w-80 glassmorphic border border-white/10 rounded-xl p-6 h-fit">
      {/* Account Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Account</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
            className="h-8 w-8"
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
        </div>

        {/* Wallet Info */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Address</span>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-mono text-foreground">
                {truncateAddress(accountData?.address)}
              </span>
              {accountData?.address && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigator.clipboard?.writeText(accountData?.address)}
                  className="h-6 w-6"
                >
                  <Icon name="Copy" size={12} />
                </Button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Balance</span>
            <span className="text-sm font-medium text-foreground">{accountData?.balance}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Network</span>
            <div className="flex items-center space-x-1">
              <div className={`w-2 h-2 rounded-full ${accountData?.address ? 'bg-success' : 'bg-muted-foreground'}`}></div>
              <span className="text-sm text-foreground">{accountData?.network}</span>
            </div>
          </div>
        </div>

        {/* Expanded Account Info */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Member Since</span>
              <span className="text-sm text-foreground">{formatJoinDate(accountData?.joinedDate)}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Subnets</span>
              <span className="text-sm text-foreground">{accountData?.totalSubnets}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Templates</span>
              <span className="text-sm text-foreground">{accountData?.totalTemplates}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Reputation</span>
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={12} className="text-warning" />
                <span className="text-sm text-foreground">{accountData?.reputation}</span>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Recent Deployments */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-foreground">Recent Deployments</h4>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/deployment-dashboard')}
            iconName="ExternalLink"
            iconSize={14}
          >
            View All
          </Button>
        </div>

        <div className="space-y-3">
          {deployments?.slice(0, 3)?.map((deployment) => (
            <div
              key={deployment?.id}
              className="p-3 rounded-lg bg-muted/20 border border-white/5 hover:bg-muted/30 transition-colors cursor-pointer"
              onClick={() => navigate('/monitoring-dashboard')}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <Icon
                      name={getStatusIcon(deployment?.status)}
                      size={12}
                      className={`${getStatusColor(deployment?.status)} ${deployment?.status === 'deploying' ? 'animate-spin' : ''}`}
                    />
                    <span className="text-sm font-medium text-foreground">
                      {deployment?.name}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {deployment?.network}
                  </div>
                </div>
              </div>

              {deployment?.status === 'active' && (
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Uptime: <span className="text-success">{deployment?.uptime}%</span></span>
                  <span>TPS: <span className="text-foreground">{deployment?.tps}</span></span>
                </div>
              )}

              {deployment?.status === 'deploying' && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground">{deployment?.progress}%</span>
                  </div>
                  <div className="w-full bg-muted/30 rounded-full h-1">
                    <div
                      className="bg-warning h-1 rounded-full transition-all duration-500"
                      style={{ width: `${deployment?.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Quick Actions */}
      <div>
        <h4 className="text-md font-medium text-foreground mb-4">Quick Actions</h4>
        <div className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            onClick={() => navigate('/subnet-builder-interface')}
            iconName="Plus"
            iconPosition="left"
            iconSize={16}
          >
            Create Subnet
          </Button>
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            onClick={() => navigate('/template-library')}
            iconName="Library"
            iconPosition="left"
            iconSize={16}
          >
            Browse Templates
          </Button>
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            onClick={() => navigate('/monitoring-dashboard')}
            iconName="Activity"
            iconPosition="left"
            iconSize={16}
          >
            View Analytics
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AccountSidebar;