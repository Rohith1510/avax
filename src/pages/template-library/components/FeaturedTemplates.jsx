import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedTemplates = ({ templates, onLoadInBuilder, onViewDetails, className = '' }) => {
  const featuredTemplates = templates?.filter(template => template?.isFeatured || template?.isOfficial)?.slice(0, 3);

  if (featuredTemplates?.length === 0) return null;

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'defi':
        return 'Coins';
      case 'gaming':
        return 'Gamepad2';
      case 'nft':
        return 'Image';
      case 'enterprise':
        return 'Building';
      default:
        return 'Grid3X3';
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Featured Templates</h2>
          <p className="text-sm text-muted-foreground">Curated templates from the Avalanche team and community</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="ArrowRight"
          iconPosition="right"
          iconSize={14}
        >
          View All
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredTemplates?.map((template) => (
          <div
            key={template?.id}
            className="group relative glassmorphic border border-white/10 rounded-lg overflow-hidden hover:border-primary/30 transition-all duration-300 hover:scale-102"
          >
            {/* Featured Badge */}
            <div className="absolute top-3 left-3 z-10">
              <div className="flex items-center space-x-1 px-2 py-1 rounded-md bg-gradient-to-r from-primary to-secondary">
                <Icon name="Star" size={12} className="text-white" />
                <span className="text-xs font-medium text-white">
                  {template?.isOfficial ? 'Official' : 'Featured'}
                </span>
              </div>
            </div>

            {/* Template Image */}
            <div className="relative h-40 overflow-hidden bg-muted/20">
              <Image
                src={template?.previewImage || `https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=160&fit=crop&crop=center`}
                alt={`${template?.name} preview`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              {/* Category Icon */}
              <div className="absolute bottom-3 left-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Icon name={getCategoryIcon(template?.category)} size={16} className="text-white" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="font-semibold text-foreground mb-2 line-clamp-1">
                {template?.name}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {template?.description}
              </p>

              {/* Stats */}
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <Icon name="Download" size={12} />
                    <span>{template?.downloads}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={12} className="text-warning" />
                    <span>{template?.rating}</span>
                  </div>
                </div>
                <span className="capitalize text-primary">{template?.complexity}</span>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onViewDetails(template)}
                  iconName="Eye"
                  iconSize={14}
                  className="flex-1"
                >
                  Details
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onLoadInBuilder(template)}
                  iconName="Play"
                  iconSize={14}
                  className="flex-1"
                >
                  Use Template
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Call to Action */}
      <div className="text-center p-8 rounded-lg glassmorphic border border-white/10">
        <Icon name="Lightbulb" size={48} className="text-primary mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Create Your Own Template
        </h3>
        <p className="text-muted-foreground mb-4">
          Build a subnet configuration and share it with the community
        </p>
        <Button
          variant="primary"
          iconName="Plus"
          iconPosition="left"
          iconSize={16}
        >
          Start Building
        </Button>
      </div>
    </div>
  );
};

export default FeaturedTemplates;