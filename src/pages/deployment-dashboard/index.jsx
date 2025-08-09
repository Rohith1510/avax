import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import DeploymentCard from './components/DeploymentCard';
import DeploymentProgressPanel from './components/DeploymentProgressPanel';
import DeploymentStatsSidebar from './components/DeploymentStatsSidebar';
import NetworkToggle from './components/NetworkToggle';
import DeploymentValidationPanel from './components/DeploymentValidationPanel';

const DeploymentDashboard = () => {
  const navigate = useNavigate();
  const [selectedNetwork, setSelectedNetwork] = useState('Fuji Testnet');
  const [selectedDeployment, setSelectedDeployment] = useState(null);
  const [showValidation, setShowValidation] = useState(false);
  const [deployments, setDeployments] = useState([]);
  const [activeTab, setActiveTab] = useState('active');

  useEffect(() => {
    // Mock deployment data
    const mockDeployments = [
      {
        id: 'subnet-001',
        name: 'DeFi Trading Subnet',
        description: 'High-performance subnet optimized for DeFi trading with custom AMM implementation',
        network: 'Fuji Testnet',
        status: 'deploying',
        progress: 65,
        currentStage: 'Deploying validator nodes (3/5)',
        estimatedTime: 12,
        startTime: '2025-01-09 09:15:32',
        validators: 5,
        vmType: 'EVM',
        estimatedCost: '$45.50',
        actualDeploymentTime: null,
        rpcEndpoint: null,
        chainId: null
      },
      {
        id: 'subnet-002',
        name: 'Gaming Subnet Alpha',
        description: 'Low-latency gaming subnet with custom consensus for real-time gameplay',
        network: 'Fuji Testnet',
        status: 'validating',
        progress: 90,
        currentStage: 'Final validation checks',
        estimatedTime: 3,
        startTime: '2025-01-09 08:45:12',
        validators: 8,
        vmType: 'CustomVM',
        estimatedCost: '$78.20',
        actualDeploymentTime: null,
        rpcEndpoint: null,
        chainId: null
      },
      {
        id: 'subnet-003',
        name: 'NFT Marketplace Subnet',
        description: 'Specialized subnet for NFT trading with integrated marketplace functionality',
        network: 'Fuji Testnet',
        status: 'completed',
        progress: 100,
        currentStage: 'Deployment complete',
        estimatedTime: 0,
        startTime: '2025-01-09 07:30:45',
        completedTime: '2025-01-09 08:05:23',
        validators: 6,
        vmType: 'EVM',
        estimatedCost: '$52.80',
        actualDeploymentTime: 35,
        rpcEndpoint: 'https://api.avax-test.network/ext/bc/2Z4dgzydwgJNVZJJZJZJZJZJZJZJZJZJZJZJZJZJZJZ/rpc',
        chainId: '43113'
      },
      {
        id: 'subnet-004',
        name: 'Enterprise Private Network',
        description: 'Permissioned subnet for enterprise blockchain applications with KYC integration',
        network: 'Fuji Testnet',
        status: 'failed',
        progress: 45,
        currentStage: 'Validator deployment failed',
        estimatedTime: 0,
        startTime: '2025-01-09 06:15:20',
        validators: 12,
        vmType: 'EVM',
        estimatedCost: '$125.40',
        actualDeploymentTime: null,
        rpcEndpoint: null,
        chainId: null
      },
      {
        id: 'subnet-005',
        name: 'Supply Chain Tracker',
        description: 'Blockchain solution for supply chain transparency and traceability',
        network: 'Fuji Testnet',
        status: 'pending',
        progress: 0,
        currentStage: 'Waiting in deployment queue',
        estimatedTime: 25,
        startTime: null,
        validators: 4,
        vmType: 'EVM',
        estimatedCost: '$38.90',
        actualDeploymentTime: null,
        rpcEndpoint: null,
        chainId: null
      }
    ];

    setDeployments(mockDeployments);
  }, []);

  const handleNetworkChange = (network) => {
    setSelectedNetwork(network);
    setSelectedDeployment(null);
  };

  const handleDeploymentSelect = (deployment) => {
    setSelectedDeployment(deployment);
    setShowValidation(false);
  };

  const handleDeploymentCancel = (deploymentId) => {
    setDeployments(prev => prev?.map(d => 
      d?.id === deploymentId 
        ? { ...d, status: 'cancelled', currentStage: 'Deployment cancelled' }
        : d
    ));
  };

  const handleValidationComplete = (results) => {
    console.log('Validation completed:', results);
  };

  const getFilteredDeployments = () => {
    const networkDeployments = deployments?.filter(d => d?.network === selectedNetwork);
    
    switch (activeTab) {
      case 'active':
        return networkDeployments?.filter(d => 
          d?.status === 'deploying' || d?.status === 'validating' || d?.status === 'pending'
        );
      case 'completed':
        return networkDeployments?.filter(d => d?.status === 'completed');
      case 'failed':
        return networkDeployments?.filter(d => d?.status === 'failed' || d?.status === 'cancelled');
      case 'all':
      default:
        return networkDeployments;
    }
  };

  const filteredDeployments = getFilteredDeployments();

  const tabCounts = {
    active: deployments?.filter(d => 
      d?.network === selectedNetwork && 
      (d?.status === 'deploying' || d?.status === 'validating' || d?.status === 'pending')
    )?.length,
    completed: deployments?.filter(d => 
      d?.network === selectedNetwork && d?.status === 'completed'
    )?.length,
    failed: deployments?.filter(d => 
      d?.network === selectedNetwork && 
      (d?.status === 'failed' || d?.status === 'cancelled')
    )?.length,
    all: deployments?.filter(d => d?.network === selectedNetwork)?.length
  };

  const tabs = [
    { id: 'active', label: 'Active', count: tabCounts?.active, icon: 'Activity' },
    { id: 'completed', label: 'Completed', count: tabCounts?.completed, icon: 'CheckCircle' },
    { id: 'failed', label: 'Failed', count: tabCounts?.failed, icon: 'XCircle' },
    { id: 'all', label: 'All', count: tabCounts?.all, icon: 'List' }
  ];

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div className="mb-4 lg:mb-0">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Deployment Dashboard
            </h1>
            <p className="text-muted-foreground">
              Manage and monitor your subnet deployments across different networks
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              iconName="Plus"
              iconPosition="left"
              iconSize={16}
              onClick={() => navigate('/subnet-builder-interface')}
            >
              New Deployment
            </Button>
            <Button
              variant="outline"
              iconName="Eye"
              iconPosition="left"
              iconSize={16}
              onClick={() => setShowValidation(!showValidation)}
            >
              {showValidation ? 'Hide' : 'Show'} Validation
            </Button>
          </div>
        </div>

        {/* Network Toggle */}
        <div className="mb-8">
          <NetworkToggle
            selectedNetwork={selectedNetwork}
            onNetworkChange={handleNetworkChange}
          />
        </div>

        <div className="flex flex-col xl:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Validation Panel */}
            {showValidation && selectedDeployment && (
              <div className="glassmorphic border border-white/10 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Configuration Validation
                </h2>
                <DeploymentValidationPanel
                  deployment={selectedDeployment}
                  onValidationComplete={handleValidationComplete}
                />
              </div>
            )}

            {/* Deployment Tabs */}
            <div className="glassmorphic border border-white/10 rounded-lg">
              {/* Tab Navigation */}
              <div className="border-b border-white/10">
                <div className="flex flex-wrap gap-1 p-4">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`
                        flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium
                        transition-all duration-200
                        ${activeTab === tab?.id
                          ? 'bg-primary/20 text-primary border border-primary/30' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
                        }
                      `}
                    >
                      <Icon name={tab?.icon} size={16} />
                      <span>{tab?.label}</span>
                      {tab?.count > 0 && (
                        <span className={`
                          px-2 py-0.5 rounded-full text-xs
                          ${activeTab === tab?.id
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                          }
                        `}>
                          {tab?.count}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Deployment List */}
              <div className="p-6">
                {filteredDeployments?.length > 0 ? (
                  <div className="space-y-4">
                    {filteredDeployments?.map((deployment) => (
                      <DeploymentCard
                        key={deployment?.id}
                        deployment={deployment}
                        onSelect={handleDeploymentSelect}
                        onCancel={handleDeploymentCancel}
                        isSelected={selectedDeployment?.id === deployment?.id}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Icon name="Layers" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      No {activeTab} deployments
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {activeTab === 'active' ?'Start a new deployment to see it here'
                        : `No ${activeTab} deployments found for ${selectedNetwork}`
                      }
                    </p>
                    {activeTab === 'active' && (
                      <Button
                        variant="outline"
                        iconName="Plus"
                        iconPosition="left"
                        iconSize={16}
                        onClick={() => navigate('/subnet-builder-interface')}
                      >
                        Create New Deployment
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Deployment Progress Panel */}
            {selectedDeployment && (
              <DeploymentProgressPanel
                deployment={selectedDeployment}
                onClose={() => setSelectedDeployment(null)}
              />
            )}
          </div>

          {/* Sidebar */}
          <div className="xl:block">
            <DeploymentStatsSidebar
              selectedNetwork={selectedNetwork}
              deployments={deployments}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeploymentDashboard;