import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeploymentValidationPanel = ({ deployment, onValidationComplete }) => {
  const [validationResults, setValidationResults] = useState([]);
  const [isValidating, setIsValidating] = useState(true);
  const [overallStatus, setOverallStatus] = useState('validating');

  useEffect(() => {
    // Simulate validation process
    const runValidation = async () => {
      setIsValidating(true);
      
      const validationChecks = [
        {
          id: 'config-syntax',
          name: 'Configuration Syntax',
          description: 'Validating JSON configuration syntax and structure',
          status: 'running'
        },
        {
          id: 'vm-compatibility',
          name: 'VM Compatibility',
          description: 'Checking virtual machine compatibility and requirements',
          status: 'pending'
        },
        {
          id: 'validator-requirements',
          name: 'Validator Requirements',
          description: 'Validating validator node specifications and count',
          status: 'pending'
        },
        {
          id: 'network-parameters',
          name: 'Network Parameters',
          description: 'Checking network configuration and consensus parameters',
          status: 'pending'
        },
        {
          id: 'tokenomics-validation',
          name: 'Tokenomics Validation',
          description: 'Validating token supply, distribution, and economic parameters',
          status: 'pending'
        },
        {
          id: 'security-checks',
          name: 'Security Checks',
          description: 'Running security validation and best practices audit',
          status: 'pending'
        }
      ];

      setValidationResults(validationChecks);

      // Simulate validation progress
      for (let i = 0; i < validationChecks?.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        setValidationResults(prev => prev?.map((check, index) => {
          if (index === i) {
            // Simulate some failures for demonstration
            const shouldFail = Math.random() < 0.15; // 15% chance of failure
            return {
              ...check,
              status: shouldFail ? 'failed' : 'passed',
              details: shouldFail ? getFailureDetails(check?.id) : getSuccessDetails(check?.id)
            };
          } else if (index === i + 1) {
            return { ...check, status: 'running' };
          }
          return check;
        }));
      }

      // Determine overall status
      const finalResults = validationChecks?.map((check, index) => ({
        ...check,
        status: Math.random() < 0.15 ? 'failed' : 'passed'
      }));

      const hasFailures = finalResults?.some(check => check?.status === 'failed');
      const hasWarnings = finalResults?.some(check => check?.status === 'warning');
      
      setOverallStatus(hasFailures ? 'failed' : hasWarnings ? 'warning' : 'passed');
      setIsValidating(false);
      
      if (onValidationComplete) {
        onValidationComplete({
          status: hasFailures ? 'failed' : 'passed',
          results: finalResults
        });
      }
    };

    runValidation();
  }, [deployment, onValidationComplete]);

  const getFailureDetails = (checkId) => {
    const failureMessages = {
      'config-syntax': 'Invalid JSON syntax on line 45: missing closing bracket',
      'vm-compatibility': 'Selected VM version is not compatible with current network',
      'validator-requirements': 'Minimum 4 validators required, only 2 specified',
      'network-parameters': 'Block time must be between 1-10 seconds',
      'tokenomics-validation': 'Total token supply exceeds maximum allowed limit',
      'security-checks': 'Weak governance threshold detected (< 51%)'
    };
    return failureMessages?.[checkId] || 'Validation failed with unknown error';
  };

  const getSuccessDetails = (checkId) => {
    const successMessages = {
      'config-syntax': 'Configuration syntax is valid and well-formed',
      'vm-compatibility': 'VM compatibility verified successfully',
      'validator-requirements': 'Validator configuration meets all requirements',
      'network-parameters': 'Network parameters are within acceptable ranges',
      'tokenomics-validation': 'Tokenomics configuration is valid and balanced',
      'security-checks': 'All security checks passed successfully'
    };
    return successMessages?.[checkId] || 'Validation completed successfully';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running':
        return { icon: 'Loader', color: 'text-warning', spin: true };
      case 'passed':
        return { icon: 'CheckCircle', color: 'text-success', spin: false };
      case 'failed':
        return { icon: 'XCircle', color: 'text-error', spin: false };
      case 'warning':
        return { icon: 'AlertTriangle', color: 'text-warning', spin: false };
      case 'pending':
        return { icon: 'Clock', color: 'text-muted-foreground', spin: false };
      default:
        return { icon: 'Circle', color: 'text-muted-foreground', spin: false };
    }
  };

  const getOverallStatusConfig = () => {
    switch (overallStatus) {
      case 'validating':
        return {
          icon: 'Loader',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
          title: 'Validating Configuration',
          message: 'Running comprehensive validation checks...'
        };
      case 'passed':
        return {
          icon: 'CheckCircle',
          color: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success/20',
          title: 'Validation Successful',
          message: 'All validation checks passed. Ready for deployment.'
        };
      case 'failed':
        return {
          icon: 'XCircle',
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/20',
          title: 'Validation Failed',
          message: 'Some validation checks failed. Please review and fix issues.'
        };
      case 'warning':
        return {
          icon: 'AlertTriangle',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
          title: 'Validation Warnings',
          message: 'Validation completed with warnings. Review before proceeding.'
        };
      default:
        return {
          icon: 'Circle',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/10',
          borderColor: 'border-muted/20',
          title: 'Validation Pending',
          message: 'Waiting to start validation process...'
        };
    }
  };

  const statusConfig = getOverallStatusConfig();

  return (
    <div className="space-y-6">
      {/* Overall Status */}
      <div className={`p-4 rounded-lg border ${statusConfig?.bgColor} ${statusConfig?.borderColor}`}>
        <div className="flex items-center space-x-3">
          <Icon 
            name={statusConfig?.icon} 
            size={20} 
            className={`${statusConfig?.color} ${overallStatus === 'validating' ? 'animate-spin' : ''}`}
          />
          <div className="flex-1">
            <h3 className={`font-medium ${statusConfig?.color}`}>
              {statusConfig?.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {statusConfig?.message}
            </p>
          </div>
          {!isValidating && overallStatus === 'passed' && (
            <Button
              variant="success"
              size="sm"
              iconName="Rocket"
              iconPosition="left"
              iconSize={14}
            >
              Deploy Now
            </Button>
          )}
        </div>
      </div>
      {/* Validation Checks */}
      <div className="space-y-3">
        <h4 className="text-md font-medium text-foreground">
          Validation Checks
        </h4>
        
        <div className="space-y-2">
          {validationResults?.map((check) => {
            const statusIcon = getStatusIcon(check?.status);
            
            return (
              <div
                key={check?.id}
                className="flex items-start space-x-3 p-3 rounded-lg bg-muted/20 border border-white/5"
              >
                <div className="flex-shrink-0 mt-1">
                  <Icon
                    name={statusIcon?.icon}
                    size={16}
                    className={`${statusIcon?.color} ${statusIcon?.spin ? 'animate-spin' : ''}`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h5 className="text-sm font-medium text-foreground">
                      {check?.name}
                    </h5>
                    <span className={`text-xs capitalize ${statusIcon?.color}`}>
                      {check?.status}
                    </span>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2">
                    {check?.description}
                  </p>
                  
                  {check?.details && (
                    <div className={`text-xs p-2 rounded ${
                      check?.status === 'failed' ?'bg-error/10 text-error' :'bg-success/10 text-success'
                    }`}>
                      {check?.details}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Actions */}
      {!isValidating && (
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div className="text-sm text-muted-foreground">
            Validation completed in {Math.floor(Math.random() * 30) + 15} seconds
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="RotateCcw"
              iconPosition="left"
              iconSize={14}
              onClick={() => window.location?.reload()}
            >
              Re-validate
            </Button>
            
            {overallStatus === 'failed' && (
              <Button
                variant="outline"
                size="sm"
                iconName="Edit"
                iconPosition="left"
                iconSize={14}
                onClick={() => window.location.href = '/subnet-builder-interface'}
              >
                Fix Configuration
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DeploymentValidationPanel;