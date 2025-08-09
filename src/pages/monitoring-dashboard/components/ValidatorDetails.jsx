import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ValidatorDetails = ({ className = '' }) => {
  const [validators, setValidators] = useState([]);
  const [expandedValidator, setExpandedValidator] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('stake');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    const generateMockValidators = () => {
      const mockValidators = [];
      for (let i = 0; i < 15; i++) {
        const uptime = 95 + Math.random() * 5;
        const stake = Math.floor(Math.random() * 50000) + 10000;
        const delegations = Math.floor(Math.random() * 100) + 10;
        
        mockValidators?.push({
          id: `validator-${i + 1}`,
          nodeId: `NodeID-${Math.random()?.toString(36)?.substr(2, 20)}`,
          name: `Validator ${i + 1}`,
          status: Math.random() > 0.1 ? 'active' : Math.random() > 0.5 ? 'inactive' : 'pending',
          stake: stake,
          delegatedStake: Math.floor(stake * (0.5 + Math.random() * 2)),
          uptime: uptime,
          version: `avalanche/${Math.floor(Math.random() * 3) + 1}.10.${Math.floor(Math.random() * 10)}`,
          location: ['US-East', 'EU-West', 'Asia-Pacific', 'US-West', 'EU-Central']?.[Math.floor(Math.random() * 5)],
          delegations: delegations,
          commission: Math.floor(Math.random() * 10) + 2,
          startTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
          endTime: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000),
          rewards: Math.floor(Math.random() * 1000) + 100
        });
      }
      return mockValidators;
    };

    setTimeout(() => {
      setValidators(generateMockValidators());
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-success bg-success/20';
      case 'inactive':
        return 'text-error bg-error/20';
      case 'pending':
        return 'text-warning bg-warning/20';
      default:
        return 'text-muted-foreground bg-muted/20';
    }
  };

  const getUptimeColor = (uptime) => {
    if (uptime >= 99) return 'text-success';
    if (uptime >= 95) return 'text-warning';
    return 'text-error';
  };

  const sortValidators = (validators) => {
    return [...validators]?.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'stake':
          aValue = a?.stake + a?.delegatedStake;
          bValue = b?.stake + b?.delegatedStake;
          break;
        case 'uptime':
          aValue = a?.uptime;
          bValue = b?.uptime;
          break;
        case 'delegations':
          aValue = a?.delegations;
          bValue = b?.delegations;
          break;
        case 'rewards':
          aValue = a?.rewards;
          bValue = b?.rewards;
          break;
        default:
          aValue = a?.name;
          bValue = b?.name;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      }
      return aValue < bValue ? 1 : -1;
    });
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const formatStake = (amount) => {
    if (amount >= 1000000) return `${(amount / 1000000)?.toFixed(1)}M`;
    if (amount >= 1000) return `${(amount / 1000)?.toFixed(1)}K`;
    return amount?.toLocaleString();
  };

  const sortedValidators = sortValidators(validators);

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Validator Network</h3>
        </div>
        <div className="text-sm text-muted-foreground">
          {validators?.filter(v => v?.status === 'active')?.length} of {validators?.length} active
        </div>
      </div>
      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center space-x-3">
            <Icon name="Loader" size={16} className="animate-spin text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Loading validators...</span>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {/* Sort Controls */}
          <div className="flex items-center space-x-2 pb-2 border-b border-white/10">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            {[
              { key: 'stake', label: 'Total Stake' },
              { key: 'uptime', label: 'Uptime' },
              { key: 'delegations', label: 'Delegations' },
              { key: 'rewards', label: 'Rewards' }
            ]?.map((option) => (
              <Button
                key={option?.key}
                variant={sortBy === option?.key ? "default" : "ghost"}
                size="xs"
                onClick={() => handleSort(option?.key)}
                iconName={sortBy === option?.key ? (sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown') : undefined}
                iconPosition="right"
                iconSize={12}
              >
                {option?.label}
              </Button>
            ))}
          </div>

          {/* Validator List */}
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {sortedValidators?.map((validator) => (
              <div key={validator?.id} className="space-y-2">
                <div
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/20 border border-white/5 hover:bg-muted/30 transition-colors duration-200 cursor-pointer"
                  onClick={() => setExpandedValidator(
                    expandedValidator === validator?.id ? null : validator?.id
                  )}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(validator?.status)}`}>
                      {validator?.status}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{validator?.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {validator?.location} • v{validator?.version}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 text-sm">
                    <div className="text-center">
                      <div className="text-foreground font-medium">
                        {formatStake(validator?.stake + validator?.delegatedStake)} AVAX
                      </div>
                      <div className="text-xs text-muted-foreground">Total Stake</div>
                    </div>
                    <div className="text-center">
                      <div className={`font-medium ${getUptimeColor(validator?.uptime)}`}>
                        {validator?.uptime?.toFixed(2)}%
                      </div>
                      <div className="text-xs text-muted-foreground">Uptime</div>
                    </div>
                    <div className="text-center">
                      <div className="text-foreground font-medium">{validator?.delegations}</div>
                      <div className="text-xs text-muted-foreground">Delegators</div>
                    </div>
                    <Icon 
                      name={expandedValidator === validator?.id ? "ChevronUp" : "ChevronDown"} 
                      size={16} 
                      className="text-muted-foreground"
                    />
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedValidator === validator?.id && (
                  <div className="p-4 rounded-lg bg-muted/10 border border-white/5 ml-4 animate-slide-in">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-foreground">Staking Details</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Self Stake:</span>
                            <span className="text-foreground">{formatStake(validator?.stake)} AVAX</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Delegated:</span>
                            <span className="text-foreground">{formatStake(validator?.delegatedStake)} AVAX</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Commission:</span>
                            <span className="text-foreground">{validator?.commission}%</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-foreground">Performance</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Rewards Earned:</span>
                            <span className="text-success">{validator?.rewards} AVAX</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Delegators:</span>
                            <span className="text-foreground">{validator?.delegations}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-foreground">Validation Period</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Started:</span>
                            <span className="text-foreground">
                              {validator?.startTime?.toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Ends:</span>
                            <span className="text-foreground">
                              {validator?.endTime?.toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="text-xs text-muted-foreground">
                        <span className="font-medium">Node ID:</span> {validator?.nodeId}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ValidatorDetails;