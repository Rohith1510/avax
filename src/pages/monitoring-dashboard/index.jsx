import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import KPICard from './components/KPICard';
import PerformanceChart from './components/PerformanceChart';
import SubnetSelector from './components/SubnetSelector';
import ActivityFeed from './components/ActivityFeed';
import ValidatorDetails from './components/ValidatorDetails';
import LogViewer from './components/LogViewer';

const MonitoringDashboard = () => {
  const navigate = useNavigate();
  const [selectedSubnet, setSelectedSubnet] = useState(null);
  const [refreshInterval, setRefreshInterval] = useState(30);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [alertsCount, setAlertsCount] = useState(0);
  const [viewMode, setViewMode] = useState('overview'); // overview, detailed, logs

  const [kpiData, setKpiData] = useState({
    blockHeight: { value: 2547891, change: 0.2, loading: false },
    validators: { value: 12, change: 0, loading: false },
    tps: { value: 156, change: 12.5, loading: false },
    health: { value: 98.7, change: -0.3, loading: false }
  });

  useEffect(() => {
    // Simulate real-time KPI updates
    const interval = setInterval(() => {
      if (!isRefreshing) {
        setKpiData(prev => ({
          blockHeight: {
            value: prev?.blockHeight?.value + Math.floor(Math.random() * 3) + 1,
            change: (Math.random() - 0.5) * 2,
            loading: false
          },
          validators: {
            value: prev?.validators?.value + (Math.random() > 0.95 ? (Math.random() > 0.5 ? 1 : -1) : 0),
            change: 0,
            loading: false
          },
          tps: {
            value: Math.floor(120 + Math.random() * 80),
            change: (Math.random() - 0.5) * 30,
            loading: false
          },
          health: {
            value: Math.max(95, Math.min(100, 98.7 + (Math.random() - 0.5) * 2)),
            change: (Math.random() - 0.5) * 2,
            loading: false
          }
        }));
      }
    }, refreshInterval * 1000);

    return () => clearInterval(interval);
  }, [refreshInterval, isRefreshing]);

  useEffect(() => {
    // Simulate alert monitoring
    const alertInterval = setInterval(() => {
      const newAlertsCount = Math.floor(Math.random() * 3);
      setAlertsCount(newAlertsCount);
    }, 60000);

    return () => clearInterval(alertInterval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setKpiData(prev => ({
      blockHeight: { ...prev?.blockHeight, loading: true },
      validators: { ...prev?.validators, loading: true },
      tps: { ...prev?.tps, loading: true },
      health: { ...prev?.health, loading: true }
    }));

    // Simulate refresh delay
    setTimeout(() => {
      setIsRefreshing(false);
    }, 2000);
  };

  const getHealthStatus = (value) => {
    if (value >= 98) return 'healthy';
    if (value >= 95) return 'warning';
    return 'critical';
  };

  const getTpsStatus = (value) => {
    if (value >= 150) return 'healthy';
    if (value >= 100) return 'warning';
    return 'critical';
  };

  const refreshIntervals = [
    { value: 10, label: '10s' },
    { value: 30, label: '30s' },
    { value: 60, label: '1m' },
    { value: 300, label: '5m' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div className="mb-4 lg:mb-0">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Monitoring Dashboard
              </h1>
              <p className="text-muted-foreground">
                Real-time subnet performance analytics and health monitoring
              </p>
            </div>

            <div className="flex items-center space-x-4">
              {/* Alerts Badge */}
              {alertsCount > 0 && (
                <div className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-warning/20 border border-warning/30">
                  <Icon name="AlertTriangle" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-warning">
                    {alertsCount} Alert{alertsCount > 1 ? 's' : ''}
                  </span>
                </div>
              )}

              {/* Refresh Controls */}
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Refresh:</span>
                {refreshIntervals?.map((interval) => (
                  <Button
                    key={interval?.value}
                    variant={refreshInterval === interval?.value ? "default" : "ghost"}
                    size="xs"
                    onClick={() => setRefreshInterval(interval?.value)}
                  >
                    {interval?.label}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRefresh}
                  loading={isRefreshing}
                  iconName="RefreshCw"
                  iconSize={16}
                >
                  Refresh
                </Button>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center space-x-1 p-1 rounded-lg bg-muted/20">
                {[
                  { mode: 'overview', icon: 'LayoutDashboard', label: 'Overview' },
                  { mode: 'detailed', icon: 'BarChart3', label: 'Detailed' },
                  { mode: 'logs', icon: 'FileText', label: 'Logs' }
                ]?.map((option) => (
                  <Button
                    key={option?.mode}
                    variant={viewMode === option?.mode ? "default" : "ghost"}
                    size="xs"
                    onClick={() => setViewMode(option?.mode)}
                    iconName={option?.icon}
                    iconSize={14}
                    title={option?.label}
                  >
                    <span className="hidden sm:inline">{option?.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Sidebar - Subnet Selection & Filters */}
            <div className="lg:col-span-1 space-y-6">
              <SubnetSelector 
                onSubnetChange={setSelectedSubnet}
                className="p-6 rounded-lg glassmorphic border border-white/10"
              />

              {/* Quick Actions */}
              <div className="p-6 rounded-lg glassmorphic border border-white/10 space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    onClick={() => navigate('/subnet-builder-interface')}
                    iconName="Settings"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Configure Subnet
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    onClick={() => navigate('/deployment-dashboard')}
                    iconName="Rocket"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Deploy Changes
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    onClick={() => navigate('/template-library')}
                    iconName="Library"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Save as Template
                  </Button>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              {viewMode === 'overview' && (
                <div className="space-y-6">
                  {/* KPI Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <KPICard
                      title="Current Block Height"
                      value={kpiData?.blockHeight?.value?.toLocaleString()}
                      change={kpiData?.blockHeight?.change}
                      changeType={kpiData?.blockHeight?.change > 0 ? 'positive' : 'negative'}
                      icon="Box"
                      status="healthy"
                      loading={kpiData?.blockHeight?.loading}
                    />
                    <KPICard
                      title="Active Validators"
                      value={kpiData?.validators?.value}
                      change={kpiData?.validators?.change}
                      changeType="neutral"
                      icon="Shield"
                      status="healthy"
                      loading={kpiData?.validators?.loading}
                    />
                    <KPICard
                      title="Transactions/Second"
                      value={kpiData?.tps?.value}
                      unit="TPS"
                      change={kpiData?.tps?.change}
                      changeType={kpiData?.tps?.change > 0 ? 'positive' : 'negative'}
                      icon="Zap"
                      status={getTpsStatus(kpiData?.tps?.value)}
                      loading={kpiData?.tps?.loading}
                    />
                    <KPICard
                      title="Network Health"
                      value={kpiData?.health?.value?.toFixed(1)}
                      unit="%"
                      change={kpiData?.health?.change}
                      changeType={kpiData?.health?.change > 0 ? 'positive' : 'negative'}
                      icon="Heart"
                      status={getHealthStatus(kpiData?.health?.value)}
                      loading={kpiData?.health?.loading}
                    />
                  </div>

                  {/* Performance Charts */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <PerformanceChart
                      title="Transaction Throughput"
                      type="tps"
                    />
                    <PerformanceChart
                      title="Block Production"
                      type="blocks"
                    />
                  </div>

                  {/* Activity Feed */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="p-6 rounded-lg glassmorphic border border-white/10">
                      <ActivityFeed />
                    </div>
                    <div className="p-6 rounded-lg glassmorphic border border-white/10">
                      <ValidatorDetails />
                    </div>
                  </div>
                </div>
              )}

              {viewMode === 'detailed' && (
                <div className="space-y-6">
                  {/* Detailed Charts */}
                  <div className="grid grid-cols-1 gap-6">
                    <PerformanceChart
                      title="Network Performance Overview"
                      type="area"
                    />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <PerformanceChart
                        title="Validator Activity"
                        type="validators"
                      />
                      <PerformanceChart
                        title="Transaction Volume"
                        type="tps"
                      />
                    </div>
                  </div>

                  {/* Detailed Validator Information */}
                  <div className="p-6 rounded-lg glassmorphic border border-white/10">
                    <ValidatorDetails />
                  </div>
                </div>
              )}

              {viewMode === 'logs' && (
                <div className="p-6 rounded-lg glassmorphic border border-white/10">
                  <LogViewer />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MonitoringDashboard;