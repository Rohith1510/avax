import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import TemplateCard from './components/TemplateCard';
import TemplateFilters from './components/TemplateFilters';
import TemplateDetailModal from './components/TemplateDetailModal';
import FeaturedTemplates from './components/FeaturedTemplates';
import TemplateComparison from './components/TemplateComparison';

const TemplateLibrary = () => {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);
  const [filteredTemplates, setFilteredTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedComplexity, setSelectedComplexity] = useState('all');
  const [selectedSort, setSelectedSort] = useState('popularity');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [savedTemplates, setSavedTemplates] = useState(new Set());
  const [selectedForComparison, setSelectedForComparison] = useState([]);
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  useEffect(() => {
    // Mock template data
    const mockTemplates = [
      {
        id: 'defi-basic',
        name: 'Basic DeFi Subnet',
        description: 'A comprehensive DeFi subnet template with AMM, lending protocols, and yield farming capabilities. Perfect for launching decentralized finance applications on Avalanche.',
        category: 'defi',
        complexity: 'beginner',
        estimatedTime: '15 min',
        validators: 5,
        features: ['AMM', 'Lending', 'Staking', 'Yield Farming', 'Governance'],
        author: 'Avalanche Labs',
        downloads: 1250,
        rating: 4.8,
        isOfficial: true,
        isFeatured: true,
        previewImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=200&fit=crop&crop=center',
        createdAt: '2025-01-01'
      },
      {
        id: 'gaming-high-throughput',
        name: 'High-Throughput Gaming Subnet',
        description: 'Optimized gaming subnet with ultra-low latency and high transaction throughput. Designed for real-time multiplayer games and NFT gaming ecosystems.',
        category: 'gaming',
        complexity: 'intermediate',
        estimatedTime: '25 min',
        validators: 8,
        features: ['Low Latency', 'High TPS', 'Custom VM', 'NFT Support', 'Leaderboards'],
        author: 'GameFi Studios',
        downloads: 890,
        rating: 4.6,
        isOfficial: false,
        isFeatured: true,
        previewImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop&crop=center',
        createdAt: '2025-01-03'
      },
      {
        id: 'nft-marketplace',
        name: 'NFT Marketplace Subnet',
        description: 'Complete NFT ecosystem with marketplace functionality, royalty management, and creator tools. Includes minting, trading, and auction capabilities.',
        category: 'nft',
        complexity: 'intermediate',
        estimatedTime: '20 min',
        validators: 6,
        features: ['NFT Minting', 'Marketplace', 'Royalties', 'Auctions', 'Creator Tools'],
        author: 'NFT Collective',
        downloads: 650,
        rating: 4.7,
        isOfficial: false,
        isFeatured: false,
        previewImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=200&fit=crop&crop=center',
        createdAt: '2025-01-05'
      },
      {
        id: 'enterprise-private',
        name: 'Enterprise Private Network',
        description: 'Permissioned network designed for enterprise applications with KYC/AML compliance, advanced governance, and regulatory compliance features.',
        category: 'enterprise',
        complexity: 'advanced',
        estimatedTime: '35 min',
        validators: 12,
        features: ['Permissioned', 'KYC/AML', 'Compliance', 'Advanced Governance', 'Audit Trail'],
        author: 'Enterprise Solutions',
        downloads: 320,
        rating: 4.9,
        isOfficial: true,
        isFeatured: true,
        previewImage: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop&crop=center',
        createdAt: '2024-12-28'
      },
      {
        id: 'dao-governance',
        name: 'DAO Governance Subnet',
        description: 'Specialized subnet for decentralized autonomous organizations with advanced voting mechanisms, proposal systems, and treasury management.',
        category: 'dao',
        complexity: 'intermediate',
        estimatedTime: '30 min',
        validators: 7,
        features: ['Voting Systems', 'Proposals', 'Treasury', 'Delegation', 'Multi-sig'],
        author: 'DAO Builders',
        downloads: 445,
        rating: 4.5,
        isOfficial: false,
        isFeatured: false,
        previewImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=200&fit=crop&crop=center',
        createdAt: '2025-01-02'
      },
      {
        id: 'supply-chain',
        name: 'Supply Chain Tracking',
        description: 'Blockchain solution for supply chain transparency with product tracking, authenticity verification, and compliance monitoring.',
        category: 'enterprise',
        complexity: 'advanced',
        estimatedTime: '40 min',
        validators: 10,
        features: ['Product Tracking', 'Authenticity', 'Compliance', 'IoT Integration', 'Analytics'],
        author: 'Supply Chain Labs',
        downloads: 278,
        rating: 4.4,
        isOfficial: false,
        isFeatured: false,
        previewImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=200&fit=crop&crop=center',
        createdAt: '2024-12-30'
      },
      {
        id: 'social-media',
        name: 'Decentralized Social Network',
        description: 'Web3 social media platform with content monetization, creator rewards, and decentralized moderation systems.',
        category: 'social',
        complexity: 'intermediate',
        estimatedTime: '28 min',
        validators: 9,
        features: ['Content Monetization', 'Creator Rewards', 'Moderation', 'Social Tokens', 'Privacy'],
        author: 'Social3 Team',
        downloads: 567,
        rating: 4.3,
        isOfficial: false,
        isFeatured: false,
        previewImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=200&fit=crop&crop=center',
        createdAt: '2025-01-04'
      },
      {
        id: 'identity-verification',
        name: 'Digital Identity Subnet',
        description: 'Self-sovereign identity solution with verifiable credentials, privacy-preserving authentication, and identity management.',
        category: 'identity',
        complexity: 'advanced',
        estimatedTime: '45 min',
        validators: 11,
        features: ['Verifiable Credentials', 'Privacy', 'Authentication', 'Identity Management', 'Zero-Knowledge'],
        author: 'Identity Labs',
        downloads: 189,
        rating: 4.6,
        isOfficial: false,
        isFeatured: false,
        previewImage: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=400&h=200&fit=crop&crop=center',
        createdAt: '2024-12-25'
      }
    ];

    setTemplates(mockTemplates);
    setFilteredTemplates(mockTemplates);
    setLoading(false);

    // Load saved templates from localStorage
    const saved = localStorage.getItem('savedTemplates');
    if (saved) {
      setSavedTemplates(new Set(JSON.parse(saved)));
    }
  }, []);

  useEffect(() => {
    let filtered = [...templates];

    // Filter by category
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'official') {
        filtered = filtered?.filter(template => template?.isOfficial);
      } else if (selectedCategory === 'community') {
        filtered = filtered?.filter(template => !template?.isOfficial);
      } else {
        filtered = filtered?.filter(template => template?.category === selectedCategory);
      }
    }

    // Filter by complexity
    if (selectedComplexity !== 'all') {
      filtered = filtered?.filter(template => template?.complexity === selectedComplexity);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered?.filter(template =>
        template?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        template?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        template?.author?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        template?.features?.some(feature => 
          feature?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        )
      );
    }

    // Sort templates
    filtered?.sort((a, b) => {
      switch (selectedSort) {
        case 'popularity':
          return b?.downloads - a?.downloads;
        case 'recent':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'rating':
          return b?.rating - a?.rating;
        case 'downloads':
          return b?.downloads - a?.downloads;
        case 'name':
          return a?.name?.localeCompare(b?.name);
        default:
          return 0;
      }
    });

    setFilteredTemplates(filtered);
  }, [templates, selectedCategory, selectedComplexity, searchQuery, selectedSort]);

  const handleLoadInBuilder = (template) => {
    // Store selected template in localStorage for the builder
    localStorage.setItem('selectedTemplate', JSON.stringify(template));
    navigate('/subnet-builder-interface');
  };

  const handleViewDetails = (template) => {
    setSelectedTemplate(template);
    setIsDetailModalOpen(true);
  };

  const handleSaveTemplate = (template) => {
    const newSavedTemplates = new Set(savedTemplates);
    if (newSavedTemplates?.has(template?.id)) {
      newSavedTemplates?.delete(template?.id);
    } else {
      newSavedTemplates?.add(template?.id);
    }
    setSavedTemplates(newSavedTemplates);
    localStorage.setItem('savedTemplates', JSON.stringify([...newSavedTemplates]));
  };

  const handleForkTemplate = (template) => {
    // Create a copy of the template for customization
    const forkedTemplate = {
      ...template,
      id: `${template?.id}-fork-${Date.now()}`,
      name: `${template?.name} (Fork)`,
      author: 'You',
      isOfficial: false,
      isFeatured: false
    };
    localStorage.setItem('selectedTemplate', JSON.stringify(forkedTemplate));
    navigate('/subnet-builder-interface');
  };

  const handleToggleComparison = (templateId) => {
    setSelectedForComparison(prev => {
      if (prev?.includes(templateId)) {
        return prev?.filter(id => id !== templateId);
      } else if (prev?.length < 5) {
        return [...prev, templateId];
      }
      return prev;
    });
  };

  const handleClearComparison = () => {
    setSelectedForComparison([]);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedComplexity('all');
    setSelectedSort('popularity');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <div className="flex items-center space-x-3">
            <Icon name="Loader" size={24} className="animate-spin text-primary" />
            <span className="text-muted-foreground">Loading templates...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        {/* Hero Section */}
        <div className="px-6 py-12 border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-foreground mb-4">
                Template Library
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Discover, customize, and deploy subnet configurations from our curated collection of templates. 
                Start with proven architectures and adapt them to your needs.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{templates?.length}</div>
                <div className="text-sm text-muted-foreground">Total Templates</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {templates?.filter(t => t?.isOfficial)?.length}
                </div>
                <div className="text-sm text-muted-foreground">Official</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {templates?.reduce((sum, t) => sum + t?.downloads, 0)}
                </div>
                <div className="text-sm text-muted-foreground">Downloads</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {Math.round(templates?.reduce((sum, t) => sum + t?.rating, 0) / templates?.length * 10) / 10}
                </div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Templates */}
        <div className="px-6 py-12 border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <FeaturedTemplates
              templates={templates}
              onLoadInBuilder={handleLoadInBuilder}
              onViewDetails={handleViewDetails}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="px-6 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filters - Desktop */}
              <div className="hidden lg:block w-80 flex-shrink-0">
                <div className="sticky top-24">
                  <TemplateFilters
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                    selectedComplexity={selectedComplexity}
                    onComplexityChange={setSelectedComplexity}
                    selectedSort={selectedSort}
                    onSortChange={setSelectedSort}
                    onClearFilters={handleClearFilters}
                  />
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1">
                {/* Mobile Filters Toggle */}
                <div className="lg:hidden mb-6">
                  <Button
                    variant="outline"
                    onClick={() => setIsMobileFiltersOpen(true)}
                    iconName="Filter"
                    iconPosition="left"
                    iconSize={16}
                    fullWidth
                  >
                    Filters & Search
                  </Button>
                </div>

                {/* Results Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">
                      {searchQuery ? `Search Results for "${searchQuery}"` : 'All Templates'}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {filteredTemplates?.length} template{filteredTemplates?.length !== 1 ? 's' : ''} found
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                      iconName="Grid3X3"
                      iconSize={16}
                    />
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                      iconName="List"
                      iconSize={16}
                    />
                  </div>
                </div>

                {/* Templates Grid/List */}
                {filteredTemplates?.length > 0 ? (
                  <div className={viewMode === 'grid' ?'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' :'space-y-4'
                  }>
                    {filteredTemplates?.map((template) => (
                      <div key={template?.id} className="relative">
                        <TemplateCard
                          template={template}
                          onLoadInBuilder={handleLoadInBuilder}
                          onViewDetails={handleViewDetails}
                          onSave={handleSaveTemplate}
                          onFork={handleForkTemplate}
                          isSaved={savedTemplates?.has(template?.id)}
                        />
                        
                        {/* Comparison Checkbox */}
                        <div className="absolute top-3 right-3">
                          <button
                            onClick={() => handleToggleComparison(template?.id)}
                            className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
                              selectedForComparison?.includes(template?.id)
                                ? 'bg-primary border-primary' :'border-white/30 hover:border-primary/50'
                            }`}
                            title="Add to comparison"
                          >
                            {selectedForComparison?.includes(template?.id) && (
                              <Icon name="Check" size={14} className="text-white" />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <Icon name="Search" size={64} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      No templates found
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Try adjusting your search criteria or browse our featured templates
                    </p>
                    <Button
                      variant="outline"
                      onClick={handleClearFilters}
                      iconName="RotateCcw"
                      iconPosition="left"
                      iconSize={16}
                    >
                      Clear Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Filters Modal */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-2000 lg:hidden">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMobileFiltersOpen(false)}
          ></div>
          <div className="absolute inset-y-0 left-0 w-80 glassmorphic border-r border-white/10 p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Filters</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileFiltersOpen(false)}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
            <TemplateFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedComplexity={selectedComplexity}
              onComplexityChange={setSelectedComplexity}
              selectedSort={selectedSort}
              onSortChange={setSelectedSort}
              onClearFilters={handleClearFilters}
            />
          </div>
        </div>
      )}
      {/* Template Detail Modal */}
      <TemplateDetailModal
        template={selectedTemplate}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        onLoadInBuilder={handleLoadInBuilder}
        onFork={handleForkTemplate}
        onSave={handleSaveTemplate}
        isSaved={selectedTemplate && savedTemplates?.has(selectedTemplate?.id)}
      />
      {/* Template Comparison */}
      <TemplateComparison
        templates={templates}
        selectedTemplates={selectedForComparison}
        onToggleTemplate={handleToggleComparison}
        onClearComparison={handleClearComparison}
      />
    </div>
  );
};

export default TemplateLibrary;