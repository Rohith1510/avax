import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TemplateCard = ({ template, onLoadInBuilder, onViewDetails, onSave, onFork, isSaved = false }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'beginner':
        return 'text-success bg-success/20';
      case 'intermediate':
        return 'text-warning bg-warning/20';
      case 'advanced':
        return 'text-error bg-error/20';
      default:
        return 'text-muted-foreground bg-muted/20';
    }
  };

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

  const formatNumber = (num) => {
    if (num >= 1000) {
      return `${(num / 1000)?.toFixed(1)}k`;
    }
    return num?.toString();
  };

  return (
    <div
      className="group relative glassmorphic border border-white/10 rounded-lg overflow-hidden hover:border-primary/30 transition-all duration-300 hover:scale-102"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Template Preview Image */}
      <div className="relative h-48 overflow-hidden bg-muted/20">
        <Image
          src={template?.previewImage || `https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=200&fit=crop&crop=center`}
          alt={`${template?.name} preview`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Overlay Actions */}
        <div className={`absolute inset-0 bg-black/60 flex items-center justify-center space-x-2 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(template)}
            iconName="Eye"
            iconPosition="left"
            iconSize={16}
            className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
          >
            View Details
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onLoadInBuilder(template)}
            iconName="Play"
            iconPosition="left"
            iconSize={16}
          >
            Load in Builder
          </Button>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <div className="flex items-center space-x-1 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm">
            <Icon name={getCategoryIcon(template?.category)} size={12} className="text-white" />
            <span className="text-xs font-medium text-white capitalize">
              {template?.category}
            </span>
          </div>
        </div>

        {/* Official Badge */}
        {template?.isOfficial && (
          <div className="absolute top-3 right-3">
            <div className="flex items-center space-x-1 px-2 py-1 rounded-md bg-primary/80 backdrop-blur-sm">
              <Icon name="Shield" size={12} className="text-white" />
              <span className="text-xs font-medium text-white">Official</span>
            </div>
          </div>
        )}

        {/* Complexity Badge */}
        <div className="absolute bottom-3 left-3">
          <div className={`px-2 py-1 rounded-md text-xs font-medium capitalize ${getComplexityColor(template?.complexity)}`}>
            {template?.complexity}
          </div>
        </div>
      </div>
      {/* Template Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-foreground text-lg leading-tight">
            {template?.name}
          </h3>
          <button
            onClick={() => onSave(template)}
            className={`p-1 rounded transition-colors ${isSaved ? 'text-warning' : 'text-muted-foreground hover:text-warning'}`}
            title={isSaved ? 'Remove from saved' : 'Save template'}
          >
            <Icon name={isSaved ? "Heart" : "Heart"} size={16} fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {template?.description}
        </p>

        {/* Features Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {template?.features?.slice(0, 3)?.map((feature) => (
            <span
              key={feature}
              className="px-2 py-1 text-xs bg-primary/20 text-primary rounded border border-primary/30"
            >
              {feature}
            </span>
          ))}
          {template?.features?.length > 3 && (
            <span className="px-2 py-1 text-xs bg-muted/20 text-muted-foreground rounded">
              +{template?.features?.length - 3} more
            </span>
          )}
        </div>

        {/* Template Stats */}
        <div className="grid grid-cols-2 gap-3 mb-3 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={12} />
            <span>{template?.validators} validators</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={12} />
            <span>{template?.estimatedTime}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Download" size={12} />
            <span>{formatNumber(template?.downloads)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={12} className="text-warning" />
            <span>{template?.rating}</span>
          </div>
        </div>

        {/* Author Info */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-xs font-medium text-white">
                {template?.author?.charAt(0)}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">{template?.author}</span>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFork(template)}
            iconName="GitFork"
            iconSize={14}
            className="text-xs"
          >
            Fork
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;