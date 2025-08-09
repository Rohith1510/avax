import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentActivityCards = () => {
  const navigate = useNavigate();
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    // Mock recent activity data
    const mockActivities = [
      {
        id: 'subnet-001',
        name: 'DeFi Trading Hub',
        type: 'subnet',
        status: 'deployed',
        network: 'Fuji Testnet',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        validators: 5,
        tps: 1250,
        uptime: 99.8,
        template: 'DeFi Basic'
      },
      {
        id: 'subnet-002',
        name: 'Gaming Arena Beta',
        type: 'subnet',
        status: 'deploying',
        network: 'Fuji Testnet',
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
        validators: 8,
        progress: 75,
        template: 'Gaming High-Throughput'
      },
      {
        id: 'template-001',
        name: 'NFT Marketplace Config',
        type: 'template',
        status: 'saved',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        category: 'NFT',
        isPublic: true,
        downloads: 23
      }
    ];

    setActivities(mockActivities);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'deployed':
        return 'text-success';
      case 'deploying':
        return 'text-warning';
      case 'failed':
        return 'text-error';
      case 'saved':
        return 'text-accent';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'deployed':
        return 'CheckCircle';
      case 'deploying':
        return 'Loader';
      case 'failed':
        return 'XCircle';
      case 'saved':
        return 'Save';
      default:
        return 'Clock';
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days} day${days > 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

  const handleActivityAction = (activity) => {
    if (activity?.type === 'subnet') {
      if (activity?.status === 'deployed') {
        navigate('/monitoring-dashboard');
      } else if (activity?.status === 'deploying') {
        navigate('/deployment-dashboard');
      } else {
        navigate('/subnet-builder-interface');
      }
    } else if (activity?.type === 'template') {
      navigate('/template-library');
    }
  };

  if (activities?.length === 0) {
    return (
      <div className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glassmorphic border border-white/10 rounded-xl p-12">
            <Icon name="Zap" size={64} className="text-muted-foreground mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Create your first subnet or explore our template library to begin building on Avalanche.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                variant="default"
                onClick={() => navigate('/subnet-builder-interface')}
                iconName="Plus"
                iconPosition="left"
              >
                Create Subnet
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/template-library')}
                iconName="Library"
                iconPosition="left"
              >
                Browse Templates
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Recent Activity
            </h2>
            <p className="text-muted-foreground">
              Your latest subnets and configurations
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/deployment-dashboard')}
            iconName="History"
            iconPosition="left"
          >
            View All
          </Button>
        </div>

        {/* Activity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities?.map((activity) => (
            <div
              key={activity?.id}
              className="glassmorphic border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-200 cursor-pointer group"
              onClick={() => handleActivityAction(activity)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {activity?.name}
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon
                      name={getStatusIcon(activity?.status)}
                      size={14}
                      className={`${getStatusColor(activity?.status)} ${activity?.status === 'deploying' ? 'animate-spin' : ''}`}
                    />
                    <span className={getStatusColor(activity?.status)}>
                      {activity?.status}
                    </span>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {formatTimeAgo(activity?.createdAt)}
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3 mb-4">
                {activity?.type === 'subnet' && (
                  <>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Network</span>
                      <span className="text-foreground">{activity?.network}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Validators</span>
                      <span className="text-foreground">{activity?.validators}</span>
                    </div>
                    {activity?.status === 'deployed' && (
                      <>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">TPS</span>
                          <span className="text-foreground">{activity?.tps?.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Uptime</span>
                          <span className="text-success">{activity?.uptime}%</span>
                        </div>
                      </>
                    )}
                    {activity?.status === 'deploying' && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="text-foreground">{activity?.progress}%</span>
                        </div>
                        <div className="w-full bg-muted/30 rounded-full h-2">
                          <div
                            className="bg-warning h-2 rounded-full transition-all duration-500"
                            style={{ width: `${activity?.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {activity?.type === 'template' && (
                  <>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Category</span>
                      <span className="text-foreground">{activity?.category}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Visibility</span>
                      <span className="text-foreground">
                        {activity?.isPublic ? 'Public' : 'Private'}
                      </span>
                    </div>
                    {activity?.isPublic && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Downloads</span>
                        <span className="text-foreground">{activity?.downloads}</span>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Template Badge */}
              {activity?.template && (
                <div className="mb-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-primary/20 text-primary text-xs">
                    <Icon name="Template" size={12} className="mr-1" />
                    {activity?.template}
                  </span>
                </div>
              )}

              {/* Action */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="text-xs text-muted-foreground">
                  {activity?.type === 'subnet' ? 'Subnet' : 'Template'}
                </div>
                <div className="flex items-center text-primary group-hover:text-primary/80 transition-colors">
                  <span className="text-sm font-medium mr-1">
                    {activity?.status === 'deployed' ? 'Monitor' : 
                     activity?.status === 'deploying' ? 'View Progress' : 
                     activity?.type === 'template' ? 'Load' : 'Continue'}
                  </span>
                  <Icon name="ArrowRight" size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentActivityCards;