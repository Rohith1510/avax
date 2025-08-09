import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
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
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          {/* Define your route here */}
          <Route path="/" element={<DeploymentDashboard />} />
          <Route path="/template-library" element={<TemplateLibrary />} />
          <Route path="/main-application-landing" element={<MainApplicationLanding />} />
          <Route path="/subnet-builder-interface" element={<SubnetBuilderInterface />} />
          <Route path="/initial-landing-page" element={<InitialLandingPage />} />
          <Route path="/deployment-dashboard" element={<DeploymentDashboard />} />
          <Route path="/monitoring-dashboard" element={<MonitoringDashboard />} />
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
