import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const TemplateDetailModal = ({ template, isOpen, onClose, onLoadInBuilder, onFork, onSave, isSaved = false }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [reviewText, setReviewText] = useState('');
  const [userRating, setUserRating] = useState(0);

  if (!isOpen || !template) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Info' },
    { id: 'configuration', label: 'Configuration', icon: 'Settings' },
    { id: 'reviews', label: 'Reviews', icon: 'MessageSquare' },
    { id: 'deployment', label: 'Deployment', icon: 'Rocket' }
  ];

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

  const mockReviews = [
    {
      id: 1,
      author: "Alex Chen",
      rating: 5,
      date: "2025-01-05",
      comment: "Excellent template for DeFi projects. Easy to customize and deploy. The documentation is comprehensive and the configuration options are well thought out."
    },
    {
      id: 2,
      author: "Sarah Johnson",
      rating: 4,
      date: "2025-01-03",
      comment: "Great starting point for our gaming subnet. Had to make some adjustments for our specific use case, but overall very solid foundation."
    },
    {
      id: 3,
      author: "Mike Rodriguez",
      rating: 5,
      date: "2024-12-28",
      comment: "Perfect for enterprise deployment. The security configurations are exactly what we needed. Saved us weeks of development time."
    }
  ];

  const renderStars = (rating, interactive = false, onRate = null) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5]?.map((star) => (
          <button
            key={star}
            onClick={() => interactive && onRate && onRate(star)}
            className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
            disabled={!interactive}
          >
            <Icon
              name="Star"
              size={16}
              className={star <= rating ? 'text-warning' : 'text-muted-foreground'}
              fill={star <= rating ? 'currentColor' : 'none'}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-2000 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      {/* Modal Content */}
      <div className="relative w-full max-w-6xl max-h-[90vh] glassmorphic border border-white/10 rounded-lg overflow-hidden animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Icon name={getCategoryIcon(template?.category)} size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-foreground flex items-center space-x-2">
                <span>{template?.name}</span>
                {template?.isOfficial && (
                  <div className="flex items-center space-x-1 px-2 py-1 rounded-md bg-primary/20 text-primary text-xs">
                    <Icon name="Shield" size={12} />
                    <span>Official</span>
                  </div>
                )}
              </h2>
              <p className="text-muted-foreground">by {template?.author}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => onSave(template)}
              iconName="Heart"
              iconSize={16}
              className={isSaved ? 'text-warning border-warning' : ''}
            >
              {isSaved ? 'Saved' : 'Save'}
            </Button>
            <Button
              variant="secondary"
              onClick={() => onFork(template)}
              iconName="GitFork"
              iconPosition="left"
              iconSize={16}
            >
              Fork Template
            </Button>
            <Button
              variant="primary"
              onClick={() => onLoadInBuilder(template)}
              iconName="Play"
              iconPosition="left"
              iconSize={16}
            >
              Load in Builder
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
            >
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-6 py-3 text-sm font-medium transition-all duration-200 ${
                activeTab === tab?.id
                  ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Template Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Template Preview</h3>
                  <div className="rounded-lg overflow-hidden">
                    <Image
                      src={template?.previewImage || `https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=300&fit=crop&crop=center`}
                      alt={`${template?.name} preview`}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">Description</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {template?.description}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <span className="text-sm text-muted-foreground">Complexity</span>
                      <div className={`inline-flex px-3 py-1 rounded-md text-sm font-medium capitalize ${getComplexityColor(template?.complexity)}`}>
                        {template?.complexity}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <span className="text-sm text-muted-foreground">Category</span>
                      <div className="flex items-center space-x-2">
                        <Icon name={getCategoryIcon(template?.category)} size={16} className="text-primary" />
                        <span className="text-sm text-foreground capitalize">{template?.category}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Features</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {template?.features?.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2 p-3 rounded-lg bg-muted/20">
                      <Icon name="Check" size={16} className="text-success" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Statistics</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 rounded-lg bg-muted/20">
                    <div className="text-2xl font-bold text-foreground">{template?.downloads}</div>
                    <div className="text-sm text-muted-foreground">Downloads</div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-muted/20">
                    <div className="text-2xl font-bold text-foreground">{template?.rating}</div>
                    <div className="text-sm text-muted-foreground">Rating</div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-muted/20">
                    <div className="text-2xl font-bold text-foreground">{template?.validators}</div>
                    <div className="text-sm text-muted-foreground">Validators</div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-muted/20">
                    <div className="text-2xl font-bold text-foreground">{template?.estimatedTime}</div>
                    <div className="text-sm text-muted-foreground">Deploy Time</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'configuration' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Configuration Details</h3>
                <div className="bg-muted/20 rounded-lg p-4">
                  <pre className="text-sm text-foreground overflow-x-auto">
{`{
  "name": "${template?.name}",
  "vmType": "EVM",
  "validators": ${template?.validators},
  "tokenomics": {
    "initialSupply": "1000000000",
    "gasPrice": "25000000000"
  },
  "governance": {
    "votingPeriod": "7 days",
    "quorum": "10%"
  },
  "features": ${JSON.stringify(template?.features, null, 2)}
}`}
                  </pre>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Customization Options</h3>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-muted/20">
                    <h4 className="font-medium text-foreground mb-2">Validator Configuration</h4>
                    <p className="text-sm text-muted-foreground">Adjust the number of validators and their stake requirements</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/20">
                    <h4 className="font-medium text-foreground mb-2">Tokenomics Settings</h4>
                    <p className="text-sm text-muted-foreground">Configure initial supply, gas prices, and fee distribution</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/20">
                    <h4 className="font-medium text-foreground mb-2">Governance Parameters</h4>
                    <p className="text-sm text-muted-foreground">Set voting periods, quorum requirements, and proposal thresholds</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">User Reviews</h3>
                <div className="flex items-center space-x-2">
                  {renderStars(template?.rating)}
                  <span className="text-sm text-muted-foreground">({mockReviews?.length} reviews)</span>
                </div>
              </div>

              {/* Add Review */}
              <div className="p-4 rounded-lg bg-muted/20">
                <h4 className="font-medium text-foreground mb-3">Write a Review</h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Your Rating</label>
                    {renderStars(userRating, true, setUserRating)}
                  </div>
                  <Input
                    type="text"
                    placeholder="Share your experience with this template..."
                    value={reviewText}
                    onChange={(e) => setReviewText(e?.target?.value)}
                  />
                  <Button variant="primary" size="sm" disabled={!userRating || !reviewText?.trim()}>
                    Submit Review
                  </Button>
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                {mockReviews?.map((review) => (
                  <div key={review?.id} className="p-4 rounded-lg bg-muted/20">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                          <span className="text-xs font-medium text-white">
                            {review?.author?.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{review?.author}</div>
                          <div className="text-xs text-muted-foreground">{review?.date}</div>
                        </div>
                      </div>
                      {renderStars(review?.rating)}
                    </div>
                    <p className="text-sm text-muted-foreground">{review?.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'deployment' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Deployment Instructions</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-3 rounded-lg bg-muted/20">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-white">1</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Load Template</h4>
                      <p className="text-sm text-muted-foreground">Click "Load in Builder" to import this template into the subnet builder interface</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3 p-3 rounded-lg bg-muted/20">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-white">2</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Customize Configuration</h4>
                      <p className="text-sm text-muted-foreground">Modify validators, tokenomics, and governance settings to match your requirements</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3 p-3 rounded-lg bg-muted/20">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-white">3</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Deploy to Network</h4>
                      <p className="text-sm text-muted-foreground">Choose testnet or mainnet deployment and monitor progress in real-time</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Prerequisites</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Icon name="Check" size={16} className="text-success" />
                    <span className="text-sm text-foreground">MetaMask wallet connected</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Check" size={16} className="text-success" />
                    <span className="text-sm text-foreground">Sufficient AVAX balance for deployment</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Check" size={16} className="text-success" />
                    <span className="text-sm text-foreground">Network selection (Testnet/Mainnet)</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Estimated Costs</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-muted/20">
                    <h4 className="font-medium text-foreground mb-2">Testnet Deployment</h4>
                    <div className="text-2xl font-bold text-success">Free</div>
                    <p className="text-sm text-muted-foreground">Perfect for testing and development</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/20">
                    <h4 className="font-medium text-foreground mb-2">Mainnet Deployment</h4>
                    <div className="text-2xl font-bold text-foreground">~2.5 AVAX</div>
                    <p className="text-sm text-muted-foreground">Production-ready deployment</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TemplateDetailModal;