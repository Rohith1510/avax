import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Icon from '../../../components/AppIcon';

gsap?.registerPlugin(ScrollTrigger);

const FeaturesSection = () => {
  const sectionRef = useRef(null);
  const featureRefs = useRef([]);
  const networkVisualizationRef = useRef(null);

  useEffect(() => {
    // Animate feature cards
    featureRefs?.current?.forEach((feature, index) => {
      if (feature) {
        gsap?.fromTo(feature,
          { opacity: 0, y: 50, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: feature,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });

    // Animate network visualization
    if (networkVisualizationRef?.current) {
      const nodes = networkVisualizationRef?.current?.querySelectorAll('.network-node');
      const connections = networkVisualizationRef?.current?.querySelectorAll('.network-connection');

      // Animate connections first
      gsap?.fromTo(connections,
        { opacity: 0, scale: 0 },
        {
          opacity: 0.6,
          scale: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: networkVisualizationRef?.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Then animate nodes
      gsap?.fromTo(nodes,
        { opacity: 0, scale: 0 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: networkVisualizationRef?.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Continuous pulse animation for nodes
      gsap?.to(nodes, {
        scale: 1.1,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.2
      });
    }
  }, []);

  const addToFeatureRefs = (el) => {
    if (el && !featureRefs?.current?.includes(el)) {
      featureRefs?.current?.push(el);
    }
  };

  const featuresData = [
    {
      icon: "Blocks",
      title: "Visual Subnet Builder",
      description: "Drag-and-drop interface with pre-built components for validators, VMs, and network configuration",
      features: ["EVM & Custom VM Support", "Validator Management", "Tokenomics Configuration"]
    },
    {
      icon: "Rocket",
      title: "One-Click Deployment",
      description: "Deploy to Avalanche testnet instantly or schedule mainnet deployment with automated infrastructure",
      features: ["Testnet Ready", "Mainnet Scheduling", "Automated Setup"]
    },
    {
      icon: "Activity",
      title: "Real-time Monitoring",
      description: "Live dashboard showing network health, validator status, and performance metrics",
      features: ["Live Metrics", "Health Indicators", "Performance Analytics"]
    },
    {
      icon: "Library",
      title: "Template Library",
      description: "Pre-configured templates for common use cases like DeFi, Gaming, and Enterprise subnets",
      features: ["DeFi Templates", "Gaming Optimized", "Enterprise Ready"]
    },
    {
      icon: "Shield",
      title: "Security First",
      description: "Built-in validation, security checks, and best practices enforcement for production deployments",
      features: ["Configuration Validation", "Security Audits", "Best Practices"]
    },
    {
      icon: "Users",
      title: "Team Collaboration",
      description: "Share configurations, collaborate on subnet designs, and manage team permissions",
      features: ["Team Workspaces", "Permission Management", "Shared Templates"]
    }
  ];

  return (
    <section id="features" ref={sectionRef} className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Everything You Need to
            <span className="block text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text">
              Build Subnets
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive tools and features designed to make subnet creation accessible to everyone
          </p>
        </div>

        {/* Network Visualization */}
        <div className="mb-20">
          <div 
            ref={networkVisualizationRef}
            className="relative h-64 glassmorphic rounded-2xl border border-white/10 overflow-hidden"
          >
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-10">
              <div className="w-full h-full" style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                `,
                backgroundSize: '20px 20px'
              }}></div>
            </div>

            {/* Network Nodes */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Central Node */}
              <div className="network-node absolute w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                <Icon name="Zap" size={24} className="text-white" />
              </div>

              {/* Validator Nodes */}
              {[...Array(6)]?.map((_, index) => {
                const angle = (index * 60) * (Math.PI / 180);
                const radius = 80;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                
                return (
                  <div
                    key={index}
                    className="network-node absolute w-12 h-12 bg-secondary rounded-full flex items-center justify-center"
                    style={{
                      transform: `translate(${x}px, ${y}px)`
                    }}
                  >
                    <Icon name="Server" size={16} className="text-white" />
                  </div>
                );
              })}

              {/* Connection Lines */}
              {[...Array(6)]?.map((_, index) => {
                const angle = (index * 60) * (Math.PI / 180);
                const length = 80;
                
                return (
                  <div
                    key={index}
                    className="network-connection absolute w-px h-20 bg-gradient-to-t from-primary to-secondary origin-bottom"
                    style={{
                      transform: `rotate(${index * 60}deg)`,
                      transformOrigin: 'bottom center'
                    }}
                  ></div>
                );
              })}
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0">
              {[...Array(20)]?.map((_, index) => (
                <div
                  key={index}
                  className="absolute w-1 h-1 bg-accent rounded-full opacity-60"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData?.map((feature, index) => (
            <div
              key={index}
              ref={addToFeatureRefs}
              className="glassmorphic p-8 rounded-xl border border-white/10 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Icon name={feature?.icon} size={28} className="text-primary" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-4">
                {feature?.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {feature?.description}
              </p>
              
              <ul className="space-y-2">
                {feature?.features?.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-center space-x-2 text-sm">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;