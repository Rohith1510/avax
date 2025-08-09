import React from "react";
import { Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import TemplateLibrary from './pages/template-library';
import MainApplicationLanding from './pages/main-application-landing';
import SubnetBuilderInterface from './pages/subnet-builder-interface';
import InitialLandingPage from './pages/initial-landing-page';
import DeploymentDashboard from './pages/deployment-dashboard';
import MonitoringDashboard from './pages/monitoring-dashboard';

const Routes = () => {
  return (
    <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Initial landing page with wallet connection */}
        <Route path="/" element={<InitialLandingPage />} />
        
        {/* Main application routes (require wallet connection) */}
        <Route path="/app" element={<MainApplicationLanding />} />
        <Route path="/builder" element={<SubnetBuilderInterface />} />
        <Route path="/dashboard/:subnetId" element={<DeploymentDashboard />} />
        <Route path="/monitor/:subnetId" element={<MonitoringDashboard />} />
        <Route path="/templates" element={<TemplateLibrary />} />
        
        {/* Legacy routes for backward compatibility */}
        <Route path="/main-application-landing" element={<MainApplicationLanding />} />
        <Route path="/subnet-builder-interface" element={<SubnetBuilderInterface />} />
        <Route path="/initial-landing-page" element={<InitialLandingPage />} />
        <Route path="/deployment-dashboard" element={<DeploymentDashboard />} />
        <Route path="/monitoring-dashboard" element={<MonitoringDashboard />} />
        <Route path="/template-library" element={<TemplateLibrary />} />
        
        {/* 404 handler */}
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
    </ErrorBoundary>
  );
};

export default Routes;
