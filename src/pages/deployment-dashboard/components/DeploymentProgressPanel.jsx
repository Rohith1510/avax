import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeploymentProgressPanel = ({ deployment, onClose }) => {
  const [logs, setLogs] = useState([]);
  const [isLogsExpanded, setIsLogsExpanded] = useState(false);

  const deploymentStages = [
    {
      id: 'validation',
      name: 'Configuration Validation',
      description: 'Validating subnet configuration parameters',
      status: 'completed'
    },
    {
      id: 'network-setup',
      name: 'Network Setup',
      description: 'Initializing network infrastructure',
      status: 'completed'
    },
    {
      id: 'validator-deployment',
      name: 'Validator Deployment',
      description: 'Deploying validator nodes',
      status: 'in-progress'
    },
    {
      id: 'vm-installation',
      name: 'VM Installation',
      description: 'Installing and configuring virtual machine',
      status: 'pending'
    },
    {
      id: 'genesis-creation',
      name: 'Genesis Block Creation',
      description: 'Creating genesis block and initial state',
      status: 'pending'
    },
    {
      id: 'network-activation',
      name: 'Network Activation',
      description: 'Activating subnet and starting consensus',
      status: 'pending'
    }
  ];

  useEffect(() => {
    // Simulate real-time logs
    const mockLogs = [
      {
        timestamp: '2025-01-09 09:15:32',
        level: 'info',
        message: 'Starting subnet deployment process...'
      },
      {
        timestamp: '2025-01-09 09:15:45',
        level: 'info',
        message: 'Configuration validation completed successfully'
      },
      {
        timestamp: '2025-01-09 09:16:12',
        level: 'info',
        message: 'Network infrastructure initialized'
      },
      {
        timestamp: '2025-01-09 09:16:45',
        level: 'info',
        message: 'Deploying validator node 1/5...'
      },
      {
        timestamp: '2025-01-09 09:17:23',
        level: 'success',
        message: 'Validator node 1 deployed successfully'
      },
      {
        timestamp: '2025-01-09 09:17:56',
        level: 'info',
        message: 'Deploying validator node 2/5...'
      },
      {
        timestamp: '2025-01-09 09:18:34',
        level: 'warning',
        message: 'Validator node 2 deployment taking longer than expected'
      },
      {
        timestamp: '2025-01-09 09:19:12',
        level: 'success',
        message: 'Validator node 2 deployed successfully'
      }
    ];

    setLogs(mockLogs);

    // Simulate new logs coming in
    const interval = setInterval(() => {
      const newLog = {
        timestamp: new Date()?.toLocaleString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        }),
        level: Math.random() > 0.7 ? 'warning' : 'info',
        message: `Processing deployment step ${Math.floor(Math.random() * 100)}...`
      };

      setLogs(prev => [...prev, newLog]?.slice(-20)); // Keep last 20 logs
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStageStatus = (status) => {
    switch (status) {
      case 'completed':
        return {
          icon: 'CheckCircle',
          color: 'text-success',
          bgColor: 'bg-success/20'
        };
      case 'in-progress':
        return {
          icon: 'Loader',
          color: 'text-warning',
          bgColor: 'bg-warning/20'
        };
      case 'pending':
        return {
          icon: 'Clock',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/20'
        };
      case 'failed':
        return {
          icon: 'XCircle',
          color: 'text-error',
          bgColor: 'bg-error/20'
        };
      default:
        return {
          icon: 'Circle',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/20'
        };
    }
  };

  const getLogLevelColor = (level) => {
    switch (level) {
      case 'success':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'error':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="mt-6 p-6 rounded-lg glassmorphic border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Deployment Progress: {deployment?.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time deployment status and logs
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
        >
          <Icon name="X" size={20} />
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Deployment Stages */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground mb-4">
            Deployment Stages
          </h4>
          <div className="space-y-3">
            {deploymentStages?.map((stage, index) => {
              const statusConfig = getStageStatus(stage?.status);
              return (
                <div
                  key={stage?.id}
                  className={`flex items-start space-x-3 p-3 rounded-lg ${statusConfig?.bgColor}`}
                >
                  <div className="flex-shrink-0 mt-1">
                    <Icon
                      name={statusConfig?.icon}
                      size={16}
                      className={`${statusConfig?.color} ${
                        stage?.status === 'in-progress' ? 'animate-spin' : ''
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-medium text-foreground">
                        {stage?.name}
                      </h5>
                      <span className={`text-xs capitalize ${statusConfig?.color}`}>
                        {stage?.status?.replace('-', ' ')}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stage?.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Deployment Logs */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-md font-medium text-foreground">
              Deployment Logs
            </h4>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsLogsExpanded(!isLogsExpanded)}
              iconName={isLogsExpanded ? "ChevronUp" : "ChevronDown"}
              iconPosition="right"
              iconSize={14}
            >
              {isLogsExpanded ? 'Collapse' : 'Expand'}
            </Button>
          </div>
          
          <div 
            className={`bg-muted/20 rounded-lg border border-white/10 transition-all duration-300 ${
              isLogsExpanded ? 'h-96' : 'h-48'
            }`}
          >
            <div className="h-full overflow-y-auto p-4 space-y-2 font-mono text-xs">
              {logs?.map((log, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <span className="text-muted-foreground whitespace-nowrap">
                    {log?.timestamp}
                  </span>
                  <span className={`uppercase font-medium ${getLogLevelColor(log?.level)}`}>
                    [{log?.level}]
                  </span>
                  <span className="text-foreground flex-1">
                    {log?.message}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Deployment Actions */}
      <div className="mt-6 pt-6 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-sm">
              <span className="text-muted-foreground">Network:</span>
              <span className="text-foreground font-medium ml-2">
                {deployment?.network}
              </span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Started:</span>
              <span className="text-foreground font-medium ml-2">
                {deployment?.startTime}
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconPosition="left"
              iconSize={14}
            >
              Export Logs
            </Button>
            {deployment?.status === 'deploying' && (
              <Button
                variant="destructive"
                size="sm"
                iconName="Square"
                iconPosition="left"
                iconSize={14}
              >
                Stop Deployment
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeploymentProgressPanel;