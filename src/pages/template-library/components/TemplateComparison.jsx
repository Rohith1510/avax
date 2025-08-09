import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TemplateComparison = ({ templates, selectedTemplates, onToggleTemplate, onClearComparison, className = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (selectedTemplates?.length === 0) return null;

  const comparisonData = selectedTemplates?.map(templateId => 
    templates?.find(t => t?.id === templateId)
  )?.filter(Boolean);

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

  const comparisonFields = [
    { key: 'category', label: 'Category', icon: 'Tag' },
    { key: 'complexity', label: 'Complexity', icon: 'BarChart3' },
    { key: 'validators', label: 'Validators', icon: 'Users' },
    { key: 'estimatedTime', label: 'Deploy Time', icon: 'Clock' },
    { key: 'rating', label: 'Rating', icon: 'Star' },
    { key: 'downloads', label: 'Downloads', icon: 'Download' }
  ];

  return (
    <>
      {/* Floating Comparison Bar */}
      <div className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 z-1000 ${className}`}>
        <div className="glassmorphic border border-white/10 rounded-lg p-4 shadow-lg elevation-2">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="GitCompare" size={20} className="text-primary" />
              <span className="text-sm font-medium text-foreground">
                Compare Templates ({selectedTemplates?.length})
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              {comparisonData?.slice(0, 3)?.map((template) => (
                <div
                  key={template?.id}
                  className="flex items-center space-x-1 px-2 py-1 rounded bg-primary/20 text-primary text-xs"
                >
                  <span>{template?.name?.slice(0, 15)}...</span>
                  <button
                    onClick={() => onToggleTemplate(template?.id)}
                    className="hover:text-primary/70"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </div>
              ))}
              {selectedTemplates?.length > 3 && (
                <span className="text-xs text-muted-foreground">
                  +{selectedTemplates?.length - 3} more
                </span>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsExpanded(true)}
                iconName="Eye"
                iconSize={14}
                disabled={selectedTemplates?.length < 2}
              >
                Compare
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearComparison}
                iconName="X"
                iconSize={14}
              >
                Clear
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Comparison Modal */}
      {isExpanded && (
        <div className="fixed inset-0 z-2000 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsExpanded(false)}
          ></div>

          {/* Modal Content */}
          <div className="relative w-full max-w-6xl max-h-[90vh] glassmorphic border border-white/10 rounded-lg overflow-hidden animate-slide-in">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Template Comparison</h2>
                <p className="text-sm text-muted-foreground">
                  Compare {comparisonData?.length} selected templates side by side
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsExpanded(false)}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>

            {/* Comparison Table */}
            <div className="p-6 overflow-x-auto">
              <div className="min-w-full">
                <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${comparisonData?.length}, 1fr)` }}>
                  {/* Header Row */}
                  <div className="font-medium text-muted-foreground">Template</div>
                  {comparisonData?.map((template) => (
                    <div key={template?.id} className="text-center">
                      <div className="p-4 rounded-lg bg-muted/20">
                        <h3 className="font-semibold text-foreground mb-2">{template?.name}</h3>
                        <p className="text-xs text-muted-foreground mb-3">by {template?.author}</p>
                        <div className="flex justify-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onToggleTemplate(template?.id)}
                            iconName="X"
                            iconSize={12}
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Comparison Rows */}
                  {comparisonFields?.map((field) => (
                    <React.Fragment key={field?.key}>
                      <div className="flex items-center space-x-2 py-3 border-t border-white/10">
                        <Icon name={field?.icon} size={16} className="text-muted-foreground" />
                        <span className="font-medium text-foreground">{field?.label}</span>
                      </div>
                      {comparisonData?.map((template) => (
                        <div key={`${template?.id}-${field?.key}`} className="py-3 border-t border-white/10 text-center">
                          <span className={`${field?.key === 'complexity' ? getComplexityColor(template?.[field?.key]) : 'text-foreground'} ${field?.key === 'complexity' ? 'capitalize' : ''}`}>
                            {field?.key === 'rating' && (
                              <div className="flex items-center justify-center space-x-1">
                                <Icon name="Star" size={14} className="text-warning" />
                                <span>{template?.[field?.key]}</span>
                              </div>
                            )}
                            {field?.key !== 'rating' && template?.[field?.key]}
                          </span>
                        </div>
                      ))}
                    </React.Fragment>
                  ))}

                  {/* Features Row */}
                  <div className="flex items-center space-x-2 py-3 border-t border-white/10">
                    <Icon name="List" size={16} className="text-muted-foreground" />
                    <span className="font-medium text-foreground">Features</span>
                  </div>
                  {comparisonData?.map((template) => (
                    <div key={`${template?.id}-features`} className="py-3 border-t border-white/10">
                      <div className="space-y-1">
                        {template?.features?.slice(0, 4)?.map((feature) => (
                          <div key={feature} className="flex items-center space-x-1">
                            <Icon name="Check" size={12} className="text-success" />
                            <span className="text-xs text-foreground">{feature}</span>
                          </div>
                        ))}
                        {template?.features?.length > 4 && (
                          <span className="text-xs text-muted-foreground">
                            +{template?.features?.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Actions Row */}
                  <div className="py-3 border-t border-white/10"></div>
                  {comparisonData?.map((template) => (
                    <div key={`${template?.id}-actions`} className="py-3 border-t border-white/10">
                      <div className="space-y-2">
                        <Button
                          variant="primary"
                          size="sm"
                          fullWidth
                          iconName="Play"
                          iconPosition="left"
                          iconSize={14}
                        >
                          Load in Builder
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          fullWidth
                          iconName="GitFork"
                          iconPosition="left"
                          iconSize={14}
                        >
                          Fork Template
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/10 bg-muted/10">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Select up to 5 templates for comparison
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onClearComparison}
                  >
                    Clear All
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsExpanded(false)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TemplateComparison;