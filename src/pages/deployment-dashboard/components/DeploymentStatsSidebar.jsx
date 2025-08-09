import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeploymentStatsSidebar = ({ selectedNetwork, deployments }) => {
  const [stats, setStats] = useState({
    totalDeployments: 0,
    activeDeployments: 0,
    completedDeployments: 0,
    failedDeployments: 0,
    totalCost: 0,
    avgDeploymentTime: 0
  });

  const [rpcEndpoints, setRpcEndpoints] = useState([]);

  useEffect(() => {
    // Calculate deployment statistics
    const networkDeployments = deployments?.filter(d => d?.network === selectedNetwork);
    
    const totalDeployments = networkDeployments?.length;
    const activeDeployments = networkDeployments?.filter(d => 
      d?.status === 'deploying' || d?.status === 'validating' || d?.status === 'pending'
    )?.length;
    const completedDeployments = networkDeployments?.filter(d => d?.status === 'completed')?.length;
    const failedDeployments = networkDeployments?.filter(d => d?.status === 'failed')?.length;
    
    const totalCost = networkDeployments?.reduce((sum, d) => {
      const cost = parseFloat(d?.estimatedCost?.replace('$', '')?.replace(',', ''));
      return sum + cost;
    }, 0);

    const avgDeploymentTime = completedDeployments > 0 
      ? networkDeployments?.filter(d => d?.status === 'completed')?.reduce((sum, d) => sum + (d?.actualDeploymentTime || 25), 0) / completedDeployments
      : 0;

    setStats({
      totalDeployments,
      activeDeployments,
      completedDeployments,
      failedDeployments,
      totalCost,
      avgDeploymentTime
    });

    // Set RPC endpoints for completed deployments
    const endpoints = networkDeployments?.filter(d => d?.status === 'completed' && d?.rpcEndpoint)?.map(d => ({
        id: d?.id,
        name: d?.name,
        endpoint: d?.rpcEndpoint,
        chainId: d?.chainId || '43113',
        isActive: true
      }));

    setRpcEndpoints(endpoints);
  }, [deployments, selectedNetwork]);

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard?.writeText(text);
      // Could add toast notification here
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const statCards = [
    {
      label: 'Total Deployments',
      value: stats?.totalDeployments,
      icon: 'Layers',
      color: 'text-foreground'
    },
    {
      label: 'Active',
      value: stats?.activeDeployments,
      icon: 'Activity',
      color: 'text-warning'
    },
    {
      label: 'Completed',
      value: stats?.completedDeployments,
      icon: 'CheckCircle',
      color: 'text-success'
    },
    {
      label: 'Failed',
      value: stats?.failedDeployments,
      icon: 'XCircle',
      color: 'text-error'
    }
  ];

  return (
    <div className="w-80 space-y-6">
      {/* Network Status */}
      <div className="glassmorphic border border-white/10 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">
            Network Status
          </h3>
          <div className={`w-3 h-3 rounded-full ${
            selectedNetwork === 'Fuji Testnet' ? 'bg-success animate-pulse-subtle' : 'bg-muted'
          }`}></div>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Current Network:</span>
            <span className="text-foreground font-medium">{selectedNetwork}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Status:</span>
            <span className={`font-medium ${
              selectedNetwork === 'Fuji Testnet' ? 'text-success' : 'text-muted-foreground'
            }`}>
              {selectedNetwork === 'Fuji Testnet' ? 'Active' : 'Disabled'}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Block Height:</span>
            <span className="text-foreground font-mono">2,847,392</span>
          </div>
        </div>
      </div>
      {/* Deployment Statistics */}
      <div className="glassmorphic border border-white/10 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Deployment Statistics
        </h3>
        
        <div className="grid grid-cols-2 gap-3 mb-4">
          {statCards?.map((stat) => (
            <div key={stat?.label} className="p-3 rounded-lg bg-muted/20">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name={stat?.icon} size={14} className={stat?.color} />
                <span className="text-xs text-muted-foreground">{stat?.label}</span>
              </div>
              <div className={`text-lg font-semibold ${stat?.color}`}>
                {stat?.value}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3 pt-3 border-t border-white/10">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Cost:</span>
            <span className="text-foreground font-medium">
              ${stats?.totalCost?.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Avg. Deploy Time:</span>
            <span className="text-foreground font-medium">
              {stats?.avgDeploymentTime?.toFixed(0)}m
            </span>
          </div>
        </div>
      </div>
      {/* RPC Endpoints */}
      <div className="glassmorphic border border-white/10 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">
            RPC Endpoints
          </h3>
          <span className="text-xs text-muted-foreground">
            {rpcEndpoints?.length} active
          </span>
        </div>

        {rpcEndpoints?.length > 0 ? (
          <div className="space-y-3">
            {rpcEndpoints?.map((endpoint) => (
              <div key={endpoint?.id} className="p-3 rounded-lg bg-muted/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">
                    {endpoint?.name}
                  </span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-xs text-success">Active</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Endpoint:</span>
                    <div className="flex items-center space-x-1">
                      <span className="text-xs font-mono text-foreground max-w-32 truncate">
                        {endpoint?.endpoint}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyToClipboard(endpoint?.endpoint)}
                        className="h-6 w-6"
                      >
                        <Icon name="Copy" size={12} />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Chain ID:</span>
                    <span className="text-xs font-mono text-foreground">
                      {endpoint?.chainId}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <Icon name="Globe" size={32} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              No active RPC endpoints
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Complete a deployment to see endpoints
            </p>
          </div>
        )}
      </div>
      {/* Quick Actions */}
      <div className="glassmorphic border border-white/10 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Quick Actions
        </h3>
        
        <div className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="Plus"
            iconPosition="left"
            iconSize={14}
            onClick={() => window.location.href = '/subnet-builder-interface'}
          >
            New Deployment
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="Library"
            iconPosition="left"
            iconSize={14}
            onClick={() => window.location.href = '/template-library'}
          >
            Browse Templates
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="Activity"
            iconPosition="left"
            iconSize={14}
            onClick={() => window.location.href = '/monitoring-dashboard'}
          >
            View Monitoring
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeploymentStatsSidebar;