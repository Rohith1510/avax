# Subnet Studio API Examples

This document provides examples of how to interact with the Subnet Studio backend API.

## Base URL
```
http://localhost:5000/api
```

## Authentication

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepassword123",
    "username": "testuser",
    "wallet_address": "0x1234567890123456789012345678901234567890"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepassword123"
  }'
```

## Subnet Management

### Create Subnet
```bash
curl -X POST http://localhost:5000/api/subnet/create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "MyTestSubnet",
    "vmType": "EVM",
    "chainId": "12345",
    "description": "A test subnet for development"
  }'
```

### Deploy Subnet
```bash
curl -X POST http://localhost:5000/api/subnet/deploy \
  -H "Content-Type: application/json" \
  -d '{
    "subnetName": "MyTestSubnet",
    "network": "fuji",
    "config": {
      "validators": ["0x1234567890123456789012345678901234567890"],
      "tokenName": "TestToken",
      "tokenSymbol": "TEST"
    }
  }'
```

### Get Subnet Status
```bash
curl http://localhost:5000/api/subnet/status/MyTestSubnet
```

### List All Subnets
```bash
curl http://localhost:5000/api/subnet/list
```

## Monitoring

### Get Node Health
```bash
curl http://localhost:5000/api/monitor/health
```

### Get Node Info
```bash
curl http://localhost:5000/api/monitor/info
```

### Get Subnet Metrics
```bash
curl http://localhost:5000/api/monitor/subnet/SubnetID123
```

### Get Performance Metrics
```bash
curl "http://localhost:5000/api/monitor/subnet/SubnetID123/performance?timeRange=1h"
```

### Get Subnet Logs
```bash
curl "http://localhost:5000/api/monitor/subnet/SubnetID123/logs?limit=50&level=info"
```

### Get Network Metrics
```bash
curl http://localhost:5000/api/monitor/network
```

## Templates

### Save Template
```bash
curl -X POST http://localhost:5000/api/template/save \
  -H "Content-Type: application/json" \
  -d '{
    "name": "EVM Template",
    "description": "Standard EVM subnet configuration",
    "config": {
      "vm_type": "EVM",
      "validators": [],
      "tokenomics": {
        "supply": "1000000000",
        "gas_price": "25000000000"
      }
    },
    "vm_type": "EVM",
    "is_public": true,
    "tags": ["evm", "standard", "template"]
  }'
```

### Get All Templates
```bash
curl http://localhost:5000/api/template
```

### Get Template by ID
```bash
curl http://localhost:5000/api/template/template-id-123
```

### Update Template
```bash
curl -X PUT http://localhost:5000/api/template/template-id-123 \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Updated description",
    "is_public": false
  }'
```

### Delete Template
```bash
curl -X DELETE http://localhost:5000/api/template/template-id-123
```

### Get Public Templates
```bash
curl http://localhost:5000/api/template/public/list
```

### Search Templates
```bash
curl http://localhost:5000/api/template/search/evm
```

## JavaScript/Node.js Examples

### Using Axios
```javascript
const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

// Create subnet
async function createSubnet() {
  try {
    const response = await axios.post(`${API_BASE}/subnet/create`, {
      name: 'MySubnet',
      vmType: 'EVM',
      description: 'Test subnet'
    });
    console.log('Subnet created:', response.data);
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

// Get subnet metrics
async function getSubnetMetrics(subnetId) {
  try {
    const response = await axios.get(`${API_BASE}/monitor/subnet/${subnetId}`);
    console.log('Metrics:', response.data);
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

createSubnet();
getSubnetMetrics('subnet123');
```

### Using Fetch (Browser)
```javascript
const API_BASE = 'http://localhost:5000/api';

// Save template
async function saveTemplate(templateData) {
  try {
    const response = await fetch(`${API_BASE}/template/save`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(templateData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Template saved:', data);
    return data;
  } catch (error) {
    console.error('Error saving template:', error);
    throw error;
  }
}

// Get monitoring data
async function getMonitoringData(subnetId) {
  try {
    const response = await fetch(`${API_BASE}/monitor/subnet/${subnetId}`);
    const data = await response.json();
    console.log('Monitoring data:', data);
    return data;
  } catch (error) {
    console.error('Error fetching monitoring data:', error);
    throw error;
  }
}

// Example usage
const template = {
  name: 'My Template',
  description: 'A subnet template',
  config: { vm_type: 'EVM' },
  is_public: false
};

saveTemplate(template);
getMonitoringData('subnet123');
```

## WebSocket Connection (Real-time Updates)

```javascript
const WebSocket = require('ws');

const ws = new WebSocket('ws://localhost:5000');

ws.on('open', function open() {
  console.log('Connected to Subnet Studio WebSocket');
  
  // Subscribe to subnet updates
  ws.send(JSON.stringify({
    type: 'subscribe',
    channel: 'subnet_updates',
    subnetId: 'subnet123'
  }));
});

ws.on('message', function message(data) {
  const update = JSON.parse(data);
  console.log('Received update:', update);
  
  if (update.type === 'subnet_status_change') {
    console.log('Subnet status changed:', update.data);
  }
});

ws.on('close', function close() {
  console.log('WebSocket connection closed');
});

ws.on('error', function error(err) {
  console.error('WebSocket error:', err);
});
```

## Error Handling

All API endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error type",
  "message": "Detailed error message"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

The API implements rate limiting:
- **Window**: 15 minutes
- **Limit**: 100 requests per IP address
- **Headers**: Rate limit information included in response headers

## CORS

CORS is enabled for the frontend domain:
- **Origin**: `http://localhost:3000` (development)
- **Credentials**: Supported
- **Methods**: GET, POST, PUT, DELETE
- **Headers**: Content-Type, Authorization
