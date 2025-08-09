import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import FeatureGrid from './components/FeatureGrid';
import RecentActivityCards from './components/RecentActivityCards';
import PopularTemplates from './components/PopularTemplates';
import AccountSidebar from './components/AccountSidebar';
import TemplateQuickAccess from '../../components/ui/TemplateQuickAccess';

const MainApplicationLanding = () => {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);

  const handleTemplateSelect = (template) => {
    // Handle template selection from quick access
    console.log('Template selected:', template);
    // This would typically navigate to the builder with the template pre-loaded
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Dashboard - Subnet Studio | Visual Blockchain Builder</title>
        <meta 
          name="description" 
          content="Your Subnet Studio dashboard. Create, deploy, and monitor Avalanche subnets with our visual drag-and-drop interface. Access templates, track deployments, and manage your blockchain projects." 
        />
        <meta name="keywords" content="avalanche, subnet, blockchain, dashboard, visual builder, drag drop, templates" />
        <meta property="og:title" content="Dashboard - Subnet Studio" />
        <meta property="og:description" content="Visual blockchain building dashboard for Avalanche subnets" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/main-application-landing" />
      </Helmet>
      {/* Fixed Header */}
      <Header />
      {/* Main Content */}
      <main className="pt-15">
        <div className="max-w-full">
          {/* Hero Section */}
          <section className="relative">
            <HeroSection />
          </section>

          {/* Feature Grid */}
          <section className="relative">
            <FeatureGrid />
          </section>

          {/* Main Content Area with Sidebar */}
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
              {/* Main Content */}
              <div className="xl:col-span-3 space-y-16">
                {/* Recent Activity */}
                <section>
                  <RecentActivityCards />
                </section>

                {/* Popular Templates */}
                <section>
                  <PopularTemplates />
                </section>
              </div>

              {/* Sidebar */}
              <div className="xl:col-span-1">
                <div className="sticky top-20">
                  <AccountSidebar />
                </div>
              </div>
            </div>
          </div>

          {/* Additional Features Section */}
          <section className="py-16 px-6 bg-muted/5">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                Ready to Build the Future?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of developers who are already building on Avalanche with Subnet Studio. 
                Create your first subnet in minutes, not hours.
              </p>
              
              <div className="flex flex-wrap justify-center gap-8 mb-12">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">15min</div>
                  <div className="text-sm text-muted-foreground">Average Setup Time</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary mb-1">Zero</div>
                  <div className="text-sm text-muted-foreground">CLI Commands</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent mb-1">100%</div>
                  <div className="text-sm text-muted-foreground">Visual Interface</div>
                </div>
              </div>

              <div className="glassmorphic border border-white/10 rounded-xl p-8">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="text-left">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Need Help Getting Started?
                    </h3>
                    <p className="text-muted-foreground">
                      Check out our documentation and video tutorials to master subnet creation.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                      View Documentation
                    </button>
                    <button className="px-6 py-2 border border-white/20 text-foreground rounded-lg hover:bg-white/5 transition-colors">
                      Watch Tutorials
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      {/* Template Quick Access FAB */}
      <TemplateQuickAccess onTemplateSelect={handleTemplateSelect} />
      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-white font-bold text-sm">SS</span>
                </div>
                <span className="text-lg font-semibold text-foreground">Subnet Studio</span>
              </div>
              <p className="text-muted-foreground mb-4 max-w-md">
                Democratizing blockchain development through visual subnet creation tools. 
                Build, deploy, and monitor Avalanche subnets without the complexity.
              </p>
              <div className="flex space-x-4">
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </button>
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  <span className="sr-only">GitHub</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </button>
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  <span className="sr-only">Discord</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">Product</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Templates</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Roadmap</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Tutorials</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Community</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © {new Date()?.getFullYear()} Subnet Studio. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainApplicationLanding;