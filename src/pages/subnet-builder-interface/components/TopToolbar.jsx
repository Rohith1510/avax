import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TopToolbar = ({ 
  onSave, 
  onLoad, 
  onValidate, 
  onDeploy, 
  canDeploy = false,
  hasUnsavedChanges = false,
  className = '' 
}) => {
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [isValidating, setIsValidating] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (onSave) {
        await onSave();
      }
      // Simulate save delay
      await new Promise(resolve => setTimeout(resolve, 1000));
    } finally {
      setIsSaving(false);
    }
  };

  const handleValidate = async () => {
    setIsValidating(true);
    try {
      if (onValidate) {
        await onValidate();
      }
      // Simulate validation delay
      await new Promise(resolve => setTimeout(resolve, 1500));
    } finally {
      setIsValidating(false);
    }
  };

  const handleLoadTemplate = () => {
    navigate('/template-library');
  };

  const handleDeploy = () => {
    if (canDeploy && onDeploy) {
      onDeploy();
    } else {
      navigate('/deployment-dashboard');
    }
  };

  return (
    <div className={`flex items-center justify-between p-4 bg-surface/50 border-b border-white/10 ${className}`}>
      {/* Left Section - File Operations */}
      <div className="flex items-center space-x-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSave}
          loading={isSaving}
          iconName="Save"
          iconPosition="left"
          iconSize={16}
          disabled={!hasUnsavedChanges}
        >
          Save
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLoadTemplate}
          iconName="FolderOpen"
          iconPosition="left"
          iconSize={16}
        >
          Load Template
        </Button>

        <div className="w-px h-4 bg-white/20 mx-2"></div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.json';
            input.onchange = (e) => {
              const file = e?.target?.files?.[0];
              if (file && onLoad) {
                const reader = new FileReader();
                reader.onload = (event) => {
                  try {
                    const config = JSON.parse(event?.target?.result);
                    onLoad(config);
                  } catch (error) {
                    alert('Invalid configuration file');
                  }
                };
                reader?.readAsText(file);
              }
            };
            input?.click();
          }}
          iconName="Upload"
          iconPosition="left"
          iconSize={16}
        >
          Import
        </Button>
      </div>
      {/* Center Section - Project Info */}
      <div className="flex items-center space-x-4">
        <div className="text-center">
          <h1 className="text-lg font-semibold text-foreground">Subnet Builder</h1>
          <p className="text-xs text-muted-foreground">Visual Configuration Interface</p>
        </div>
        
        {hasUnsavedChanges && (
          <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-warning/20 border border-warning/30">
            <div className="w-2 h-2 bg-warning rounded-full animate-pulse"></div>
            <span className="text-xs text-warning font-medium">Unsaved Changes</span>
          </div>
        )}
      </div>
      {/* Right Section - Actions */}
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleValidate}
          loading={isValidating}
          iconName="CheckCircle"
          iconPosition="left"
          iconSize={16}
        >
          Validate
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/monitoring-dashboard')}
          iconName="Activity"
          iconPosition="left"
          iconSize={16}
        >
          Monitor
        </Button>

        <div className="w-px h-4 bg-white/20 mx-2"></div>

        <Button
          variant={canDeploy ? "default" : "outline"}
          size="sm"
          onClick={handleDeploy}
          iconName="Rocket"
          iconPosition="left"
          iconSize={16}
          disabled={!canDeploy}
        >
          {canDeploy ? 'Deploy to Testnet' : 'View Deployments'}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            // Toggle help panel or show shortcuts
            alert(`Keyboard Shortcuts:
            
Ctrl+S - Save configuration
Ctrl+Z - Undo last action
Ctrl+Y - Redo last action
Del - Delete selected component
Space - Fit view to canvas
Ctrl+A - Select all components`);
          }}
          title="Help & Shortcuts"
        >
          <Icon name="HelpCircle" size={16} />
        </Button>
      </div>
    </div>
  );
};

export default TopToolbar;