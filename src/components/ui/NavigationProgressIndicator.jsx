import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const NavigationProgressIndicator = ({ className = '' }) => {
  const location = useLocation();
  const [activeWorkflow, setActiveWorkflow] = useState(null);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const workflowSteps = [
    {
      id: 'configure',
      label: 'Configure',
      path: '/subnet-builder-interface',
      description: 'Design subnet architecture'
    },
    {
      id: 'deploy',
      label: 'Deploy',
      path: '/deployment-dashboard',
      description: 'Deploy to network'
    },
    {
      id: 'monitor',
      label: 'Monitor',
      path: '/monitoring-dashboard',
      description: 'Track performance'
    }
  ];

  useEffect(() => {
    // Check if user is in an active subnet creation workflow
    const workflowPaths = ['/subnet-builder-interface', '/deployment-dashboard', '/monitoring-dashboard'];
    const isInWorkflow = workflowPaths?.includes(location?.pathname);
    
    if (isInWorkflow) {
      setActiveWorkflow('subnet-creation');
      
      // Simulate workflow progress based on localStorage or API
      const savedProgress = localStorage.getItem('subnet-workflow-progress');
      if (savedProgress) {
        setCompletedSteps(new Set(JSON.parse(savedProgress)));
      }
    } else {
      setActiveWorkflow(null);
    }
  }, [location?.pathname]);

  const getCurrentStepIndex = () => {
    const currentStep = workflowSteps?.find(step => step?.path === location?.pathname);
    return currentStep ? workflowSteps?.indexOf(currentStep) : -1;
  };

  const isStepCompleted = (stepId) => {
    return completedSteps?.has(stepId);
  };

  const isStepActive = (step) => {
    return step?.path === location?.pathname;
  };

  const isStepAccessible = (stepIndex) => {
    // First step is always accessible
    if (stepIndex === 0) return true;
    
    // Other steps are accessible if previous step is completed
    const previousStep = workflowSteps?.[stepIndex - 1];
    return isStepCompleted(previousStep?.id);
  };

  // Don't render if not in an active workflow
  if (!activeWorkflow) {
    return null;
  }

  return (
    <div className={`flex items-center justify-center space-x-8 py-3 ${className}`}>
      {workflowSteps?.map((step, index) => {
        const isCompleted = isStepCompleted(step?.id);
        const isActive = isStepActive(step);
        const isAccessible = isStepAccessible(index);
        const isLast = index === workflowSteps?.length - 1;

        return (
          <div key={step?.id} className="flex items-center">
            {/* Step Indicator */}
            <div className="flex flex-col items-center space-y-2">
              <div className="relative">
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                    transition-all duration-300 ease-out
                    ${isCompleted
                      ? 'bg-success text-white'
                      : isActive
                      ? 'bg-primary text-white ring-2 ring-primary/30'
                      : isAccessible
                      ? 'bg-muted text-muted-foreground hover:bg-muted/80'
                      : 'bg-muted/50 text-muted-foreground/50'
                    }
                  `}
                >
                  {isCompleted ? (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                
                {/* Active Step Pulse */}
                {isActive && (
                  <div className="absolute inset-0 rounded-full bg-primary/30 animate-ping"></div>
                )}
              </div>

              {/* Step Label */}
              <div className="text-center">
                <div
                  className={`
                    text-xs font-medium transition-colors duration-200
                    ${isActive
                      ? 'text-primary'
                      : isCompleted
                      ? 'text-success'
                      : isAccessible
                      ? 'text-foreground'
                      : 'text-muted-foreground/50'
                    }
                  `}
                >
                  {step?.label}
                </div>
                <div className="text-xs text-muted-foreground mt-1 max-w-20 text-center">
                  {step?.description}
                </div>
              </div>
            </div>
            {/* Connector Line */}
            {!isLast && (
              <div className="flex-1 h-px mx-4 mt-4">
                <div
                  className={`
                    h-full transition-all duration-500 ease-out
                    ${isCompleted
                      ? 'bg-success'
                      : isActive && index < workflowSteps?.length - 1
                      ? 'bg-gradient-to-r from-primary to-muted/30' :'bg-muted/30'
                    }
                  `}
                  style={{
                    width: isCompleted ? '100%' : isActive ? '50%' : '100%'
                  }}
                ></div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default NavigationProgressIndicator;