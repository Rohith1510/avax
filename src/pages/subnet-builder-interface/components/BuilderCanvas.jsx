import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  ConnectionLineType,
  Panel,
  Handle,
  Position
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

// Custom Node Component with proper connection handles
const CustomNode = ({ data, selected }) => {
  return (
    <div className={`px-4 py-3 rounded-lg glassmorphic border-2 transition-all duration-200 min-w-48 relative ${
      selected ? 'border-primary shadow-lg shadow-primary/20' : 'border-white/10 hover:border-white/20'
    }`}>
      {/* Input Handle - Top */}
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-primary border-2 border-background"
        style={{ zIndex: 10 }}
      />
      
      <div className="flex items-center space-x-3">
        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${data?.color} flex items-center justify-center flex-shrink-0`}>
          <Icon name={data?.icon} size={16} color="white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-foreground text-sm truncate">{data?.label}</h3>
          <p className="text-xs text-muted-foreground truncate">{data?.description}</p>
        </div>
      </div>
      
      {/* Output Handle - Bottom */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-primary border-2 border-background"
        style={{ zIndex: 10 }}
      />
    </div>
  );
};

const nodeTypes = {
  custom: CustomNode,
};

const BuilderCanvas = ({ onNodeSelect, selectedNode, className = '' }) => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [draggedNodeType, setDraggedNodeType] = useState(null);
  const [canvasStats, setCanvasStats] = useState({ nodes: 0, connections: 0 });
  const [isDragOver, setIsDragOver] = useState(false);

  // Update canvas stats
  useEffect(() => {
    setCanvasStats({
      nodes: nodes?.length,
      connections: edges?.length
    });
  }, [nodes?.length, edges?.length]);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, type: 'smoothstep' }, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event) => {
    event?.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    setIsDragOver(true);
    
    // Add visual feedback for drag over
    const target = event.target;
    if (target && target.closest('.react-flow__pane')) {
      target.closest('.react-flow__pane').classList.add('drag-over');
    }
  }, []);

  const onDrop = useCallback(
    (event) => {
      event?.preventDefault();
      setIsDragOver(false);

      // Remove drag over visual feedback
      const pane = event.target.closest('.react-flow__pane');
      if (pane) {
        pane.classList.remove('drag-over');
      }

      const reactFlowBounds = reactFlowWrapper?.current?.getBoundingClientRect();
      const type = event?.dataTransfer?.getData('application/reactflow');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const nodeData = JSON.parse(type);
      const position = reactFlowInstance?.project({
        x: event?.clientX - reactFlowBounds?.left,
        y: event?.clientY - reactFlowBounds?.top,
      });

      const newNode = {
        id: `${nodeData?.type}-${Date.now()}`,
        type: 'custom',
        position,
        data: nodeData?.data,
      };

      setNodes((nds) => nds?.concat(newNode));
      
      // Auto-select the new node
      if (onNodeSelect) {
        onNodeSelect(newNode);
      }
    },
    [reactFlowInstance, setNodes, onNodeSelect]
  );

  const onDragLeave = useCallback((event) => {
    setIsDragOver(false);
    // Remove drag over visual feedback when leaving the canvas
    const pane = event.target.closest('.react-flow__pane');
    if (pane) {
      pane.classList.remove('drag-over');
    }
  }, []);

  const onNodeClick = useCallback((event, node) => {
    if (onNodeSelect) {
      onNodeSelect(node);
    }
  }, [onNodeSelect]);

  const onPaneClick = useCallback(() => {
    if (onNodeSelect) {
      onNodeSelect(null);
    }
  }, [onNodeSelect]);

  const clearCanvas = () => {
    setNodes([]);
    setEdges([]);
    if (onNodeSelect) {
      onNodeSelect(null);
    }
  };

  const autoLayout = () => {
    // Simple auto-layout algorithm
    const layoutedNodes = nodes?.map((node, index) => {
      const row = Math.floor(index / 3);
      const col = index % 3;
      return {
        ...node,
        position: {
          x: col * 250 + 100,
          y: row * 150 + 100
        }
      };
    });
    setNodes(layoutedNodes);
  };

  const exportConfiguration = () => {
    const config = {
      nodes: nodes?.map(node => ({
        id: node?.id,
        type: node?.data?.id,
        position: node?.position,
        data: node?.data
      })),
      edges: edges?.map(edge => ({
        source: edge?.source,
        target: edge?.target,
        type: edge?.type
      })),
      metadata: {
        created: new Date()?.toISOString(),
        version: '1.0.0'
      }
    };

    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'subnet-configuration.json';
    a?.click();
    URL.revokeObjectURL(url);
  };

  const validateConfiguration = () => {
    const errors = [];
    const vmNodes = nodes?.filter(node => node?.data?.id?.includes('vm'));
    const validatorNodes = nodes?.filter(node => node?.data?.id?.includes('validator'));

    if (vmNodes?.length === 0) {
      errors?.push('At least one Virtual Machine is required');
    }
    if (vmNodes?.length > 1) {
      errors?.push('Only one Virtual Machine is allowed per subnet');
    }
    if (validatorNodes?.length === 0) {
      errors?.push('At least one Validator configuration is required');
    }

    if (errors?.length > 0) {
      alert(`Configuration Errors:\n${errors?.join('\n')}`);
      return false;
    }

    alert('Configuration is valid!');
    return true;
  };

  return (
    <div className={`h-full relative ${className}`}>
      <div ref={reactFlowWrapper} className="h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          connectionLineType={ConnectionLineType?.SmoothStep}
          fitView
          className="bg-background"
          style={{ zIndex: 1 }}
        >
          <Background 
            color="#334155" 
            gap={20} 
            size={1}
            variant="dots"
            style={{ zIndex: 0 }}
          />
          
          <Controls 
            className="bg-surface/80 border border-white/10 rounded-lg"
            showInteractive={false}
            style={{ zIndex: 20 }}
          />
          
          <MiniMap 
            className="bg-surface/80 border border-white/10 rounded-lg"
            nodeColor="#6366F1"
            maskColor="rgba(0, 0, 0, 0.2)"
            style={{ zIndex: 20 }}
          />

          {/* Top Toolbar */}
          <Panel position="top-center" className="flex items-center space-x-2" style={{ zIndex: 30 }}>
            <div className="flex items-center space-x-2 px-4 py-2 glassmorphic rounded-lg border border-white/10">
              <Button
                variant="ghost"
                size="sm"
                onClick={validateConfiguration}
                iconName="CheckCircle"
                iconPosition="left"
                iconSize={16}
              >
                Validate
              </Button>
              <div className="w-px h-4 bg-white/20"></div>
              <Button
                variant="ghost"
                size="sm"
                onClick={autoLayout}
                iconName="Grid3X3"
                iconPosition="left"
                iconSize={16}
              >
                Auto Layout
              </Button>
              <div className="w-px h-4 bg-white/20"></div>
              <Button
                variant="ghost"
                size="sm"
                onClick={exportConfiguration}
                iconName="Download"
                iconPosition="left"
                iconSize={16}
              >
                Export
              </Button>
              <div className="w-px h-4 bg-white/20"></div>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCanvas}
                iconName="Trash2"
                iconPosition="left"
                iconSize={16}
              >
                Clear
              </Button>
            </div>
          </Panel>

          {/* Stats Panel */}
          <Panel position="top-right" className="glassmorphic rounded-lg border border-white/10 p-3" style={{ zIndex: 30 }}>
            <div className="text-xs text-muted-foreground space-y-1">
              <div className="flex items-center justify-between space-x-4">
                <span>Components:</span>
                <span className="text-foreground font-medium">{canvasStats?.nodes}</span>
              </div>
              <div className="flex items-center justify-between space-x-4">
                <span>Connections:</span>
                <span className="text-foreground font-medium">{canvasStats?.connections}</span>
              </div>
            </div>
          </Panel>

          {/* Empty State */}
          {nodes?.length === 0 && (
            <Panel position="center" className="pointer-events-none" style={{ zIndex: 15 }}>
              <div className="text-center p-8 glassmorphic rounded-lg border border-white/10 max-w-md">
                <Icon name="Blocks" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Start Building Your Subnet
                </h3>
                <p className="text-sm text-muted-foreground">
                  Drag components from the left panel to begin configuring your subnet architecture
                </p>
              </div>
            </Panel>
          )}

          {/* Drag Over Indicator */}
          {isDragOver && (
            <Panel position="center" className="pointer-events-none" style={{ zIndex: 25 }}>
              <div className="text-center p-8 glassmorphic rounded-lg border-2 border-dashed border-primary/50 bg-primary/10 max-w-md">
                <Icon name="Plus" size={48} className="text-primary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-primary mb-2">
                  Drop Component Here
                </h3>
                <p className="text-sm text-primary/80">
                  Release to add the component to your subnet configuration
                </p>
              </div>
            </Panel>
          )}
        </ReactFlow>
      </div>
    </div>
  );
};

export default BuilderCanvas;