import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDeployments, setActiveDeployments] = useState(0);
  const [isConnecting, setIsConnecting] = useState(false);

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/main-application-landing',
      icon: 'LayoutDashboard',
      tooltip: 'Overview of your subnets and recent activity'
    },
    {
      label: 'Builder',
      path: '/subnet-builder-interface',
      icon: 'Blocks',
      tooltip: 'Visual subnet configuration workspace'
    },
    {
      label: 'Deploy',
      path: '/deployment-dashboard',
      icon: 'Rocket',
      tooltip: 'Deployment management and progress tracking'
    },
    {
      label: 'Monitor',
      path: '/monitoring-dashboard',
      icon: 'Activity',
      tooltip: 'Real-time performance analytics'
    },
    {
      label: 'Templates',
      path: '/template-library',
      icon: 'Library',
      tooltip: 'Configuration library and patterns'
    }
  ];

  useEffect(() => {
    // Check if MetaMask is installed and already connected
    const checkWalletConnection = async () => {
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          if (accounts.length > 0) {
            setIsWalletConnected(true);
            setWalletAddress(accounts[0]);
          }
        } catch (error) {
          console.error('Error checking wallet connection:', error);
        }
      }
    };

    checkWalletConnection();

    // Listen for account changes
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          setIsWalletConnected(true);
          setWalletAddress(accounts[0]);
        } else {
          setIsWalletConnected(false);
          setWalletAddress('');
        }
      });
    }

    // Simulate active deployments
    setActiveDeployments(2);

    return () => {
      if (window.ethereum) {
        window.ethereum.removeAllListeners('accountsChanged');
      }
    };
  }, []);

  const handleWalletConnect = async () => {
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
        setIsWalletConnected(true);
        setWalletAddress(accounts[0]);
      }
    } catch (error) {
      console.error('Wallet connection failed:', error);
      if (error.code === 4001) {
        alert('Connection rejected by user');
      } else {
        alert('Failed to connect wallet. Please try again.');
      }
    } finally {
      setIsConnecting(false);
    }
  };

  const handleWalletDisconnect = () => {
    setIsWalletConnected(false);
    setWalletAddress('');
  };

  const truncateAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const isActiveRoute = (path) => {
    return location?.pathname === path;
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-1000 h-15 glassmorphic border-b border-white/10">
      <div className="flex items-center justify-between h-full px-6">
        {/* Logo */}
        <div className="flex items-center">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Icon name="Zap" size={20} color="white" />
            </div>
            <span className="text-lg font-semibold text-foreground">
              Subnet Studio
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <div key={item?.path} className="relative">
              <button
                onClick={() => handleNavigation(item?.path)}
                className={`
                  relative flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium
                  transition-all duration-200 ease-out hover:scale-102
                  ${isActiveRoute(item?.path)
                    ? 'bg-primary/20 text-primary border border-primary/30' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  }
                `}
                title={item?.tooltip}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
                
                {/* Deployment Status Badge */}
                {item?.path === '/deployment-dashboard' && activeDeployments > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-white">
                      {activeDeployments}
                    </span>
                  </div>
                )}
              </button>
            </div>
          ))}
        </nav>

        {/* Wallet Connection */}
        <div className="flex items-center space-x-4">
          {isWalletConnected ? (
            <div className="hidden sm:flex items-center space-x-3">
              <div className="flex items-center space-x-2 px-3 py-2 rounded-lg glassmorphic">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-sm font-mono text-foreground">
                  {truncateAddress(walletAddress)}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleWalletDisconnect}
                iconName="LogOut"
                iconSize={16}
              >
                Disconnect
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={handleWalletConnect}
              iconName="Wallet"
              iconPosition="left"
              iconSize={16}
              className="hidden sm:flex"
              disabled={isConnecting}
            >
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </Button>
          )}

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glassmorphic border-b border-white/10 animate-slide-in">
          <nav className="px-6 py-4 space-y-2">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left
                  transition-all duration-200 ease-out
                  ${isActiveRoute(item?.path)
                    ? 'bg-primary/20 text-primary border border-primary/30' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  }
                `}
              >
                <Icon name={item?.icon} size={18} />
                <div className="flex-1">
                  <div className="font-medium">{item?.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {item?.tooltip}
                  </div>
                </div>
                {item?.path === '/deployment-dashboard' && activeDeployments > 0 && (
                  <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-white">
                      {activeDeployments}
                    </span>
                  </div>
                )}
              </button>
            ))}
            
            {/* Mobile Wallet Connection */}
            <div className="pt-4 border-t border-white/10">
              {isWalletConnected ? (
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-lg glassmorphic">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-sm font-mono text-foreground">
                      {truncateAddress(walletAddress)}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleWalletDisconnect}
                    iconName="LogOut"
                    iconPosition="left"
                    iconSize={16}
                    fullWidth
                  >
                    Disconnect Wallet
                  </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleWalletConnect}
                  iconName="Wallet"
                  iconPosition="left"
                  iconSize={16}
                  fullWidth
                  disabled={isConnecting}
                >
                  {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                </Button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;