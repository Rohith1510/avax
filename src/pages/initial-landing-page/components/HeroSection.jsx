import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = ({ onConnectWallet, isConnecting }) => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const floatingElementsRef = useRef([]);

  useEffect(() => {
    const tl = gsap?.timeline({ delay: 0.5 });
    
    // Animate hero elements
    tl?.fromTo(titleRef?.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    )?.fromTo(subtitleRef?.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.5"
    )?.fromTo(ctaRef?.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
      "-=0.3"
    );

    // Animate floating elements
    floatingElementsRef?.current?.forEach((el, index) => {
      if (el) {
        gsap?.fromTo(el,
          { opacity: 0, y: 100, rotation: -10 },
          { 
            opacity: 1, 
            y: 0, 
            rotation: 0, 
            duration: 1.2, 
            delay: 0.8 + (index * 0.2),
            ease: "power3.out"
          }
        );
        
        // Continuous floating animation
        gsap?.to(el, {
          y: -10,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.5
        });
      }
    });
  }, []);

  const addToFloatingRefs = (el) => {
    if (el && !floatingElementsRef?.current?.includes(el)) {
      floatingElementsRef?.current?.push(el);
    }
  };

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-accent/20 rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Main Hero Content */}
        <div className="mb-16">
          <h1 
            ref={titleRef}
            className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight"
          >
            Build Avalanche Subnets
            <span className="block text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
              Without Code
            </span>
          </h1>
          
          <p 
            ref={subtitleRef}
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Create, deploy, and monitor custom blockchain networks with our intuitive drag-and-drop interface. 
            No CLI commands, no complex configurations—just pure innovation.
          </p>
          
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="default"
              size="xl"
              onClick={onConnectWallet}
              loading={isConnecting}
              iconName="Wallet"
              iconPosition="left"
              iconSize={20}
              className="px-8 py-4 text-lg font-semibold"
            >
              {isConnecting ? 'Connecting...' : 'Connect Wallet to Start'}
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              iconName="ArrowDown"
              iconPosition="right"
              iconSize={18}
              className="px-6 py-3"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Floating Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div 
            ref={addToFloatingRefs}
            className="glassmorphic p-6 rounded-xl border border-white/10 hover:border-primary/30 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Icon name="Blocks" size={24} className="text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Visual Builder</h3>
            <p className="text-muted-foreground text-sm">
              Drag-and-drop interface for configuring validators, tokenomics, and governance
            </p>
          </div>

          <div 
            ref={addToFloatingRefs}
            className="glassmorphic p-6 rounded-xl border border-white/10 hover:border-secondary/30 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Icon name="Rocket" size={24} className="text-secondary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">One-Click Deploy</h3>
            <p className="text-muted-foreground text-sm">
              Deploy to testnet instantly or schedule mainnet deployment with confidence
            </p>
          </div>

          <div 
            ref={addToFloatingRefs}
            className="glassmorphic p-6 rounded-xl border border-white/10 hover:border-accent/30 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Icon name="Activity" size={24} className="text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Real-time Monitor</h3>
            <p className="text-muted-foreground text-sm">
              Track performance, validators, and network health with live dashboards
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;