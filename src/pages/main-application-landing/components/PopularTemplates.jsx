import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const PopularTemplates = () => {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);

  useEffect(() => {
    // Mock popular templates data
    const mockTemplates = [
      {
        id: 'defi-amm',
        name: 'DeFi AMM Suite',
        description: 'Complete automated market maker with liquidity pools, yield farming, and governance tokens.',
        category: 'DeFi',
        author: 'Avalanche Labs',
        downloads: 2150,
        rating: 4.9,
        complexity: 'intermediate',
        estimatedTime: '20 min',
        validators: 6,
        features: ['AMM', 'Yield Farming', 'Governance', 'Multi-token'],
        thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=240&fit=crop',
        isVerified: true,
        lastUpdated: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
      },
      {
        id: 'gaming-realtime',
        name: 'Real-time Gaming Chain',
        description: 'High-performance subnet optimized for real-time multiplayer games with sub-second finality.',
        category: 'Gaming',
        author: 'GameFi Collective',
        downloads: 1890,
        rating: 4.7,
        complexity: 'advanced',
        estimatedTime: '35 min',
        validators: 10,
        features: ['Low Latency', 'High TPS', 'Custom VM', 'Game State'],
        thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=240&fit=crop',
        isVerified: true,
        lastUpdated: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
      },
      {
        id: 'nft-marketplace',
        name: 'NFT Marketplace Pro',
        description: 'Full-featured NFT ecosystem with minting, trading, royalties, and creator tools.',
        category: 'NFT',
        author: 'Digital Arts DAO',
        downloads: 1650,
        rating: 4.8,
        complexity: 'intermediate',
        estimatedTime: '25 min',
        validators: 7,
        features: ['NFT Minting', 'Marketplace', 'Royalties', 'Auctions'],
        thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=240&fit=crop',
        isVerified: false,
        lastUpdated: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) // 5 days ago
      },
      {
        id: 'enterprise-private',
        name: 'Enterprise Private Network',
        description: 'Permissioned blockchain for enterprise with KYC/AML compliance and audit trails.',
        category: 'Enterprise',
        author: 'Enterprise Blockchain Solutions',
        downloads: 980,
        rating: 4.6,
        complexity: 'advanced',
        estimatedTime: '45 min',
        validators: 15,
        features: ['Permissioned', 'KYC/AML', 'Audit Trail', 'Compliance'],
        thumbnail: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=240&fit=crop',
        isVerified: true,
        lastUpdated: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 7 days ago
      }
    ];

    setTemplates(mockTemplates);
  }, []);

  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case 'defi':
        return 'bg-primary/20 text-primary';
      case 'gaming':
        return 'bg-accent/20 text-accent';
      case 'nft':
        return 'bg-secondary/20 text-secondary';
      case 'enterprise':
        return 'bg-warning/20 text-warning';
      default:
        return 'bg-muted/20 text-muted-foreground';
    }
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

  const handleTemplateSelect = (template) => {
    // Navigate to subnet builder with template pre-loaded
    navigate('/subnet-builder-interface', { 
      state: { templateId: template?.id, templateName: template?.name }
    });
  };

  const handleViewAllTemplates = () => {
    navigate('/template-library');
  };

  return (
    <div className="py-16 px-6 bg-muted/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Popular Templates
            </h2>
            <p className="text-muted-foreground">
              Start with proven configurations from the community
            </p>
          </div>
          <Button
            variant="outline"
            onClick={handleViewAllTemplates}
            iconName="Library"
            iconPosition="left"
          >
            View All Templates
          </Button>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {templates?.map((template) => (
            <div
              key={template?.id}
              className="group glassmorphic border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-105 cursor-pointer"
              onClick={() => handleTemplateSelect(template)}
            >
              {/* Thumbnail */}
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={template?.thumbnail}
                  alt={template?.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className={`px-2 py-1 rounded-md text-xs font-medium ${getCategoryColor(template?.category)}`}>
                    {template?.category}
                  </span>
                </div>

                {/* Verified Badge */}
                {template?.isVerified && (
                  <div className="absolute top-3 right-3">
                    <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center">
                      <Icon name="Check" size={14} color="white" />
                    </div>
                  </div>
                )}

                {/* Rating */}
                <div className="absolute bottom-3 right-3 flex items-center space-x-1 bg-black/50 rounded-md px-2 py-1">
                  <Icon name="Star" size={12} className="text-warning" />
                  <span className="text-xs text-white font-medium">{template?.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                {/* Title and Author */}
                <div className="mb-3">
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {template?.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">by {template?.author}</p>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {template?.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {template?.features?.slice(0, 3)?.map((feature) => (
                    <span
                      key={feature}
                      className="px-2 py-1 text-xs bg-primary/10 text-primary rounded"
                    >
                      {feature}
                    </span>
                  ))}
                  {template?.features?.length > 3 && (
                    <span className="px-2 py-1 text-xs bg-muted/20 text-muted-foreground rounded">
                      +{template?.features?.length - 3}
                    </span>
                  )}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <div className="flex items-center space-x-3">
                    <span className={getComplexityColor(template?.complexity)}>
                      {template?.complexity}
                    </span>
                    <span>{template?.estimatedTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Download" size={12} />
                    <span>{template?.downloads?.toLocaleString()}</span>
                  </div>
                </div>

                {/* Action */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div className="text-xs text-muted-foreground">
                    {template?.validators} validators
                  </div>
                  <div className="flex items-center text-primary group-hover:text-primary/80 transition-colors">
                    <span className="text-sm font-medium mr-1">Use Template</span>
                    <Icon name="ArrowRight" size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={handleViewAllTemplates}
            iconName="Plus"
            iconPosition="left"
          >
            Explore More Templates
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PopularTemplates;