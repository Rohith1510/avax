import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityFeed = ({ className = '' }) => {
  const [activities, setActivities] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const filters = [
    { value: 'all', label: 'All Activity', icon: 'Activity' },
    { value: 'transactions', label: 'Transactions', icon: 'ArrowRightLeft' },
    { value: 'validators', label: 'Validators', icon: 'Shield' },
    { value: 'blocks', label: 'Blocks', icon: 'Box' },
    { value: 'alerts', label: 'Alerts', icon: 'AlertTriangle' }
  ];

  useEffect(() => {
    const generateMockActivity = () => {
      const activityTypes = [
        {
          type: 'transaction',
          icon: 'ArrowRightLeft',
          color: 'text-accent',
          bgColor: 'bg-accent/20'
        },
        {
          type: 'validator',
          icon: 'Shield',
          color: 'text-secondary',
          bgColor: 'bg-secondary/20'
        },
        {
          type: 'block',
          icon: 'Box',
          color: 'text-success',
          bgColor: 'bg-success/20'
        },
        {
          type: 'alert',
          icon: 'AlertTriangle',
          color: 'text-warning',
          bgColor: 'bg-warning/20'
        }
      ];

      const mockActivities = [];
      for (let i = 0; i < 50; i++) {
        const activityType = activityTypes?.[Math.floor(Math.random() * activityTypes?.length)];
        const timestamp = new Date(Date.now() - Math.random() * 3600000); // Last hour
        
        let title, description;
        switch (activityType?.type) {
          case 'transaction':
            title = `Transaction ${Math.random()?.toString(36)?.substr(2, 8)}`;
            description = `${(Math.random() * 1000)?.toFixed(2)} AVAX transferred`;
            break;
          case 'validator':
            title = Math.random() > 0.5 ? 'Validator joined' : 'Validator left';
            description = `Validator ${Math.random()?.toString(36)?.substr(2, 6)} ${title?.includes('joined') ? 'joined' : 'left'} the network`;
            break;
          case 'block':
            title = `Block #${Math.floor(Math.random() * 1000000) + 2500000}`;
            description = `${Math.floor(Math.random() * 100) + 50} transactions included`;
            break;
          case 'alert':
            const alertTypes = ['High TPS detected', 'Validator offline', 'Network congestion', 'Low gas price'];
            title = alertTypes?.[Math.floor(Math.random() * alertTypes?.length)];
            description = 'System alert triggered';
            break;
        }

        mockActivities?.push({
          id: `activity-${i}`,
          type: activityType?.type,
          icon: activityType?.icon,
          color: activityType?.color,
          bgColor: activityType?.bgColor,
          title,
          description,
          timestamp,
          hash: Math.random()?.toString(36)?.substr(2, 12)
        });
      }

      return mockActivities?.sort((a, b) => b?.timestamp - a?.timestamp);
    };

    setTimeout(() => {
      setActivities(generateMockActivity());
      setLoading(false);
    }, 800);

    // Simulate real-time updates
    const interval = setInterval(() => {
      const newActivity = {
        id: `activity-${Date.now()}`,
        type: 'transaction',
        icon: 'ArrowRightLeft',
        color: 'text-accent',
        bgColor: 'bg-accent/20',
        title: `Transaction ${Math.random()?.toString(36)?.substr(2, 8)}`,
        description: `${(Math.random() * 1000)?.toFixed(2)} AVAX transferred`,
        timestamp: new Date(),
        hash: Math.random()?.toString(36)?.substr(2, 12)
      };

      setActivities(prev => [newActivity, ...prev?.slice(0, 49)]);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const filteredActivities = activities?.filter(activity => 
    filter === 'all' || activity?.type === filter?.slice(0, -1)
  );

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return timestamp?.toLocaleDateString();
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icon name="Activity" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Live Activity</h3>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-xs text-muted-foreground">Live</span>
        </div>
      </div>
      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        {filters?.map((filterOption) => (
          <Button
            key={filterOption?.value}
            variant={filter === filterOption?.value ? "default" : "ghost"}
            size="xs"
            onClick={() => setFilter(filterOption?.value)}
            iconName={filterOption?.icon}
            iconPosition="left"
            iconSize={14}
          >
            {filterOption?.label}
          </Button>
        ))}
      </div>
      {/* Activity List */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="flex items-center space-x-3">
              <Icon name="Loader" size={16} className="animate-spin text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Loading activity...</span>
            </div>
          </div>
        ) : filteredActivities?.length > 0 ? (
          filteredActivities?.map((activity) => (
            <div
              key={activity?.id}
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/20 transition-colors duration-200"
            >
              <div className={`p-2 rounded-lg ${activity?.bgColor} flex-shrink-0`}>
                <Icon name={activity?.icon} size={16} className={activity?.color} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-foreground truncate">
                    {activity?.title}
                  </h4>
                  <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                    {formatTimestamp(activity?.timestamp)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {activity?.description}
                </p>
                {activity?.hash && (
                  <div className="flex items-center space-x-1 mt-2">
                    <span className="text-xs text-muted-foreground">Hash:</span>
                    <code className="text-xs font-mono text-accent">
                      {activity?.hash}
                    </code>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-4 w-4"
                      onClick={() => navigator.clipboard?.writeText(activity?.hash)}
                    >
                      <Icon name="Copy" size={10} />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Icon name="Search" size={32} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              No {filter === 'all' ? '' : filter} activity found
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityFeed;