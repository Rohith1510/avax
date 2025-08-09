import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const TemplateFilters = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedComplexity,
  onComplexityChange,
  selectedSort,
  onSortChange,
  onClearFilters,
  className = ''
}) => {
  const categories = [
    { value: 'all', label: 'All Categories', icon: 'Grid3X3' },
    { value: 'defi', label: 'DeFi', icon: 'Coins' },
    { value: 'gaming', label: 'Gaming', icon: 'Gamepad2' },
    { value: 'nft', label: 'NFT', icon: 'Image' },
    { value: 'enterprise', label: 'Enterprise', icon: 'Building' },
    { value: 'dao', label: 'DAO', icon: 'Users' },
    { value: 'infrastructure', label: 'Infrastructure', icon: 'Server' }
  ];

  const complexityOptions = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const sortOptions = [
    { value: 'popularity', label: 'Most Popular' },
    { value: 'recent', label: 'Recently Added' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'downloads', label: 'Most Downloaded' },
    { value: 'name', label: 'Name (A-Z)' }
  ];

  const hasActiveFilters = selectedCategory !== 'all' || selectedComplexity !== 'all' || searchQuery?.length > 0;

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Search */}
      <div>
        <Input
          type="search"
          placeholder="Search templates..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e?.target?.value)}
          className="w-full"
        />
      </div>
      {/* Quick Categories */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Categories</h3>
        <div className="space-y-1">
          {categories?.map((category) => (
            <button
              key={category?.value}
              onClick={() => onCategoryChange(category?.value)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                selectedCategory === category?.value
                  ? 'bg-primary/20 text-primary border border-primary/30' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span className="flex-1 text-left">{category?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Complexity Filter */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Complexity</h3>
        <Select
          options={complexityOptions}
          value={selectedComplexity}
          onChange={onComplexityChange}
          placeholder="Select complexity"
        />
      </div>
      {/* Sort Options */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Sort By</h3>
        <Select
          options={sortOptions}
          value={selectedSort}
          onChange={onSortChange}
          placeholder="Sort templates"
        />
      </div>
      {/* Featured Filters */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Featured</h3>
        <div className="space-y-2">
          <button
            onClick={() => onCategoryChange('official')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
              selectedCategory === 'official' ?'bg-primary/20 text-primary border border-primary/30' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
            }`}
          >
            <Icon name="Shield" size={16} />
            <span className="flex-1 text-left">Official Templates</span>
          </button>
          
          <button
            onClick={() => onCategoryChange('community')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
              selectedCategory === 'community' ?'bg-primary/20 text-primary border border-primary/30' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
            }`}
          >
            <Icon name="Users" size={16} />
            <span className="flex-1 text-left">Community Favorites</span>
          </button>
        </div>
      </div>
      {/* Clear Filters */}
      {hasActiveFilters && (
        <div className="pt-4 border-t border-white/10">
          <Button
            variant="outline"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
            iconSize={14}
            fullWidth
          >
            Clear All Filters
          </Button>
        </div>
      )}
      {/* Quick Stats */}
      <div className="pt-4 border-t border-white/10">
        <h3 className="text-sm font-medium text-foreground mb-3">Quick Stats</h3>
        <div className="space-y-2 text-xs text-muted-foreground">
          <div className="flex justify-between">
            <span>Total Templates</span>
            <span className="text-foreground font-medium">247</span>
          </div>
          <div className="flex justify-between">
            <span>Official</span>
            <span className="text-foreground font-medium">18</span>
          </div>
          <div className="flex justify-between">
            <span>Community</span>
            <span className="text-foreground font-medium">229</span>
          </div>
          <div className="flex justify-between">
            <span>This Week</span>
            <span className="text-foreground font-medium">12</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateFilters;