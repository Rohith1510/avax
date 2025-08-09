const express = require('express');
const { spawn } = require('child_process');
const { exec } = require('child_process');
const { promisify } = require('util');
const path = require('path');
const fs = require('fs').promises;
const router = express.Router();

const execAsync = promisify(exec);

// Utility function to run avalanche-cli commands
const runAvalancheCLI = async (command, args = []) => {
  return new Promise((resolve, reject) => {
    const process = spawn('avalanche', [command, ...args]);
    
    let stdout = '';
    let stderr = '';
    
    process.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    process.stderr.on('data', (data) => {
      stderr += data.toString();
    });
    
    process.on('close', (code) => {
      if (code === 0) {
        resolve({ success: true, stdout, stderr });
      } else {
        reject({ success: false, stdout, stderr, code });
      }
    });
    
    process.on('error', (error) => {
      reject({ success: false, error: error.message });
    });
  });
};

// Create a new subnet
router.post('/create', async (req, res) => {
  try {
    const { name, vmType, chainId, description } = req.body;
    
    if (!name || !vmType) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Name and VM type are required'
      });
    }
    
    // Validate VM type
    const validVMTypes = ['EVM', 'SpacesVM', 'CustomVM'];
    if (!validVMTypes.includes(vmType)) {
      return res.status(400).json({
        error: 'Invalid VM type',
        message: 'VM type must be one of: EVM, SpacesVM, CustomVM'
      });
    }
    
    console.log(`Creating subnet: ${name} with VM: ${vmType}`);
    
    // Run avalanche subnet create command
    const result = await runAvalancheCLI('subnet', ['create', name, '--vm', vmType]);
    
    if (result.success) {
      // Parse the output to extract subnet ID and other details
      const subnetInfo = parseSubnetCreationOutput(result.stdout);
      
      res.status(201).json({
        success: true,
        message: 'Subnet created successfully',
        subnet: {
          name,
          vmType,
          chainId: subnetInfo.chainId || chainId,
          subnetId: subnetInfo.subnetId,
          description,
          status: 'created',
          createdAt: new Date().toISOString()
        }
      });
    } else {
      throw new Error(result.stderr || 'Failed to create subnet');
    }
    
  } catch (error) {
    console.error('Error creating subnet:', error);
    res.status(500).json({
      error: 'Failed to create subnet',
      message: error.message || 'Internal server error'
    });
  }
});

// Deploy subnet to testnet
router.post('/deploy', async (req, res) => {
  try {
    const { subnetName, network = 'fuji', config } = req.body;
    
    if (!subnetName) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Subnet name is required'
      });
    }
    
    // Validate network
    const validNetworks = ['fuji', 'mainnet'];
    if (!validNetworks.includes(network)) {
      return res.status(400).json({
        error: 'Invalid network',
        message: 'Network must be either "fuji" or "mainnet"'
      });
    }
    
    console.log(`Deploying subnet: ${subnetName} to ${network}`);
    
    // Build deployment command
    const deployArgs = ['subnet', 'deploy', subnetName, '--network', network];
    
    // Add custom configuration if provided
    if (config) {
      if (config.validators) {
        deployArgs.push('--validators', config.validators.join(','));
      }
      if (config.tokenName) {
        deployArgs.push('--token-name', config.tokenName);
      }
      if (config.tokenSymbol) {
        deployArgs.push('--token-symbol', config.tokenSymbol);
      }
    }
    
    const result = await runAvalancheCLI('subnet', deployArgs);
    
    if (result.success) {
      // Parse deployment output
      const deploymentInfo = parseDeploymentOutput(result.stdout);
      
      res.status(200).json({
        success: true,
        message: 'Subnet deployed successfully',
        deployment: {
          subnetName,
          network,
          status: 'deployed',
          deployedAt: new Date().toISOString(),
          chainId: deploymentInfo.chainId,
          subnetId: deploymentInfo.subnetId,
          rpcEndpoint: deploymentInfo.rpcEndpoint,
          ...deploymentInfo
        }
      });
    } else {
      throw new Error(result.stderr || 'Failed to deploy subnet');
    }
    
  } catch (error) {
    console.error('Error deploying subnet:', error);
    res.status(500).json({
      error: 'Failed to deploy subnet',
      message: error.message || 'Internal server error'
    });
  }
});

// Get subnet status
router.get('/status/:subnetName', async (req, res) => {
  try {
    const { subnetName } = req.params;
    
    // Run avalanche subnet status command
    const result = await runAvalancheCLI('subnet', ['status', subnetName]);
    
    if (result.success) {
      const status = parseStatusOutput(result.stdout);
      res.status(200).json({
        success: true,
        subnet: subnetName,
        status
      });
    } else {
      throw new Error(result.stderr || 'Failed to get subnet status');
    }
    
  } catch (error) {
    console.error('Error getting subnet status:', error);
    res.status(500).json({
      error: 'Failed to get subnet status',
      message: error.message || 'Internal server error'
    });
  }
});

// List all subnets
router.get('/list', async (req, res) => {
  try {
    const result = await runAvalancheCLI('subnet', ['list']);
    
    if (result.success) {
      const subnets = parseListOutput(result.stdout);
      res.status(200).json({
        success: true,
        subnets
      });
    } else {
      throw new Error(result.stderr || 'Failed to list subnets');
    }
    
  } catch (error) {
    console.error('Error listing subnets:', error);
    res.status(500).json({
      error: 'Failed to list subnets',
      message: error.message || 'Internal server error'
    });
  }
});

// Parse subnet creation output
function parseSubnetCreationOutput(output) {
  const lines = output.split('\n');
  const result = {};
  
  for (const line of lines) {
    if (line.includes('Chain ID:')) {
      result.chainId = line.split('Chain ID:')[1]?.trim();
    }
    if (line.includes('Subnet ID:')) {
      result.subnetId = line.split('Subnet ID:')[1]?.trim();
    }
  }
  
  return result;
}

// Parse deployment output
function parseDeploymentOutput(output) {
  const lines = output.split('\n');
  const result = {};
  
  for (const line of lines) {
    if (line.includes('Chain ID:')) {
      result.chainId = line.split('Chain ID:')[1]?.trim();
    }
    if (line.includes('Subnet ID:')) {
      result.subnetId = line.split('Subnet ID:')[1]?.trim();
    }
    if (line.includes('RPC URL:')) {
      result.rpcEndpoint = line.split('RPC URL:')[1]?.trim();
    }
  }
  
  return result;
}

// Parse status output
function parseStatusOutput(output) {
  const lines = output.split('\n');
  const result = {};
  
  for (const line of lines) {
    if (line.includes('Status:')) {
      result.status = line.split('Status:')[1]?.trim();
    }
    if (line.includes('Network:')) {
      result.network = line.split('Network:')[1]?.trim();
    }
  }
  
  return result;
}

// Parse list output
function parseListOutput(output) {
  const lines = output.split('\n');
  const subnets = [];
  
  for (const line of lines) {
    if (line.includes('|') && !line.includes('---')) {
      const parts = line.split('|').map(p => p.trim()).filter(p => p);
      if (parts.length >= 3) {
        subnets.push({
          name: parts[0],
          vm: parts[1],
          status: parts[2]
        });
      }
    }
  }
  
  return subnets;
}

module.exports = router;
