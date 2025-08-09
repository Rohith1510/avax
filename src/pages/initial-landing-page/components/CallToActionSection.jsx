import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

gsap?.registerPlugin(ScrollTrigger);

const CallToActionSection = ({ onConnectWallet, isConnecting }) => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef([]);

  useEffect(() => {
    // Animate main content
    gsap?.fromTo(contentRef?.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef?.current,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Animate stats
    statsRef?.current?.forEach((stat, index) => {
      if (stat) {
        gsap?.fromTo(stat,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: 0.5 + (index * 0.1),
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: sectionRef?.current,
              start: "top 70%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });
  }, []);

  const addToStatsRefs = (el) => {
    if (el && !statsRef?.current?.includes(el)) {
      statsRef?.current?.push(el);
    }
  };

  const statsData = [
    { number: "50+", label: "Templates Available", icon: "Library" },
    { number: "1000+", label: "Subnets Created", icon: "Network" },
    { number: "99.9%", label: "Uptime Guarantee", icon: "Shield" },
    { number: "24/7", label: "Support Available", icon: "HeadphonesIcon" }
  ];

  return (
    <section ref={sectionRef} className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto text-center">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-40 h-40 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-secondary rounded-full blur-3xl"></div>
        </div>

        <div ref={contentRef} className="relative z-10">
          {/* Main CTA Content */}
          <div className="glassmorphic p-12 rounded-2xl border border-white/10 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Build Your
              <span className="block text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
                First Subnet?
              </span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of developers who are already building the future of blockchain infrastructure with Subnet Studio.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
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
                {isConnecting ? 'Connecting Wallet...' : 'Connect Wallet & Start Building'}
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.open('https://docs.avax.network/subnets', '_blank')}
                iconName="ExternalLink"
                iconPosition="right"
                iconSize={18}
                className="px-6 py-3"
              >
                View Documentation
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-success" />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Zap" size={16} className="text-warning" />
                <span>Lightning Fast</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} className="text-primary" />
                <span>Community Driven</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {statsData?.map((stat, index) => (
              <div
                key={index}
                ref={addToStatsRefs}
                className="glassmorphic p-6 rounded-xl border border-white/10 text-center hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon name={stat?.icon} size={20} className="text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">
                  {stat?.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat?.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;