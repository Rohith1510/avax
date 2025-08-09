import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const MobileBuilderWizard = ({ onConfigurationChange, className = '' }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [configuration, setConfiguration] = useState({
    vm: {},
    validators: {},
    tokenomics: {},
    governance: {}
  });

  const steps = [
    {
      id: 'vm',
      title: 'Virtual Machine',
      description: 'Choose and configure your VM',
      icon: 'Cpu',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'validators',
      title: 'Validators',
      description: 'Set up validator requirements',
      icon: 'Shield',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'tokenomics',
      title: 'Tokenomics',
      description: 'Configure token economics',
      icon: 'Coins',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      id: 'governance',
      title: 'Governance',
      description: 'Set governance parameters',
      icon: 'Vote',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  useEffect(() => {
    if (onConfigurationChange) {
      onConfigurationChange(configuration);
    }
  }, [configuration, onConfigurationChange]);

  const updateConfiguration = (section, data) => {
    setConfiguration(prev => ({
      ...prev,
      [section]: { ...prev?.[section], ...data }
    }));
  };

  const renderVMStep = () => {
    const [selectedVM, setSelectedVM] = useState(configuration?.vm?.type || '');

    const vmOptions = [
      {
        id: 'evm',
        name: 'EVM Virtual Machine',
        description: 'Ethereum-compatible smart contracts',
        icon: 'Zap',
        color: 'from-blue-500 to-blue-600'
      },
      {
        id: 'spaces',
        name: 'SpacesVM',
        description: 'Key-value storage system',
        icon: 'Database',
        color: 'from-purple-500 to-purple-600'
      },
      {
        id: 'custom',
        name: 'Custom VM',
        description: 'Build your own virtual machine',
        icon: 'Settings',
        color: 'from-orange-500 to-orange-600'
      }
    ];

    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-2">Choose Virtual Machine</h2>
          <p className="text-sm text-muted-foreground">Select the VM type for your subnet</p>
        </div>
        <div className="space-y-3">
          {vmOptions?.map((vm) => (
            <button
              key={vm?.id}
              onClick={() => {
                setSelectedVM(vm?.id);
                updateConfiguration('vm', { type: vm?.id, name: vm?.name });
              }}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedVM === vm?.id
                  ? 'border-primary bg-primary/10' :'border-white/10 bg-surface/50 hover:border-white/20'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${vm?.color} flex items-center justify-center`}>
                  <Icon name={vm?.icon} size={24} color="white" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-medium text-foreground">{vm?.name}</h3>
                  <p className="text-sm text-muted-foreground">{vm?.description}</p>
                </div>
                {selectedVM === vm?.id && (
                  <Icon name="CheckCircle" size={20} className="text-primary" />
                )}
              </div>
            </button>
          ))}
        </div>
        {selectedVM === 'evm' && (
          <div className="space-y-4 pt-4 border-t border-white/10">
            <Input
              label="Chain ID"
              type="number"
              placeholder="12345"
              value={configuration?.vm?.chainId || ''}
              onChange={(e) => updateConfiguration('vm', { chainId: e?.target?.value })}
            />
            <Input
              label="Network Name"
              type="text"
              placeholder="My DeFi Network"
              value={configuration?.vm?.networkName || ''}
              onChange={(e) => updateConfiguration('vm', { networkName: e?.target?.value })}
            />
          </div>
        )}
      </div>
    );
  };

  const renderValidatorsStep = () => {
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-2">Validator Configuration</h2>
          <p className="text-sm text-muted-foreground">Set up your network validators</p>
        </div>
        <div className="space-y-4">
          <Input
            label="Minimum Validators"
            type="number"
            placeholder="5"
            description="Minimum number of validators required"
            value={configuration?.validators?.minValidators || ''}
            onChange={(e) => updateConfiguration('validators', { minValidators: e?.target?.value })}
          />
          
          <Input
            label="Maximum Validators"
            type="number"
            placeholder="100"
            description="Maximum number of validators allowed"
            value={configuration?.validators?.maxValidators || ''}
            onChange={(e) => updateConfiguration('validators', { maxValidators: e?.target?.value })}
          />
          
          <Input
            label="Minimum Stake (AVAX)"
            type="number"
            placeholder="2000"
            description="Minimum stake required to become a validator"
            value={configuration?.validators?.minStake || ''}
            onChange={(e) => updateConfiguration('validators', { minStake: e?.target?.value })}
          />
          
          <Input
            label="Staking Duration (Hours)"
            type="number"
            placeholder="336"
            description="Minimum staking duration"
            value={configuration?.validators?.stakingDuration || ''}
            onChange={(e) => updateConfiguration('validators', { stakingDuration: e?.target?.value })}
          />
        </div>
      </div>
    );
  };

  const renderTokenomicsStep = () => {
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-2">Token Economics</h2>
          <p className="text-sm text-muted-foreground">Configure your subnet token</p>
        </div>
        <div className="space-y-4">
          <Input
            label="Token Name"
            type="text"
            placeholder="My Subnet Token"
            value={configuration?.tokenomics?.tokenName || ''}
            onChange={(e) => updateConfiguration('tokenomics', { tokenName: e?.target?.value })}
          />
          
          <Input
            label="Token Symbol"
            type="text"
            placeholder="MST"
            description="3-5 character token symbol"
            value={configuration?.tokenomics?.tokenSymbol || ''}
            onChange={(e) => updateConfiguration('tokenomics', { tokenSymbol: e?.target?.value })}
          />
          
          <Input
            label="Initial Supply"
            type="number"
            placeholder="1000000"
            description="Initial token supply"
            value={configuration?.tokenomics?.initialSupply || ''}
            onChange={(e) => updateConfiguration('tokenomics', { initialSupply: e?.target?.value })}
          />
          
          <Input
            label="Base Gas Price (nAVAX)"
            type="number"
            placeholder="25"
            description="Base transaction fee"
            value={configuration?.tokenomics?.baseGasPrice || ''}
            onChange={(e) => updateConfiguration('tokenomics', { baseGasPrice: e?.target?.value })}
          />
        </div>
      </div>
    );
  };

  const renderGovernanceStep = () => {
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-2">Governance Setup</h2>
          <p className="text-sm text-muted-foreground">Configure governance parameters</p>
        </div>
        <div className="space-y-4">
          <Input
            label="Proposal Threshold"
            type="number"
            placeholder="1000"
            description="Minimum tokens needed to create a proposal"
            value={configuration?.governance?.proposalThreshold || ''}
            onChange={(e) => updateConfiguration('governance', { proposalThreshold: e?.target?.value })}
          />
          
          <Input
            label="Voting Period (Days)"
            type="number"
            placeholder="7"
            description="How long voting remains open"
            value={configuration?.governance?.votingPeriod || ''}
            onChange={(e) => updateConfiguration('governance', { votingPeriod: e?.target?.value })}
          />
          
          <Input
            label="Quorum (%)"
            type="number"
            placeholder="10"
            description="Minimum participation required"
            value={configuration?.governance?.quorum || ''}
            onChange={(e) => updateConfiguration('governance', { quorum: e?.target?.value })}
          />
          
          <Checkbox
            label="Enable Vote Delegation"
            checked={configuration?.governance?.enableDelegation || false}
            onChange={(e) => updateConfiguration('governance', { enableDelegation: e?.target?.checked })}
            description="Allow users to delegate their voting power"
          />
        </div>
      </div>
    );
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return renderVMStep();
      case 1:
        return renderValidatorsStep();
      case 2:
        return renderTokenomicsStep();
      case 3:
        return renderGovernanceStep();
      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return configuration?.vm?.type;
      case 1:
        return configuration?.validators?.minValidators && configuration?.validators?.minStake;
      case 2:
        return configuration?.tokenomics?.tokenName && configuration?.tokenomics?.tokenSymbol;
      case 3:
        return configuration?.governance?.proposalThreshold;
      default:
        return false;
    }
  };

  return (
    <div className={`h-full flex flex-col bg-background ${className}`}>
      {/* Progress Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-semibold text-foreground">Subnet Builder</h1>
          <span className="text-sm text-muted-foreground">
            {currentStep + 1} of {steps?.length}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-muted/30 rounded-full h-2">
          <div
            className="bg-primary rounded-full h-2 transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps?.length) * 100}%` }}
          ></div>
        </div>
        
        {/* Step Indicators */}
        <div className="flex justify-between mt-3">
          {steps?.map((step, index) => (
            <div
              key={step?.id}
              className={`flex flex-col items-center space-y-1 ${
                index <= currentStep ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                index <= currentStep ? 'bg-primary text-white' : 'bg-muted/30'
              }`}>
                {index < currentStep ? (
                  <Icon name="Check" size={14} />
                ) : (
                  index + 1
                )}
              </div>
              <span className="text-xs text-center">{step?.title}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Step Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {renderStep()}
      </div>
      {/* Navigation Footer */}
      <div className="p-4 border-t border-white/10">
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            iconName="ChevronLeft"
            iconPosition="left"
            iconSize={16}
          >
            Previous
          </Button>
          
          {currentStep < steps?.length - 1 ? (
            <Button
              variant="default"
              onClick={() => setCurrentStep(currentStep + 1)}
              disabled={!canProceed()}
              iconName="ChevronRight"
              iconPosition="right"
              iconSize={16}
            >
              Next
            </Button>
          ) : (
            <Button
              variant="default"
              onClick={() => {
                // Complete configuration
                alert('Configuration completed! Ready for deployment.');
              }}
              disabled={!canProceed()}
              iconName="Check"
              iconPosition="left"
              iconSize={16}
            >
              Complete
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileBuilderWizard;