import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PerformanceChart = ({ title, type = 'line', className = '' }) => {
  const [timeRange, setTimeRange] = useState('1h');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const timeRanges = [
    { value: '1h', label: '1H' },
    { value: '6h', label: '6H' },
    { value: '24h', label: '24H' },
    { value: '7d', label: '7D' },
    { value: '30d', label: '30D' }
  ];

  useEffect(() => {
    const generateMockData = () => {
      const now = new Date();
      const points = timeRange === '1h' ? 60 : timeRange === '6h' ? 72 : timeRange === '24h' ? 96 : timeRange === '7d' ? 168 : 720;
      const interval = timeRange === '1h' ? 1 : timeRange === '6h' ? 5 : timeRange === '24h' ? 15 : timeRange === '7d' ? 60 : 60;
      
      const mockData = [];
      for (let i = points; i >= 0; i--) {
        const timestamp = new Date(now.getTime() - i * interval * 60000);
        const baseValue = type === 'tps' ? 150 : type === 'validators' ? 12 : type === 'blocks' ? 2500000 : 100;
        const variance = type === 'tps' ? 50 : type === 'validators' ? 2 : type === 'blocks' ? 100 : 20;
        
        mockData?.push({
          time: timestamp?.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            ...(timeRange === '7d' || timeRange === '30d' ? { month: 'short', day: 'numeric' } : {})
          }),
          value: Math.floor(baseValue + (Math.random() - 0.5) * variance),
          timestamp: timestamp?.getTime()
        });
      }
      return mockData;
    };

    setLoading(true);
    setTimeout(() => {
      setData(generateMockData());
      setLoading(false);
    }, 500);
  }, [timeRange, type]);

  const getChartColor = () => {
    switch (type) {
      case 'tps':
        return '#06B6D4'; // cyan-500
      case 'validators':
        return '#8B5CF6'; // violet-500
      case 'blocks':
        return '#10B981'; // emerald-500
      default:
        return '#6366F1'; // indigo-500
    }
  };

  const formatValue = (value) => {
    if (type === 'blocks') {
      return (value / 1000000)?.toFixed(2) + 'M';
    }
    return value?.toLocaleString();
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="p-3 glassmorphic border border-white/10 rounded-lg">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-sm font-medium text-foreground">
            {formatValue(payload?.[0]?.value)}
            {type === 'tps' && ' TPS'}
            {type === 'validators' && ' Validators'}
            {type === 'blocks' && ' Blocks'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`p-6 rounded-lg glassmorphic border border-white/10 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <div className="flex items-center space-x-2">
          {timeRanges?.map((range) => (
            <Button
              key={range?.value}
              variant={timeRange === range?.value ? "default" : "ghost"}
              size="xs"
              onClick={() => setTimeRange(range?.value)}
            >
              {range?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="h-64">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="flex items-center space-x-3">
              <Icon name="Loader" size={20} className="animate-spin text-muted-foreground" />
              <span className="text-muted-foreground">Loading chart data...</span>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            {type === 'area' ? (
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="time" 
                  stroke="rgba(255,255,255,0.5)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.5)"
                  fontSize={12}
                  tickFormatter={formatValue}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={getChartColor()}
                  fill={getChartColor()}
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </AreaChart>
            ) : (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="time" 
                  stroke="rgba(255,255,255,0.5)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.5)"
                  fontSize={12}
                  tickFormatter={formatValue}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={getChartColor()}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: getChartColor() }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default PerformanceChart;