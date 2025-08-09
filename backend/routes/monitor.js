const express = require('express');
const axios = require('axios');
const { Avalanche } = require('@avalabs/avalanchejs');
const router = express.Router();

// Initialize Avalanche instance
const avalanche = new Avalanche(
  process.env.AVALANCHE_HOST || 'localhost',
  process.env.AVALANCHE_PORT || 9650,
  process.env.AVALANCHE_PROTOCOL || 'http'
);

// Get node health status
router.get('/health', async (req, res) => {
  try {
    const response = await axios.get(`${avalanche.getURL()}/ext/health`);
    
    res.status(200).json({
      success: true,
      health: response.data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching node health:', error);
    res.status(500).json({
      error: 'Failed to fetch node health',
      message: error.message || 'Internal server error'
    });
  }
});

// Get node info
router.get('/info', async (req, res) => {
  try {
    const response = await axios.post(`${avalanche.getURL()}/ext/info`, {
      jsonrpc: '2.0',
      id: 1,
      method: 'info.getNodeVersion'
    });
    
    res.status(200).json({
      success: true,
      info: response.data.result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching node info:', error);
    res.status(500).json({
      error: 'Failed to fetch node info',
      message: error.message || 'Internal server error'
    });
  }
});

// Get subnet metrics
router.get('/subnet/:subnetId', async (req, res) => {
  try {
    const { subnetId } = req.params;
    
    // Get subnet info
    const subnetInfo = await getSubnetInfo(subnetId);
    
    // Get subnet health
    const subnetHealth = await getSubnetHealth(subnetId);
    
    // Get validators
    const validators = await getSubnetValidators(subnetId);
    
    // Get recent blocks
    const recentBlocks = await getRecentBlocks(subnetId);
    
    res.status(200).json({
      success: true,
      subnetId,
      metrics: {
        info: subnetInfo,
        health: subnetHealth,
        validators,
        recentBlocks,
        timestamp: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Error fetching subnet metrics:', error);
    res.status(500).json({
      error: 'Failed to fetch subnet metrics',
      message: error.message || 'Internal server error'
    });
  }
});

// Get subnet performance metrics
router.get('/subnet/:subnetId/performance', async (req, res) => {
  try {
    const { subnetId } = req.params;
    const { timeRange = '1h' } = req.query;
    
    // Get TPS data
    const tpsData = await getTPSData(subnetId, timeRange);
    
    // Get block time data
    const blockTimeData = await getBlockTimeData(subnetId, timeRange);
    
    // Get transaction volume
    const txVolumeData = await getTransactionVolume(subnetId, timeRange);
    
    res.status(200).json({
      success: true,
      subnetId,
      performance: {
        tps: tpsData,
        blockTime: blockTimeData,
        transactionVolume: txVolumeData,
        timeRange,
        timestamp: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Error fetching performance metrics:', error);
    res.status(500).json({
      error: 'Failed to fetch performance metrics',
      message: error.message || 'Internal server error'
    });
  }
});

// Get subnet logs
router.get('/subnet/:subnetId/logs', async (req, res) => {
  try {
    const { subnetId } = req.params;
    const { limit = 100, level = 'info' } = req.query;
    
    // Get logs from the node
    const logs = await getSubnetLogs(subnetId, { limit, level });
    
    res.status(200).json({
      success: true,
      subnetId,
      logs: {
        entries: logs,
        count: logs.length,
        level,
        timestamp: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Error fetching subnet logs:', error);
    res.status(500).json({
      error: 'Failed to fetch subnet logs',
      message: error.message || 'Internal server error'
    });
  }
});

// Get network-wide metrics
router.get('/network', async (req, res) => {
  try {
    // Get primary network metrics
    const primaryNetwork = await getPrimaryNetworkMetrics();
    
    // Get all subnets
    const subnets = await getAllSubnets();
    
    // Get network health
    const networkHealth = await getNetworkHealth();
    
    res.status(200).json({
      success: true,
      network: {
        primary: primaryNetwork,
        subnets,
        health: networkHealth,
        timestamp: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Error fetching network metrics:', error);
    res.status(500).json({
      error: 'Failed to fetch network metrics',
      message: error.message || 'Internal server error'
    });
  }
});

// Helper functions for fetching data from Avalanche RPC

async function getSubnetInfo(subnetId) {
  try {
    const response = await axios.post(`${avalanche.getURL()}/ext/bc/${subnetId}/rpc`, {
      jsonrpc: '2.0',
      id: 1,
      method: 'info.getBlockchainID'
    });
    
    return {
      blockchainId: response.data.result.blockchainID,
      subnetId
    };
  } catch (error) {
    console.error(`Error fetching subnet info for ${subnetId}:`, error);
    return null;
  }
}

async function getSubnetHealth(subnetId) {
  try {
    const response = await axios.get(`${avalanche.getURL()}/ext/bc/${subnetId}/health`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching subnet health for ${subnetId}:`, error);
    return { healthy: false, error: error.message };
  }
}

async function getSubnetValidators(subnetId) {
  try {
    const response = await axios.post(`${avalanche.getURL()}/ext/bc/P`, {
      jsonrpc: '2.0',
      id: 1,
      method: 'platform.getSubnets',
      params: {
        ids: [subnetId]
      }
    });
    
    if (response.data.result && response.data.result.subnets) {
      const subnet = response.data.result.subnets[0];
      return subnet.validators || [];
    }
    
    return [];
  } catch (error) {
    console.error(`Error fetching validators for ${subnetId}:`, error);
    return [];
  }
}

async function getRecentBlocks(subnetId) {
  try {
    const response = await axios.post(`${avalanche.getURL()}/ext/bc/${subnetId}/rpc`, {
      jsonrpc: '2.0',
      id: 1,
      method: 'chain.getBlockHeight'
    });
    
    const currentHeight = response.data.result.height;
    
    // Get last 10 blocks
    const blocks = [];
    for (let i = 0; i < 10 && i < currentHeight; i++) {
      try {
        const blockResponse = await axios.post(`${avalanche.getURL()}/ext/bc/${subnetId}/rpc`, {
          jsonrpc: '2.0',
          id: 1,
          method: 'chain.getBlock',
          params: {
            blockID: currentHeight - i
          }
        });
        
        if (blockResponse.data.result && blockResponse.data.result.block) {
          blocks.push({
            height: currentHeight - i,
            timestamp: blockResponse.data.result.block.timestamp,
            hash: blockResponse.data.result.block.hash
          });
        }
      } catch (blockError) {
        console.error(`Error fetching block ${currentHeight - i}:`, blockError);
      }
    }
    
    return blocks;
  } catch (error) {
    console.error(`Error fetching recent blocks for ${subnetId}:`, error);
    return [];
  }
}

async function getTPSData(subnetId, timeRange) {
  try {
    // This would typically involve more complex logic to calculate TPS
    // For now, we'll return a mock structure
    return {
      current: Math.random() * 1000 + 500, // Mock TPS between 500-1500
      average: Math.random() * 800 + 400,
      peak: Math.random() * 2000 + 1000,
      timeRange
    };
  } catch (error) {
    console.error(`Error fetching TPS data for ${subnetId}:`, error);
    return null;
  }
}

async function getBlockTimeData(subnetId, timeRange) {
  try {
    // Mock block time data
    return {
      current: Math.random() * 3 + 1, // 1-4 seconds
      average: Math.random() * 2.5 + 1,
      fastest: Math.random() * 1 + 0.5,
      slowest: Math.random() * 5 + 3,
      timeRange
    };
  } catch (error) {
    console.error(`Error fetching block time data for ${subnetId}:`, error);
    return null;
  }
}

async function getTransactionVolume(subnetId, timeRange) {
  try {
    // Mock transaction volume data
    return {
      total: Math.floor(Math.random() * 1000000) + 100000,
      average: Math.floor(Math.random() * 10000) + 1000,
      timeRange
    };
  } catch (error) {
    console.error(`Error fetching transaction volume for ${subnetId}:`, error);
    return null;
  }
}

async function getSubnetLogs(subnetId, options) {
  try {
    // Mock logs - in a real implementation, you'd fetch from the node
    const mockLogs = [
      {
        timestamp: new Date().toISOString(),
        level: 'info',
        message: `Subnet ${subnetId} is running normally`,
        source: 'consensus'
      },
      {
        timestamp: new Date(Date.now() - 60000).toISOString(),
        level: 'info',
        message: `Block produced at height ${Math.floor(Math.random() * 1000)}`,
        source: 'blockchain'
      }
    ];
    
    return mockLogs.filter(log => 
      options.level === 'all' || log.level === options.level
    ).slice(0, options.limit);
  } catch (error) {
    console.error(`Error fetching logs for ${subnetId}:`, error);
    return [];
  }
}

async function getPrimaryNetworkMetrics() {
  try {
    const response = await axios.post(`${avalanche.getURL()}/ext/bc/P`, {
      jsonrpc: '2.0',
      id: 1,
      method: 'platform.getHeight'
    });
    
    return {
      height: response.data.result.height,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error fetching primary network metrics:', error);
    return null;
  }
}

async function getAllSubnets() {
  try {
    const response = await axios.post(`${avalanche.getURL()}/ext/bc/P`, {
      jsonrpc: '2.0',
      id: 1,
      method: 'platform.getSubnets'
    });
    
    return response.data.result.subnets || [];
  } catch (error) {
    console.error('Error fetching all subnets:', error);
    return [];
  }
}

async function getNetworkHealth() {
  try {
    const response = await axios.get(`${avalanche.getURL()}/ext/health`);
    return response.data;
  } catch (error) {
    console.error('Error fetching network health:', error);
    return { healthy: false, error: error.message };
  }
}

module.exports = router;
