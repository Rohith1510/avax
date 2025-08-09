import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const FeatureGrid = () => {
  const navigate = useNavigate();

  const features = [
    {
      id: 'drag-drop',
      title: 'Drag & Drop Builder',
      description: 'Visual subnet configuration with intuitive block-based interface. Connect validators, configure tokenomics, and set governance rules without writing code.',
      icon: 'Blocks',
      color: 'from-primary to-primary/70',
      action: () => navigate('/subnet-builder-interface'),
      actionLabel: 'Start Building'
    },
    {
      id: 'monitoring',
      title: 'Real-time Monitoring',
      description: 'Track your subnet performance with live metrics, validator status, TPS monitoring, and comprehensive health indicators.',
      icon: 'Activity',
      color: 'from-accent to-accent/70',
      action: () => navigate('/monitoring-dashboard'),
      actionLabel: 'View Dashboard'
    },
    {
      id: 'templates',
      title: 'Template Library',
      description: 'Access pre-built configurations for DeFi, Gaming, NFT, and Enterprise use cases. Share and discover community templates.',
      icon: 'Library',
      color: 'from-secondary to-secondary/70',
      action: () => navigate('/template-library'),
      actionLabel: 'Browse Library'
    }
  ];

  return (
    <div className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Build
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful tools designed to make blockchain development accessible to everyone
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features?.map((feature) => (
            <div
              key={feature?.id}
              className="group glassmorphic border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105 cursor-pointer"
              onClick={feature?.action}
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${feature?.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={feature?.icon} size={32} color="white" />
              </div>

              {/* Content */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature?.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature?.description}
                </p>
              </div>

              {/* Action */}
              <div className="flex items-center text-primary group-hover:text-primary/80 transition-colors">
                <span className="text-sm font-medium mr-2">{feature?.actionLabel}</span>
                <Icon name="ArrowRight" size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureGrid;