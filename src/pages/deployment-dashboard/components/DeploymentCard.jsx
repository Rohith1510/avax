import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeploymentCard = ({ deployment, onSelect, onCancel, isSelected }) => {
  const [progress, setProgress] = useState(deployment?.progress);
  const [timeRemaining, setTimeRemaining] = useState(deployment?.estimatedTime);

  useEffect(() => {
    if (deployment?.status === 'deploying' || deployment?.status === 'validating') {
      const interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = Math.min(prev + Math.random() * 2, 100);
          if (newProgress >= 100) {
            deployment.status = 'completed';
          }
          return newProgress;
        });

        setTimeRemaining(prev => Math.max(0, prev - 1));
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [deployment?.status]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'deploying':
        return 'bg-warning text-warning-foreground';
      case 'validating':
        return 'bg-accent text-accent-foreground';
      case 'completed':
        return 'bg-success text-success-foreground';
      case 'failed':
        return 'bg-error text-error-foreground';
      case 'pending':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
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
      case 'pending':
        return 'Clock';
      default:
        return 'Circle';
    }
  };

  const formatTimeRemaining = (minutes) => {
    if (minutes <= 0) return 'Completing...';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <div 
      className={`
        p-6 rounded-lg glassmorphic border transition-all duration-200 cursor-pointer
        ${isSelected 
          ? 'border-primary/50 bg-primary/5' :'border-white/10 hover:border-white/20 hover:bg-white/5'
        }
      `}
      onClick={() => onSelect(deployment)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-semibold text-foreground">
              {deployment?.name}
            </h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(deployment?.status)}`}>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={getStatusIcon(deployment?.status)} 
                  size={12} 
                  className={deployment?.status === 'deploying' ? 'animate-spin' : ''}
                />
                <span className="capitalize">{deployment?.status}</span>
              </div>
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            {deployment?.description}
          </p>
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <span className="flex items-center space-x-1">
              <Icon name="Network" size={12} />
              <span>{deployment?.network}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="Users" size={12} />
              <span>{deployment?.validators} validators</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="Coins" size={12} />
              <span>{deployment?.vmType}</span>
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {deployment?.status === 'completed' && (
            <Button
              variant="outline"
              size="sm"
              iconName="ExternalLink"
              iconSize={14}
              onClick={(e) => {
                e?.stopPropagation();
                window.open(deployment?.rpcEndpoint, '_blank');
              }}
            >
              RPC
            </Button>
          )}
          {(deployment?.status === 'deploying' || deployment?.status === 'pending') && (
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              iconSize={14}
              onClick={(e) => {
                e?.stopPropagation();
                onCancel(deployment?.id);
              }}
            >
              Cancel
            </Button>
          )}
        </div>
      </div>
      {/* Progress Section */}
      {deployment?.status !== 'completed' && deployment?.status !== 'failed' && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              {deployment?.currentStage}
            </span>
            <span className="text-foreground">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-muted/30 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                deployment?.status === 'deploying' ? 'bg-warning' : 'bg-accent'
              }`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Started: {deployment?.startTime}</span>
            <span>ETA: {formatTimeRemaining(timeRemaining)}</span>
          </div>
        </div>
      )}
      {/* Completed Status */}
      {deployment?.status === 'completed' && (
        <div className="flex items-center justify-between p-3 rounded-md bg-success/10 border border-success/20">
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span className="text-sm text-success font-medium">
              Deployment Successful
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            Completed: {deployment?.completedTime}
          </span>
        </div>
      )}
      {/* Failed Status */}
      {deployment?.status === 'failed' && (
        <div className="flex items-center justify-between p-3 rounded-md bg-error/10 border border-error/20">
          <div className="flex items-center space-x-2">
            <Icon name="XCircle" size={16} className="text-error" />
            <span className="text-sm text-error font-medium">
              Deployment Failed
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="RotateCcw"
            iconSize={14}
            onClick={(e) => {
              e?.stopPropagation();
              // Handle retry logic
            }}
          >
            Retry
          </Button>
        </div>
      )}
      {/* Cost Information */}
      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Estimated Cost:</span>
          <span className="text-foreground font-medium">{deployment?.estimatedCost}</span>
        </div>
      </div>
    </div>
  );
};

export default DeploymentCard;