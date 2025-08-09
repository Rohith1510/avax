import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const SubnetSelector = ({ onSubnetChange, className = '' }) => {
  const [selectedSubnet, setSelectedSubnet] = useState('');
  const [subnets, setSubnets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock subnet data
    const mockSubnets = [
      {
        value: 'subnet-001',
        label: 'DeFi Subnet Alpha',
        description: 'Primary DeFi operations subnet',
        status: 'healthy',
        network: 'Mainnet',
        validators: 12,
        blockHeight: 2547891
      },
      {
        value: 'subnet-002',
        label: 'Gaming Subnet Beta',
        description: 'High-performance gaming subnet',
        status: 'warning',
        network: 'Testnet',
        validators: 8,
        blockHeight: 1892456
      },
      {
        value: 'subnet-003',
        label: 'NFT Marketplace',
        description: 'NFT trading and minting subnet',
        status: 'healthy',
        network: 'Mainnet',
        validators: 15,
        blockHeight: 3124567
      },
      {
        value: 'subnet-004',
        label: 'Enterprise Private',
        description: 'Private enterprise blockchain',
        status: 'critical',
        network: 'Private',
        validators: 5,
        blockHeight: 987234
      }
    ];

    setTimeout(() => {
      setSubnets(mockSubnets);
      setSelectedSubnet(mockSubnets?.[0]?.value);
      setLoading(false);
      if (onSubnetChange) {
        onSubnetChange(mockSubnets?.[0]);
      }
    }, 1000);
  }, [onSubnetChange]);

  const handleSubnetChange = (value) => {
    setSelectedSubnet(value);
    const subnet = subnets?.find(s => s?.value === value);
    if (onSubnetChange && subnet) {
      onSubnetChange(subnet);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy':
        return 'bg-success';
      case 'warning':
        return 'bg-warning';
      case 'critical':
        return 'bg-error';
      default:
        return 'bg-muted';
    }
  };

  const formatOptions = () => {
    return subnets?.map(subnet => ({
      value: subnet?.value,
      label: (
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-3">
            <div className={`w-2 h-2 rounded-full ${getStatusColor(subnet?.status)}`}></div>
            <div>
              <div className="font-medium">{subnet?.label}</div>
              <div className="text-xs text-muted-foreground">{subnet?.description}</div>
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            {subnet?.network}
          </div>
        </div>
      ),
      description: `${subnet?.validators} validators • Block ${subnet?.blockHeight?.toLocaleString()}`
    }));
  };

  if (loading) {
    return (
      <div className={`p-4 rounded-lg glassmorphic border border-white/10 ${className}`}>
        <div className="flex items-center space-x-3">
          <Icon name="Loader" size={16} className="animate-spin text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Loading subnets...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center space-x-2">
        <Icon name="Network" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Active Subnets</h3>
      </div>
      <Select
        label="Select Subnet to Monitor"
        description="Choose which subnet to display metrics for"
        options={formatOptions()}
        value={selectedSubnet}
        onChange={handleSubnetChange}
        searchable
        className="w-full"
      />
      {selectedSubnet && (
        <div className="p-4 rounded-lg bg-muted/20 border border-white/5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Network Status</span>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(subnets?.find(s => s?.value === selectedSubnet)?.status)}`}></div>
                <span className="text-sm font-medium text-foreground capitalize">
                  {subnets?.find(s => s?.value === selectedSubnet)?.status}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Network:</span>
                <span className="ml-2 text-foreground font-medium">
                  {subnets?.find(s => s?.value === selectedSubnet)?.network}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Validators:</span>
                <span className="ml-2 text-foreground font-medium">
                  {subnets?.find(s => s?.value === selectedSubnet)?.validators}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubnetSelector;