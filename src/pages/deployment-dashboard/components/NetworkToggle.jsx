import React from 'react';
import Icon from '../../../components/AppIcon';


const NetworkToggle = ({ selectedNetwork, onNetworkChange, className = '' }) => {
  const networks = [
    {
      id: 'testnet',
      name: 'Fuji Testnet',
      description: 'Development and testing environment',
      status: 'enabled',
      icon: 'TestTube',
      color: 'text-accent',
      bgColor: 'bg-accent/20',
      borderColor: 'border-accent/30'
    },
    {
      id: 'mainnet',
      name: 'Avalanche Mainnet',
      description: 'Production environment (coming soon)',
      status: 'disabled',
      icon: 'Globe',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted/20',
      borderColor: 'border-muted/30'
    }
  ];

  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      <div className="flex items-center space-x-2">
        <Icon name="Network" size={20} className="text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">Network:</span>
      </div>
      <div className="flex items-center space-x-2">
        {networks?.map((network) => (
          <button
            key={network?.id}
            onClick={() => network?.status === 'enabled' && onNetworkChange(network?.name)}
            disabled={network?.status === 'disabled'}
            className={`
              relative flex items-center space-x-3 px-4 py-2 rounded-lg border transition-all duration-200
              ${selectedNetwork === network?.name
                ? `${network?.bgColor} ${network?.borderColor} ${network?.color}`
                : network?.status === 'enabled' ?'bg-muted/10 border-white/10 text-muted-foreground hover:bg-muted/20' :'bg-muted/5 border-muted/20 text-muted-foreground/50 cursor-not-allowed'
              }
            `}
          >
            <Icon 
              name={network?.icon} 
              size={16} 
              className={selectedNetwork === network?.name ? network?.color : 'text-muted-foreground'}
            />
            
            <div className="text-left">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">
                  {network?.name}
                </span>
                {network?.status === 'disabled' && (
                  <span className="px-2 py-0.5 text-xs bg-muted/30 text-muted-foreground rounded">
                    Disabled
                  </span>
                )}
              </div>
              <div className="text-xs opacity-80">
                {network?.description}
              </div>
            </div>

            {selectedNetwork === network?.name && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-background"></div>
            )}
          </button>
        ))}
      </div>
      {/* Network Status Indicator */}
      <div className="flex items-center space-x-2 px-3 py-2 rounded-lg glassmorphic">
        <div className={`w-2 h-2 rounded-full ${
          selectedNetwork === 'Fuji Testnet' ? 'bg-success animate-pulse-subtle' : 'bg-muted'
        }`}></div>
        <span className="text-xs text-muted-foreground">
          {selectedNetwork === 'Fuji Testnet' ? 'Connected' : 'Disconnected'}
        </span>
      </div>
    </div>
  );
};

export default NetworkToggle;