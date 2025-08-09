import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const DeploymentStatusBadge = ({ className = '' }) => {
  const [deployments, setDeployments] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Simulate real-time deployment updates
    const mockDeployments = [
      {
        id: 'subnet-001',
        name: 'DeFi Subnet Alpha',
        status: 'deploying',
        progress: 65,
        network: 'Fuji Testnet',
        startTime: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
        estimatedCompletion: new Date(Date.now() + 3 * 60 * 1000) // 3 minutes from now
      },
      {
        id: 'subnet-002',
        name: 'Gaming Subnet Beta',
        status: 'validating',
        progress: 90,
        network: 'Mainnet',
        startTime: new Date(Date.now() - 12 * 60 * 1000), // 12 minutes ago
        estimatedCompletion: new Date(Date.now() + 1 * 60 * 1000) // 1 minute from now
      }
    ];

    setDeployments(mockDeployments);

    // Simulate progress updates
    const interval = setInterval(() => {
      setDeployments(prev => prev?.map(deployment => {
        if (deployment?.status === 'deploying' && deployment?.progress < 100) {
          const newProgress = Math.min(deployment?.progress + Math.random() * 5, 100);
          return {
            ...deployment,
            progress: newProgress,
            status: newProgress >= 100 ? 'completed' : deployment?.status
          };
        }
        return deployment;
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'deploying':
        return 'bg-warning';
      case 'validating':
        return 'bg-accent';
      case 'completed':
        return 'bg-success';
      case 'failed':
        return 'bg-error';
      default:
        return 'bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'deploying':
        return 'Loader';
      case 'validating':
        return 'Shield';
      case 'completed':
        return 'CheckCircle';
      case 'failed':
        return 'XCircle';
      default:
        return 'Clock';
    }
  };

  const formatTimeRemaining = (estimatedCompletion) => {
    const now = new Date();
    const diff = estimatedCompletion - now;
    const minutes = Math.max(0, Math.floor(diff / (1000 * 60)));
    return minutes > 0 ? `${minutes}m remaining` : 'Completing...';
  };

  const activeDeployments = deployments?.filter(d => 
    d?.status === 'deploying' || d?.status === 'validating'
  );

  if (activeDeployments?.length === 0) {
    return null;
  }

  return (
    <div className={`relative ${className}`}>
      {/* Badge */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="relative flex items-center justify-center w-6 h-6 rounded-full bg-accent text-white text-xs font-medium hover:scale-110 transition-transform duration-200"
        title={`${activeDeployments?.length} active deployment${activeDeployments?.length > 1 ? 's' : ''}`}
      >
        {activeDeployments?.length}
        <div className="absolute inset-0 rounded-full bg-accent/30 animate-ping"></div>
      </button>
      {/* Expanded Status Panel */}
      {isExpanded && (
        <div className="absolute top-full right-0 mt-2 w-80 glassmorphic border border-white/10 rounded-lg p-4 animate-slide-in z-1020">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-foreground">
                Active Deployments
              </h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon name="X" size={16} />
              </button>
            </div>

            <div className="space-y-3">
              {activeDeployments?.map((deployment) => (
                <div
                  key={deployment?.id}
                  className="p-3 rounded-lg bg-muted/20 border border-white/5"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <Icon
                          name={getStatusIcon(deployment?.status)}
                          size={14}
                          className={`${deployment?.status === 'deploying' ? 'animate-spin' : ''}`}
                        />
                        <span className="text-sm font-medium text-foreground">
                          {deployment?.name}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {deployment?.network}
                      </div>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(deployment?.status)}`}></div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground capitalize">
                        {deployment?.status}
                      </span>
                      <span className="text-foreground">
                        {Math.round(deployment?.progress)}%
                      </span>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-500 ${getStatusColor(deployment?.status)}`}
                        style={{ width: `${deployment?.progress}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatTimeRemaining(deployment?.estimatedCompletion)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-white/10">
              <button
                onClick={() => {
                  setIsExpanded(false);
                  // Navigate to deployment dashboard
                  window.location.href = '/deployment-dashboard';
                }}
                className="w-full text-sm text-accent hover:text-accent/80 transition-colors"
              >
                View All Deployments →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeploymentStatusBadge;