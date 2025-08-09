import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ComponentPalette = ({ onDragStart, className = '' }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [draggedComponent, setDraggedComponent] = useState(null);

  const categories = [
    { id: 'all', label: 'All', icon: 'Grid3X3' },
    { id: 'vm', label: 'Virtual Machines', icon: 'Cpu' },
    { id: 'validators', label: 'Validators', icon: 'Shield' },
    { id: 'tokenomics', label: 'Tokenomics', icon: 'Coins' },
    { id: 'governance', label: 'Governance', icon: 'Vote' }
  ];

  const components = [
    {
      id: 'evm-vm',
      type: 'vm',
      name: 'EVM Virtual Machine',
      description: 'Ethereum-compatible virtual machine',
      icon: 'Zap',
      category: 'vm',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'spaces-vm',
      type: 'vm',
      name: 'SpacesVM',
      description: 'Key-value storage virtual machine',
      icon: 'Database',
      category: 'vm',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'custom-vm',
      type: 'vm',
      name: 'Custom VM',
      description: 'Build your own virtual machine',
      icon: 'Settings',
      category: 'vm',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'validator-set',
      type: 'validators',
      name: 'Validator Set',
      description: 'Configure network validators',
      icon: 'Users',
      category: 'validators',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'validator-rewards',
      type: 'validators',
      name: 'Validator Rewards',
      description: 'Set up reward distribution',
      icon: 'Award',
      category: 'validators',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      id: 'token-supply',
      type: 'tokenomics',
      name: 'Token Supply',
      description: 'Configure token economics',
      icon: 'CircleDollarSign',
      category: 'tokenomics',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      id: 'gas-config',
      type: 'tokenomics',
      name: 'Gas Configuration',
      description: 'Set gas prices and limits',
      icon: 'Fuel',
      category: 'tokenomics',
      color: 'from-amber-500 to-amber-600'
    },
    {
      id: 'governance-params',
      type: 'governance',
      name: 'Governance Parameters',
      description: 'Configure governance rules',
      icon: 'Scale',
      category: 'governance',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      id: 'voting-mechanism',
      type: 'governance',
      name: 'Voting Mechanism',
      description: 'Set up voting system',
      icon: 'CheckSquare',
      category: 'governance',
      color: 'from-violet-500 to-violet-600'
    }
  ];

  const filteredComponents = components?.filter(component => {
    const matchesCategory = activeCategory === 'all' || component?.category === activeCategory;
    const matchesSearch = component?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         component?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDragStart = (event, component) => {
    setDraggedComponent(component);
    
    // Set drag data
    event?.dataTransfer?.setData('application/reactflow', JSON.stringify({
      type: component?.type,
      data: { 
        label: component?.name,
        description: component?.description,
        icon: component?.icon,
        color: component?.color,
        id: component?.id
      }
    }));
    
    // Set drag effect
    event.dataTransfer.effectAllowed = 'copy';
    
    // Create custom drag image
    const dragImage = document.createElement('div');
    dragImage.className = 'fixed top-0 left-0 pointer-events-none z-50';
    dragImage.innerHTML = `
      <div class="px-3 py-2 rounded-lg glassmorphic border border-primary/30 bg-surface/90 backdrop-blur-sm">
        <div class="flex items-center space-x-2">
          <div class="w-6 h-6 rounded bg-gradient-to-br ${component?.color} flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
          </div>
          <span class="text-sm font-medium text-foreground">${component?.name}</span>
        </div>
      </div>
    `;
    document.body.appendChild(dragImage);
    event.dataTransfer.setDragImage(dragImage, 0, 0);
    
    // Remove drag image after drag starts
    setTimeout(() => {
      document.body.removeChild(dragImage);
    }, 0);
    
    if (onDragStart) {
      onDragStart(component);
    }
  };

  const handleDragEnd = () => {
    setDraggedComponent(null);
  };

  return (
    <div className={`h-full flex flex-col bg-surface/50 border-r border-white/10 ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <h2 className="text-lg font-semibold text-foreground mb-3">Components</h2>
        
        {/* Search */}
        <div className="relative mb-4">
          <Icon 
            name="Search" 
            size={16} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          <input
            type="text"
            placeholder="Search components..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full pl-10 pr-4 py-2 bg-input border border-white/10 rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Categories */}
        <div className="space-y-1">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                activeCategory === category?.id
                  ? 'bg-primary/20 text-primary border border-primary/30' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span>{category?.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Components List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 component-palette">
        {filteredComponents?.length > 0 ? (
          filteredComponents?.map((component) => (
            <div
              key={component?.id}
              draggable
              onDragStart={(e) => handleDragStart(e, component)}
              onDragEnd={handleDragEnd}
              className={`group cursor-grab active:cursor-grabbing p-3 rounded-lg glassmorphic hover:bg-white/10 transition-all duration-200 border border-white/5 hover:border-white/20 ${
                draggedComponent?.id === component?.id ? 'ring-2 ring-primary/50 bg-primary/10' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${component?.color} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200`}>
                  <Icon name={component?.icon} size={20} color="white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground text-sm mb-1 group-hover:text-primary transition-colors">
                    {component?.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {component?.description}
                  </p>
                </div>
              </div>
              
              {/* Drag Indicator */}
              <div className="mt-2 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="flex space-x-1">
                  <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                  <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                  <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Icon name="Search" size={32} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No components found</p>
            <p className="text-xs text-muted-foreground mt-1">Try adjusting your search</p>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        <div className="text-xs text-muted-foreground text-center">
          Drag components to canvas
        </div>
      </div>
    </div>
  );
};

export default ComponentPalette;