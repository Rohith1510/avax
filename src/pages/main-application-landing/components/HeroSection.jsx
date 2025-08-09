import React from 'react';
import { useNavigate } from 'react-router-dom';

import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const navigate = useNavigate();

  const handleCreateSubnet = () => {
    navigate('/subnet-builder-interface');
  };

  return (
    <div className="text-center py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Hero Title */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Build Your Blockchain
            <span className="block text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
              Without Code
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Create, deploy, and monitor Avalanche subnets through our intuitive drag-and-drop interface. 
            No CLI commands, no complex configurations—just pure visual blockchain building.
          </p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">2,500+</div>
            <div className="text-sm text-muted-foreground">Subnets Created</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary mb-1">15min</div>
            <div className="text-sm text-muted-foreground">Average Deploy Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-1">99.9%</div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="mb-8">
          <Button
            variant="default"
            size="xl"
            onClick={handleCreateSubnet}
            iconName="Plus"
            iconPosition="left"
            iconSize={24}
            className="px-12 py-4 text-lg font-semibold shadow-lg elevation-2 hover:scale-105 transition-all duration-300"
          >
            Create Your First Subnet
          </Button>
        </div>

        {/* Secondary Actions */}
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate('/template-library')}
            iconName="Library"
            iconPosition="left"
            iconSize={20}
          >
            Browse Templates
          </Button>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => navigate('/monitoring-dashboard')}
            iconName="Activity"
            iconPosition="left"
            iconSize={20}
          >
            View Demo
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;