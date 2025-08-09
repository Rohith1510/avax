import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ComponentPalette from './components/ComponentPalette';
import BuilderCanvas from './components/BuilderCanvas';
import PropertiesPanel from './components/PropertiesPanel';
import TopToolbar from './components/TopToolbar';
import MobileBuilderWizard from './components/MobileBuilderWizard';

const SubnetBuilderInterface = () => {
  const navigate = useNavigate();
  const [selectedNode, setSelectedNode] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [configuration, setConfiguration] = useState({});
  const [canDeploy, setCanDeploy] = useState(false);

  // Check if mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Monitor configuration changes
  useEffect(() => {
    const hasVM = configuration?.vm?.type;
    const hasValidators = configuration?.validators?.minValidators;
    const hasTokenomics = configuration?.tokenomics?.tokenName;
    
    setCanDeploy(hasVM && hasValidators && hasTokenomics);
  }, [configuration]);

  const handleNodeSelect = (node) => {
    setSelectedNode(node);
  };

  const handleNodeUpdate = (nodeId, data) => {
    setHasUnsavedChanges(true);
    // Update node data logic would go here
    console.log('Updating node:', nodeId, data);
  };

  const handleSave = async () => {
    // Save configuration logic
    console.log('Saving configuration...');
    setHasUnsavedChanges(false);
    return new Promise(resolve => {
      setTimeout(() => {
        console.log('Configuration saved successfully');
        resolve();
      }, 1000);
    });
  };

  const handleLoad = (config) => {
    // Load configuration logic
    console.log('Loading configuration:', config);
    setConfiguration(config);
    setHasUnsavedChanges(false);
  };

  const handleValidate = async () => {
    // Validation logic
    console.log('Validating configuration...');
    return new Promise(resolve => {
      setTimeout(() => {
        const isValid = Math.random() > 0.3; // Simulate validation
        if (isValid) {
          alert('✅ Configuration is valid and ready for deployment!');
        } else {
          alert('❌ Configuration has errors. Please check your settings.');
        }
        resolve(isValid);
      }, 1500);
    });
  };

  const handleDeploy = () => {
    if (canDeploy) {
      navigate('/deployment-dashboard', { 
        state: { configuration, fromBuilder: true } 
      });
    }
  };

  const handleMobileConfigurationChange = (config) => {
    setConfiguration(config);
    setHasUnsavedChanges(true);
  };

  const handleDragStart = (component) => {
    console.log('Dragging component:', component);
  };

  // Mobile view
  if (isMobile) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-15">
          <MobileBuilderWizard 
            onConfigurationChange={handleMobileConfigurationChange}
          />
        </div>
      </div>
    );
  }

  // Desktop view
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-15 h-screen flex flex-col">
        {/* Top Toolbar */}
        <TopToolbar
          onSave={handleSave}
          onLoad={handleLoad}
          onValidate={handleValidate}
          onDeploy={handleDeploy}
          canDeploy={canDeploy}
          hasUnsavedChanges={hasUnsavedChanges}
        />

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Component Palette - Left Sidebar */}
          <div className="w-80 flex-shrink-0">
            <ComponentPalette onDragStart={handleDragStart} />
          </div>

          {/* Canvas Area - Center */}
          <div className="flex-1">
            <BuilderCanvas
              onNodeSelect={handleNodeSelect}
              selectedNode={selectedNode}
            />
          </div>

          {/* Properties Panel - Right Sidebar */}
          <div className="w-80 flex-shrink-0">
            <PropertiesPanel
              selectedNode={selectedNode}
              onNodeUpdate={handleNodeUpdate}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubnetBuilderInterface;