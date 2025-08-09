import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const LogViewer = ({ className = '' }) => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [logLevel, setLogLevel] = useState('all');
  const [isAutoScroll, setIsAutoScroll] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const logContainerRef = useRef(null);

  const logLevels = [
    { value: 'all', label: 'All Levels' },
    { value: 'info', label: 'Info' },
    { value: 'warn', label: 'Warning' },
    { value: 'error', label: 'Error' },
    { value: 'debug', label: 'Debug' }
  ];

  useEffect(() => {
    const generateMockLog = () => {
      const levels = ['info', 'warn', 'error', 'debug'];
      const components = ['validator', 'consensus', 'network', 'api', 'database', 'p2p'];
      const messages = {
        info: [
          'Block successfully validated and added to chain',
          'New peer connection established',
          'Transaction pool updated with new transactions',
          'Consensus round completed successfully',
          'API request processed successfully'
        ],
        warn: [
          'High memory usage detected',
          'Slow peer response time',
          'Transaction pool approaching capacity',
          'Network latency above threshold',
          'Validator missed consensus round'
        ],
        error: [
          'Failed to connect to peer',
          'Database connection timeout',
          'Invalid transaction signature',
          'Consensus timeout occurred',
          'API endpoint returned error'
        ],
        debug: [
          'Processing transaction in mempool',
          'Peer discovery protocol initiated',
          'Block validation started',
          'Network message received',
          'Database query executed'
        ]
      };

      const level = levels?.[Math.floor(Math.random() * levels?.length)];
      const component = components?.[Math.floor(Math.random() * components?.length)];
      const message = messages?.[level]?.[Math.floor(Math.random() * messages?.[level]?.length)];

      return {
        id: `log-${Date.now()}-${Math.random()}`,
        timestamp: new Date(),
        level,
        component,
        message,
        details: Math.random() > 0.7 ? `Additional context: ${Math.random()?.toString(36)?.substr(2, 10)}` : null
      };
    };

    // Initial logs
    const initialLogs = [];
    for (let i = 0; i < 100; i++) {
      const log = generateMockLog();
      log.timestamp = new Date(Date.now() - (100 - i) * 1000);
      initialLogs?.push(log);
    }
    setLogs(initialLogs);

    // Simulate real-time log streaming
    const interval = setInterval(() => {
      if (!isPaused) {
        const newLog = generateMockLog();
        setLogs(prev => [...prev?.slice(-99), newLog]); // Keep last 100 logs
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused]);

  useEffect(() => {
    let filtered = logs;

    // Filter by log level
    if (logLevel !== 'all') {
      filtered = filtered?.filter(log => log?.level === logLevel);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered?.filter(log =>
        log?.message?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        log?.component?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        (log?.details && log?.details?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
    }

    setFilteredLogs(filtered);
  }, [logs, logLevel, searchQuery]);

  useEffect(() => {
    if (isAutoScroll && logContainerRef?.current) {
      logContainerRef.current.scrollTop = logContainerRef?.current?.scrollHeight;
    }
  }, [filteredLogs, isAutoScroll]);

  const getLevelColor = (level) => {
    switch (level) {
      case 'info':
        return 'text-accent bg-accent/20';
      case 'warn':
        return 'text-warning bg-warning/20';
      case 'error':
        return 'text-error bg-error/20';
      case 'debug':
        return 'text-muted-foreground bg-muted/20';
      default:
        return 'text-foreground bg-muted/20';
    }
  };

  const formatTimestamp = (timestamp) => {
    return timestamp?.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3
    });
  };

  const clearLogs = () => {
    setLogs([]);
  };

  const exportLogs = () => {
    const logData = filteredLogs?.map(log => ({
      timestamp: log?.timestamp?.toISOString(),
      level: log?.level,
      component: log?.component,
      message: log?.message,
      details: log?.details
    }));

    const blob = new Blob([JSON.stringify(logData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `subnet-logs-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icon name="FileText" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">System Logs</h3>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 rounded-full ${isPaused ? 'bg-warning' : 'bg-success animate-pulse'}`}></div>
            <span className="text-xs text-muted-foreground">
              {isPaused ? 'Paused' : 'Live'}
            </span>
          </div>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => setIsPaused(!isPaused)}
            iconName={isPaused ? "Play" : "Pause"}
            iconSize={14}
          >
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
        </div>
      </div>
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Select
            options={logLevels}
            value={logLevel}
            onChange={setLogLevel}
            className="w-32"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsAutoScroll(!isAutoScroll)}
            iconName={isAutoScroll ? "ArrowDown" : "ArrowDownToLine"}
            iconSize={16}
            className={isAutoScroll ? 'text-success' : ''}
          >
            Auto-scroll
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearLogs}
            iconName="Trash2"
            iconSize={16}
          >
            Clear
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={exportLogs}
            iconName="Download"
            iconSize={16}
          >
            Export
          </Button>
        </div>
      </div>
      {/* Log Display */}
      <div
        ref={logContainerRef}
        className="h-96 overflow-y-auto bg-black/20 rounded-lg border border-white/10 p-4 font-mono text-sm"
        onScroll={(e) => {
          const { scrollTop, scrollHeight, clientHeight } = e?.target;
          const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;
          setIsAutoScroll(isAtBottom);
        }}
      >
        {filteredLogs?.length > 0 ? (
          <div className="space-y-1">
            {filteredLogs?.map((log) => (
              <div key={log?.id} className="flex items-start space-x-3 py-1 hover:bg-white/5 rounded">
                <span className="text-muted-foreground text-xs flex-shrink-0 w-20">
                  {formatTimestamp(log?.timestamp)}
                </span>
                <span className={`px-2 py-0.5 rounded text-xs font-medium flex-shrink-0 ${getLevelColor(log?.level)}`}>
                  {log?.level?.toUpperCase()}
                </span>
                <span className="text-secondary text-xs flex-shrink-0 w-16">
                  [{log?.component}]
                </span>
                <div className="flex-1 min-w-0">
                  <span className="text-foreground">{log?.message}</span>
                  {log?.details && (
                    <div className="text-muted-foreground text-xs mt-1">
                      {log?.details}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Icon name="FileText" size={32} className="text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">
                {searchQuery || logLevel !== 'all' ? 'No logs match your filters' : 'No logs available'}
              </p>
            </div>
          </div>
        )}
      </div>
      {/* Log Stats */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Showing {filteredLogs?.length} of {logs?.length} logs
        </span>
        <span>
          Last updated: {logs?.length > 0 ? formatTimestamp(logs?.[logs?.length - 1]?.timestamp || new Date()) : 'Never'}
        </span>
      </div>
    </div>
  );
};

export default LogViewer;