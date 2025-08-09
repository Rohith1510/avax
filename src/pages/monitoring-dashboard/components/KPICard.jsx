import React from 'react';
import Icon from '../../../components/AppIcon';

const KPICard = ({ 
  title, 
  value, 
  unit = '', 
  change, 
  changeType = 'neutral', 
  icon, 
  status = 'healthy',
  loading = false,
  className = '' 
}) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy':
        return 'border-success/30 bg-success/5';
      case 'warning':
        return 'border-warning/30 bg-warning/5';
      case 'critical':
        return 'border-error/30 bg-error/5';
      default:
        return 'border-white/10 bg-muted/20';
    }
  };

  const getChangeColor = (type) => {
    switch (type) {
      case 'positive':
        return 'text-success';
      case 'negative':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getChangeIcon = (type) => {
    switch (type) {
      case 'positive':
        return 'TrendingUp';
      case 'negative':
        return 'TrendingDown';
      default:
        return 'Minus';
    }
  };

  return (
    <div className={`p-6 rounded-lg glassmorphic border ${getStatusColor(status)} ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-primary/20">
            <Icon name={icon} size={20} className="text-primary" />
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        </div>
        <div className={`w-3 h-3 rounded-full ${
          status === 'healthy' ? 'bg-success' : 
          status === 'warning' ? 'bg-warning' : 
          status === 'critical' ? 'bg-error' : 'bg-muted'
        }`}></div>
      </div>

      <div className="space-y-2">
        {loading ? (
          <div className="flex items-center space-x-2">
            <Icon name="Loader" size={16} className="animate-spin text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Loading...</span>
          </div>
        ) : (
          <>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-foreground">{value}</span>
              {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
            </div>
            {change !== undefined && (
              <div className="flex items-center space-x-1">
                <Icon 
                  name={getChangeIcon(changeType)} 
                  size={14} 
                  className={getChangeColor(changeType)} 
                />
                <span className={`text-sm ${getChangeColor(changeType)}`}>
                  {Math.abs(change)}% from last hour
                </span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default KPICard;