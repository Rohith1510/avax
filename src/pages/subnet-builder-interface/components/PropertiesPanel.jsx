import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const PropertiesPanel = ({ selectedNode, onNodeUpdate, className = '' }) => {
  const [formData, setFormData] = useState({});
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    if (selectedNode) {
      setFormData(selectedNode?.data || {});
    } else {
      setFormData({});
    }
  }, [selectedNode]);

  const handleInputChange = (field, value) => {
    const updatedData = { ...formData, [field]: value };
    setFormData(updatedData);
    
    if (onNodeUpdate && selectedNode) {
      onNodeUpdate(selectedNode?.id, updatedData);
    }
  };

  const renderVMProperties = () => {
    const vmType = selectedNode?.data?.id;
    
    switch (vmType) {
      case 'evm-vm':
        return (
          <div className="space-y-4">
            <Input
              label="Chain ID"
              type="number"
              value={formData?.chainId || ''}
              onChange={(e) => handleInputChange('chainId', e?.target?.value)}
              placeholder="e.g., 12345"
              description="Unique identifier for your blockchain"
            />
            <Input
              label="Network Name"
              type="text"
              value={formData?.networkName || ''}
              onChange={(e) => handleInputChange('networkName', e?.target?.value)}
              placeholder="e.g., My DeFi Network"
            />
            <Input
              label="Block Gas Limit"
              type="number"
              value={formData?.blockGasLimit || ''}
              onChange={(e) => handleInputChange('blockGasLimit', e?.target?.value)}
              placeholder="8000000"
              description="Maximum gas per block"
            />
            <Checkbox
              label="Enable Precompiles"
              checked={formData?.enablePrecompiles || false}
              onChange={(e) => handleInputChange('enablePrecompiles', e?.target?.checked)}
              description="Include Ethereum precompiled contracts"
            />
          </div>
        );
      
      case 'spaces-vm':
        return (
          <div className="space-y-4">
            <Input
              label="Max Key Size"
              type="number"
              value={formData?.maxKeySize || ''}
              onChange={(e) => handleInputChange('maxKeySize', e?.target?.value)}
              placeholder="64"
              description="Maximum size for keys in bytes"
            />
            <Input
              label="Max Value Size"
              type="number"
              value={formData?.maxValueSize || ''}
              onChange={(e) => handleInputChange('maxValueSize', e?.target?.value)}
              placeholder="1024"
              description="Maximum size for values in bytes"
            />
            <Checkbox
              label="Enable Encryption"
              checked={formData?.enableEncryption || false}
              onChange={(e) => handleInputChange('enableEncryption', e?.target?.checked)}
              description="Encrypt stored data"
            />
          </div>
        );
      
      case 'custom-vm':
        return (
          <div className="space-y-4">
            <Input
              label="VM Name"
              type="text"
              value={formData?.vmName || ''}
              onChange={(e) => handleInputChange('vmName', e?.target?.value)}
              placeholder="e.g., GameVM"
            />
            <Input
              label="Genesis File"
              type="file"
              onChange={(e) => handleInputChange('genesisFile', e?.target?.files?.[0])}
              description="Upload custom genesis configuration"
            />
            <Input
              label="Binary Path"
              type="text"
              value={formData?.binaryPath || ''}
              onChange={(e) => handleInputChange('binaryPath', e?.target?.value)}
              placeholder="/path/to/vm/binary"
              description="Path to VM executable"
            />
          </div>
        );
      
      default:
        return null;
    }
  };

  const renderValidatorProperties = () => {
    const validatorType = selectedNode?.data?.id;
    
    switch (validatorType) {
      case 'validator-set':
        return (
          <div className="space-y-4">
            <Input
              label="Minimum Validators"
              type="number"
              value={formData?.minValidators || ''}
              onChange={(e) => handleInputChange('minValidators', e?.target?.value)}
              placeholder="5"
              description="Minimum number of validators required"
            />
            <Input
              label="Maximum Validators"
              type="number"
              value={formData?.maxValidators || ''}
              onChange={(e) => handleInputChange('maxValidators', e?.target?.value)}
              placeholder="100"
              description="Maximum number of validators allowed"
            />
            <Input
              label="Minimum Stake"
              type="number"
              value={formData?.minStake || ''}
              onChange={(e) => handleInputChange('minStake', e?.target?.value)}
              placeholder="2000"
              description="Minimum stake required (AVAX)"
            />
            <Input
              label="Staking Duration"
              type="number"
              value={formData?.stakingDuration || ''}
              onChange={(e) => handleInputChange('stakingDuration', e?.target?.value)}
              placeholder="336"
              description="Minimum staking duration (hours)"
            />
          </div>
        );
      
      case 'validator-rewards':
        return (
          <div className="space-y-4">
            <Input
              label="Reward Rate"
              type="number"
              value={formData?.rewardRate || ''}
              onChange={(e) => handleInputChange('rewardRate', e?.target?.value)}
              placeholder="10"
              description="Annual reward rate (%)"
            />
            <Input
              label="Delegation Fee"
              type="number"
              value={formData?.delegationFee || ''}
              onChange={(e) => handleInputChange('delegationFee', e?.target?.value)}
              placeholder="2"
              description="Delegation fee (%)"
            />
            <Checkbox
              label="Enable Compound Rewards"
              checked={formData?.compoundRewards || false}
              onChange={(e) => handleInputChange('compoundRewards', e?.target?.checked)}
              description="Automatically compound staking rewards"
            />
          </div>
        );
      
      default:
        return null;
    }
  };

  const renderTokenomicsProperties = () => {
    const tokenType = selectedNode?.data?.id;
    
    switch (tokenType) {
      case 'token-supply':
        return (
          <div className="space-y-4">
            <Input
              label="Initial Supply"
              type="number"
              value={formData?.initialSupply || ''}
              onChange={(e) => handleInputChange('initialSupply', e?.target?.value)}
              placeholder="1000000"
              description="Initial token supply"
            />
            <Input
              label="Max Supply"
              type="number"
              value={formData?.maxSupply || ''}
              onChange={(e) => handleInputChange('maxSupply', e?.target?.value)}
              placeholder="10000000"
              description="Maximum token supply (0 for unlimited)"
            />
            <Input
              label="Token Symbol"
              type="text"
              value={formData?.tokenSymbol || ''}
              onChange={(e) => handleInputChange('tokenSymbol', e?.target?.value)}
              placeholder="e.g., MYTOKEN"
              description="Token symbol (3-5 characters)"
            />
            <Input
              label="Token Name"
              type="text"
              value={formData?.tokenName || ''}
              onChange={(e) => handleInputChange('tokenName', e?.target?.value)}
              placeholder="e.g., My Subnet Token"
            />
          </div>
        );
      
      case 'gas-config':
        return (
          <div className="space-y-4">
            <Input
              label="Base Gas Price"
              type="number"
              value={formData?.baseGasPrice || ''}
              onChange={(e) => handleInputChange('baseGasPrice', e?.target?.value)}
              placeholder="25"
              description="Base gas price (nAVAX)"
            />
            <Input
              label="Gas Price Multiplier"
              type="number"
              value={formData?.gasPriceMultiplier || ''}
              onChange={(e) => handleInputChange('gasPriceMultiplier', e?.target?.value)}
              placeholder="1.25"
              description="Dynamic gas price adjustment"
            />
            <Input
              label="Target Gas Usage"
              type="number"
              value={formData?.targetGasUsage || ''}
              onChange={(e) => handleInputChange('targetGasUsage', e?.target?.value)}
              placeholder="50"
              description="Target block gas usage (%)"
            />
          </div>
        );
      
      default:
        return null;
    }
  };

  const renderGovernanceProperties = () => {
    const govType = selectedNode?.data?.id;
    
    switch (govType) {
      case 'governance-params':
        return (
          <div className="space-y-4">
            <Input
              label="Proposal Threshold"
              type="number"
              value={formData?.proposalThreshold || ''}
              onChange={(e) => handleInputChange('proposalThreshold', e?.target?.value)}
              placeholder="1000"
              description="Minimum tokens to create proposal"
            />
            <Input
              label="Voting Period"
              type="number"
              value={formData?.votingPeriod || ''}
              onChange={(e) => handleInputChange('votingPeriod', e?.target?.value)}
              placeholder="7"
              description="Voting period (days)"
            />
            <Input
              label="Quorum"
              type="number"
              value={formData?.quorum || ''}
              onChange={(e) => handleInputChange('quorum', e?.target?.value)}
              placeholder="10"
              description="Minimum participation (%)"
            />
          </div>
        );
      
      case 'voting-mechanism':
        return (
          <div className="space-y-4">
            <Input
              label="Voting Delay"
              type="number"
              value={formData?.votingDelay || ''}
              onChange={(e) => handleInputChange('votingDelay', e?.target?.value)}
              placeholder="1"
              description="Delay before voting starts (days)"
            />
            <Checkbox
              label="Enable Delegation"
              checked={formData?.enableDelegation || false}
              onChange={(e) => handleInputChange('enableDelegation', e?.target?.checked)}
              description="Allow vote delegation"
            />
            <Checkbox
              label="Quadratic Voting"
              checked={formData?.quadraticVoting || false}
              onChange={(e) => handleInputChange('quadraticVoting', e?.target?.checked)}
              description="Use quadratic voting mechanism"
            />
          </div>
        );
      
      default:
        return null;
    }
  };

  const renderProperties = () => {
    if (!selectedNode) return null;

    const nodeType = selectedNode?.data?.id;
    
    if (nodeType?.includes('vm')) {
      return renderVMProperties();
    } else if (nodeType?.includes('validator')) {
      return renderValidatorProperties();
    } else if (nodeType?.includes('token') || nodeType?.includes('gas')) {
      return renderTokenomicsProperties();
    } else if (nodeType?.includes('governance') || nodeType?.includes('voting')) {
      return renderGovernanceProperties();
    }
    
    return null;
  };

  return (
    <div className={`h-full flex flex-col bg-surface/50 border-l border-white/10 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <h2 className="text-lg font-semibold text-foreground">Properties</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="md:hidden"
        >
          <Icon name={isCollapsed ? "ChevronLeft" : "ChevronRight"} size={16} />
        </Button>
      </div>
      {/* Content */}
      <div className={`flex-1 overflow-y-auto ${isCollapsed ? 'hidden md:block' : ''}`}>
        {selectedNode ? (
          <div className="p-4">
            {/* Node Info */}
            <div className="mb-6">
              <div className="flex items-center space-x-3 mb-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${selectedNode?.data?.color || 'from-gray-500 to-gray-600'} flex items-center justify-center`}>
                  <Icon name={selectedNode?.data?.icon || 'Settings'} size={20} color="white" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{selectedNode?.data?.label}</h3>
                  <p className="text-sm text-muted-foreground">{selectedNode?.data?.description}</p>
                </div>
              </div>
            </div>

            {/* Properties Form */}
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium text-foreground mb-3">Configuration</h4>
                {renderProperties()}
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    // Reset to defaults
                    setFormData({});
                    if (onNodeUpdate && selectedNode) {
                      onNodeUpdate(selectedNode?.id, {});
                    }
                  }}
                  iconName="RotateCcw"
                  iconPosition="left"
                  iconSize={14}
                  fullWidth
                >
                  Reset to Defaults
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    // Copy configuration
                    navigator.clipboard?.writeText(JSON.stringify(formData, null, 2));
                  }}
                  iconName="Copy"
                  iconPosition="left"
                  iconSize={14}
                  fullWidth
                >
                  Copy Configuration
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="text-center">
              <Icon name="MousePointer" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No Component Selected</h3>
              <p className="text-sm text-muted-foreground max-w-48 mx-auto">
                Select a component on the canvas to view and edit its properties
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertiesPanel;