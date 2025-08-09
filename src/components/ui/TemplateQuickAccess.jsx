import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const TemplateQuickAccess = ({ onTemplateSelect, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [filteredTemplates, setFilteredTemplates] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(false);

  const categories = [
    { id: 'all', label: 'All Templates', icon: 'Grid3X3' },
    { id: 'defi', label: 'DeFi', icon: 'Coins' },
    { id: 'gaming', label: 'Gaming', icon: 'Gamepad2' },
    { id: 'nft', label: 'NFT', icon: 'Image' },
    { id: 'enterprise', label: 'Enterprise', icon: 'Building' }
  ];

  useEffect(() => {
    // Mock template data
    const mockTemplates = [
      {
        id: 'defi-basic',
        name: 'Basic DeFi Subnet',
        description: 'Standard DeFi configuration with AMM and lending protocols',
        category: 'defi',
        complexity: 'beginner',
        estimatedTime: '15 min',
        validators: 5,
        features: ['AMM', 'Lending', 'Staking'],
        author: 'Avalanche Labs',
        downloads: 1250,
        rating: 4.8
      },
      {
        id: 'gaming-high-throughput',
        name: 'High-Throughput Gaming',
        description: 'Optimized for real-time gaming with low latency',
        category: 'gaming',
        complexity: 'intermediate',
        estimatedTime: '25 min',
        validators: 8,
        features: ['Low Latency', 'High TPS', 'Custom VM'],
        author: 'GameFi Studios',
        downloads: 890,
        rating: 4.6
      },
      {
        id: 'nft-marketplace',
        name: 'NFT Marketplace Subnet',
        description: 'Complete NFT ecosystem with marketplace functionality',
        category: 'nft',
        complexity: 'intermediate',
        estimatedTime: '20 min',
        validators: 6,
        features: ['NFT Minting', 'Marketplace', 'Royalties'],
        author: 'NFT Collective',
        downloads: 650,
        rating: 4.7
      },
      {
        id: 'enterprise-private',
        name: 'Enterprise Private Network',
        description: 'Permissioned network for enterprise applications',
        category: 'enterprise',
        complexity: 'advanced',
        estimatedTime: '35 min',
        validators: 12,
        features: ['Permissioned', 'KYC/AML', 'Compliance'],
        author: 'Enterprise Solutions',
        downloads: 320,
        rating: 4.9
      }
    ];

    setTemplates(mockTemplates);
    setFilteredTemplates(mockTemplates);
  }, []);

  useEffect(() => {
    let filtered = templates;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered?.filter(template => template?.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered?.filter(template =>
        template?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        template?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        template?.features?.some(feature => 
          feature?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        )
      );
    }

    setFilteredTemplates(filtered);
  }, [templates, selectedCategory, searchQuery]);

  const handleTemplateSelect = async (template) => {
    setLoading(true);
    
    // Simulate template loading
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (onTemplateSelect) {
      onTemplateSelect(template);
    }
    
    setLoading(false);
    setIsOpen(false);
  };

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'beginner':
        return 'text-success';
      case 'intermediate':
        return 'text-warning';
      case 'advanced':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg elevation-2 z-1000 ${className}`}
        variant="primary"
        size="icon"
        title="Quick Template Access"
      >
        <Icon name="Library" size={24} />
      </Button>
      {/* Template Browser Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-2000 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Modal Content */}
          <div className="relative w-full max-w-4xl max-h-[90vh] glassmorphic border border-white/10 rounded-lg overflow-hidden animate-slide-in">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  Template Library
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Choose a template to start building your subnet
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>

            {/* Search and Filters */}
            <div className="p-6 border-b border-white/10">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    type="search"
                    placeholder="Search templates..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    className="w-full"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto">
                  {categories?.map((category) => (
                    <Button
                      key={category?.id}
                      variant={selectedCategory === category?.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category?.id)}
                      iconName={category?.icon}
                      iconPosition="left"
                      iconSize={16}
                      className="whitespace-nowrap"
                    >
                      {category?.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Templates Grid */}
            <div className="p-6 overflow-y-auto max-h-96">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="flex items-center space-x-3">
                    <Icon name="Loader" size={20} className="animate-spin" />
                    <span className="text-muted-foreground">Loading template...</span>
                  </div>
                </div>
              ) : filteredTemplates?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredTemplates?.map((template) => (
                    <div
                      key={template?.id}
                      className="p-4 rounded-lg bg-muted/20 border border-white/5 hover:bg-muted/30 transition-all duration-200 cursor-pointer"
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-medium text-foreground mb-1">
                            {template?.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {template?.description}
                          </p>
                        </div>
                        <div className="flex items-center space-x-1 ml-3">
                          <Icon name="Star" size={14} className="text-warning" />
                          <span className="text-xs text-muted-foreground">
                            {template?.rating}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {template?.features?.map((feature) => (
                          <span
                            key={feature}
                            className="px-2 py-1 text-xs bg-primary/20 text-primary rounded"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          <span className={getComplexityColor(template?.complexity)}>
                            {template?.complexity}
                          </span>
                          <span>{template?.estimatedTime}</span>
                          <span>{template?.validators} validators</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Download" size={12} />
                          <span>{template?.downloads}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    No templates found
                  </h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search or filter criteria
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/10 bg-muted/10">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  {filteredTemplates?.length} template{filteredTemplates?.length !== 1 ? 's' : ''} available
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setIsOpen(false);
                    window.location.href = '/template-library';
                  }}
                  iconName="ExternalLink"
                  iconPosition="right"
                  iconSize={14}
                >
                  Browse All Templates
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TemplateQuickAccess;