-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    wallet_address VARCHAR(255),
    wallet_type VARCHAR(50) DEFAULT 'metamask',
    bio TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Subnet templates table
CREATE TABLE subnet_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    config JSONB NOT NULL,
    vm_type VARCHAR(50) DEFAULT 'EVM',
    is_public BOOLEAN DEFAULT false,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Subnet deployments table
CREATE TABLE subnet_deployments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    subnet_id VARCHAR(255),
    chain_id VARCHAR(255),
    network VARCHAR(50) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    config JSONB NOT NULL,
    deployment_logs TEXT[],
    rpc_endpoint TEXT,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    template_id UUID REFERENCES subnet_templates(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Subnet monitoring data table
CREATE TABLE subnet_monitoring (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subnet_id VARCHAR(255) NOT NULL,
    block_height BIGINT,
    tps DECIMAL(10,2),
    validator_count INTEGER,
    health_status VARCHAR(20) DEFAULT 'unknown',
    metrics JSONB,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_wallet_address ON users(wallet_address);
CREATE INDEX idx_templates_user_id ON subnet_templates(user_id);
CREATE INDEX idx_templates_public ON subnet_templates(is_public);
CREATE INDEX idx_deployments_user_id ON subnet_deployments(user_id);
CREATE INDEX idx_deployments_status ON subnet_deployments(status);
CREATE INDEX idx_monitoring_subnet_id ON subnet_monitoring(subnet_id);
CREATE INDEX idx_monitoring_timestamp ON subnet_monitoring(timestamp);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE subnet_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE subnet_deployments ENABLE ROW LEVEL SECURITY;
ALTER TABLE subnet_monitoring ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view public templates" ON subnet_templates
    FOR SELECT USING (is_public = true OR auth.uid() = user_id);

CREATE POLICY "Users can create own templates" ON subnet_templates
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own templates" ON subnet_templates
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own templates" ON subnet_templates
    FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own deployments" ON subnet_deployments
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own deployments" ON subnet_deployments
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own deployments" ON subnet_deployments
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own deployments" ON subnet_deployments
    FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view monitoring data" ON subnet_monitoring
    FOR SELECT USING (true);

-- Functions for automatic timestamp updates
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_templates_updated_at BEFORE UPDATE ON subnet_templates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_deployments_updated_at BEFORE UPDATE ON subnet_deployments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
