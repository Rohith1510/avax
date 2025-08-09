#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up Subnet Studio Backend...\n');

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file from template...');
  try {
    fs.copyFileSync(path.join(__dirname, 'env.example'), envPath);
    console.log('✅ .env file created successfully');
    console.log('⚠️  Please edit .env file with your actual configuration values\n');
  } catch (error) {
    console.error('❌ Failed to create .env file:', error.message);
    process.exit(1);
  }
} else {
  console.log('✅ .env file already exists');
}

// Check Node.js version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
if (majorVersion < 18) {
  console.error('❌ Node.js 18+ is required. Current version:', nodeVersion);
  process.exit(1);
}
console.log('✅ Node.js version check passed:', nodeVersion);

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit', cwd: __dirname });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message);
  process.exit(1);
}

// Check if avalanche-cli is available
console.log('\n🔍 Checking for avalanche-cli...');
try {
  execSync('avalanche --version', { stdio: 'pipe' });
  console.log('✅ avalanche-cli is available');
} catch (error) {
  console.log('⚠️  avalanche-cli not found. Install it for full functionality:');
  console.log('   npm install -g @avalabs/avalanche-cli');
}

// Check Docker
console.log('\n🐳 Checking Docker...');
try {
  execSync('docker --version', { stdio: 'pipe' });
  execSync('docker-compose --version', { stdio: 'pipe' });
  console.log('✅ Docker and Docker Compose are available');
} catch (error) {
  console.log('⚠️  Docker not found. Install Docker for local Avalanche node:');
  console.log('   https://docs.docker.com/get-docker/');
}

console.log('\n🎉 Setup completed successfully!');
console.log('\nNext steps:');
console.log('1. Edit .env file with your Supabase credentials');
console.log('2. Start Avalanche node: docker-compose up -d');
console.log('3. Start backend: npm run dev');
console.log('4. Start frontend: npm start (from root directory)');
console.log('\n📚 For more information, see README.md');
