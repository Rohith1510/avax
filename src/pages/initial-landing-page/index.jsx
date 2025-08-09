import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import ProblemSolutionSection from './components/ProblemSolutionSection';
import FeaturesSection from './components/FeaturesSection';
import CallToActionSection from './components/CallToActionSection';
import FooterSection from './components/FooterSection';

gsap?.registerPlugin(ScrollTrigger);

const InitialLandingPage = () => {
  const navigate = useNavigate();
  const [isConnecting, setIsConnecting] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);

  useEffect(() => {
    // Check if wallet is already connected
    const checkWalletConnection = async () => {
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          const accounts = await window.ethereum?.request({ method: 'eth_accounts' });
          if (accounts?.length > 0) {
            setWalletConnected(true);
            // Auto-redirect if already connected
            setTimeout(() => {
              navigate('/main-application-landing');
            }, 1000);
          }
        } catch (error) {
          console.error('Error checking wallet connection:', error);
        }
      }
    };

    checkWalletConnection();

    // Set up smooth scrolling
    gsap?.registerPlugin(ScrollTrigger);
    
    // Refresh ScrollTrigger on resize
    const handleResize = () => {
      ScrollTrigger?.refresh();
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger?.getAll()?.forEach(trigger => trigger?.kill());
    };
  }, [navigate]);

  const handleConnectWallet = async () => {
    if (walletConnected) {
      navigate('/main-application-landing');
      return;
    }

    setIsConnecting(true);

    try {
      if (typeof window !== 'undefined' && window.ethereum) {
        // Request account access
        const accounts = await window.ethereum?.request({
          method: 'eth_requestAccounts'
        });

        if (accounts?.length > 0) {
          setWalletConnected(true);
          
          // Show success animation
          gsap?.to('.wallet-success-indicator', {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.7)"
          });

          // Redirect after brief delay
          setTimeout(() => {
            navigate('/main-application-landing');
          }, 1500);
        }
      } else {
        // MetaMask not installed
        alert('Please install MetaMask to connect your wallet');
      }
    } catch (error) {
      console.error('Wallet connection failed:', error);
      
      // Show error message
      if (error?.code === 4001) {
        alert('Wallet connection was rejected. Please try again.');
      } else {
        alert('Failed to connect wallet. Please try again.');
      }
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Header */}
      <Header />

      {/* Wallet Success Indicator */}
      {walletConnected && (
        <div className="wallet-success-indicator fixed top-20 right-6 z-1010 opacity-0 scale-0">
          <div className="glassmorphic p-4 rounded-lg border border-success/30 bg-success/10">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-medium text-success">Wallet Connected!</div>
                <div className="text-xs text-muted-foreground">Redirecting to dashboard...</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="pt-15">
        {/* Hero Section */}
        <HeroSection 
          onConnectWallet={handleConnectWallet}
          isConnecting={isConnecting}
        />

        {/* Problem & Solution Section */}
        <ProblemSolutionSection />

        {/* Features Section */}
        <FeaturesSection />

        {/* Call to Action Section */}
        <CallToActionSection 
          onConnectWallet={handleConnectWallet}
          isConnecting={isConnecting}
        />

        {/* Footer Section */}
        <FooterSection />
      </main>

      {/* Loading Overlay */}
      {isConnecting && (
        <div className="fixed inset-0 z-2000 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="glassmorphic p-8 rounded-xl border border-white/10 text-center">
            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Connecting Wallet
            </h3>
            <p className="text-muted-foreground">
              Please confirm the connection in your wallet
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default InitialLandingPage;