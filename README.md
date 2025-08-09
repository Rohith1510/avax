# Subnet Studio - No-Code Avalanche Subnet Builder

A SaaS-style web application for creating, deploying, and monitoring Avalanche subnets visually without using CLI. Built with modern web technologies and integrated with Avalanche blockchain infrastructure.

## 🚀 Features

- **Visual Subnet Builder**: Drag-and-drop interface for configuring subnet components
- **No-Code Deployment**: Deploy subnets to Fuji testnet with one click
- **Real-time Monitoring**: Track subnet performance, validators, and health
- **Template Library**: Save and share subnet configurations
- **Wallet Integration**: MetaMask support for secure transactions
- **Glassmorphic UI**: Modern, responsive design with GSAP animations

## 🏗️ Architecture

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with glassmorphic design
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Animations**: GSAP for smooth transitions
- **UI Components**: Custom components with Shadcn UI patterns

### Backend
- **Runtime**: Node.js with Express.js
- **Database**: Supabase (PostgreSQL)
- **Blockchain**: AvalancheJS SDK integration
- **CLI Integration**: Child process execution of avalanche-cli
- **Authentication**: Supabase Auth with JWT

### Blockchain Integration
- **AvalancheGo Node**: Local Docker container for development
- **avalanche-cli**: Command-line tool integration
- **RPC APIs**: Direct communication with Avalanche networks
- **Network Support**: Fuji testnet (mainnet disabled for safety)

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Docker and Docker Compose
- MetaMask browser extension
- Supabase account and project
- Avalanche CLI (optional, for local development)

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd subnet_studio
```

### 2. Backend Setup
```bash
cd backend
npm install
cp env.example .env
```

Edit `.env` file with your configuration:
```env
# Supabase Configuration
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Avalanche Configuration
AVALANCHE_HOST=localhost
AVALANCHE_PORT=9650
AVALANCHE_PROTOCOL=http

# Server Configuration
PORT=5000
FRONTEND_URL=http://localhost:3000
```

### 3. Frontend Setup
```bash
cd ..
npm install
```

### 4. Database Setup
1. Create a new Supabase project
2. Run the SQL schema from `supabase-schema.sql`
3. Update your `.env` file with Supabase credentials

### 5. Start Avalanche Node
```bash
docker-compose up -d
```

Wait for the node to sync (this may take several minutes).

### 6. Start Development Servers
```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
npm start
```

## 🔧 Configuration

### Avalanche Networks
- **Fuji Testnet**: `0xa869` (43114)
- **Mainnet**: `0xa86a` (43114)

### Environment Variables
| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Backend server port | 5000 |
| `SUPABASE_URL` | Supabase project URL | - |
| `SUPABASE_ANON_KEY` | Supabase anonymous key | - |
| `AVALANCHE_HOST` | AvalancheGo node host | localhost |
| `AVALANCHE_PORT` | AvalancheGo node port | 9650 |

## 🚀 Usage

### 1. Connect Wallet
- Visit the application
- Click "Connect Wallet" button
- Approve MetaMask connection
- Ensure you're on Fuji testnet

### 2. Create Subnet
- Navigate to Subnet Builder
- Drag and drop components:
  - VM Type (EVM, SpacesVM, CustomVM)
  - Validator Configuration
  - Tokenomics Settings
  - Governance Rules
- Configure properties in the sidebar
- Save as template (optional)

### 3. Deploy Subnet
- Click "Deploy to Testnet"
- Confirm transaction in MetaMask
- Monitor deployment progress
- View deployment logs

### 4. Monitor Subnet
- Track real-time metrics
- View validator information
- Monitor transaction throughput
- Check subnet health status

## 📊 API Endpoints

### Subnet Management
- `POST /api/subnet/create` - Create new subnet
- `POST /api/subnet/deploy` - Deploy subnet to network
- `GET /api/subnet/status/:name` - Get subnet status
- `GET /api/subnet/list` - List all subnets

### Monitoring
- `GET /api/monitor/health` - Node health check
- `GET /api/monitor/info` - Node information
- `GET /api/monitor/subnet/:id` - Subnet metrics
- `GET /api/monitor/network` - Network-wide metrics

### Templates
- `GET /api/template` - List templates
- `POST /api/template/save` - Save template
- `GET /api/template/:id` - Get template details
- `PUT /api/template/:id` - Update template

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

## 🔒 Security Features

- **Rate Limiting**: API request throttling
- **CORS Protection**: Cross-origin request validation
- **Input Validation**: Request payload sanitization
- **Authentication**: JWT-based user sessions
- **Row Level Security**: Database access control

## 🐳 Docker Configuration

The application includes Docker setup for local Avalanche node:

```yaml
# docker-compose.yml
avalanche-node:
  image: avalabs/avalanchego:latest
  ports:
    - "9650:9650"  # HTTP API
    - "9651:9651"  # Staking
  volumes:
    - avalanche-data:/root/.avalanchego
```

## 📱 Deployment

### Frontend (Vercel)
```bash
npm run build
vercel --prod
```

### Backend (Railway)
```bash
railway login
railway init
railway up
```

### Environment Variables
Set production environment variables in your hosting platform:
- Supabase credentials
- Avalanche RPC endpoints
- JWT secrets
- CORS origins

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
npm test
```

## 📁 Project Structure

```
subnet_studio/
├── backend/                 # Node.js backend
│   ├── routes/             # API endpoints
│   ├── server.js           # Express server
│   └── package.json        # Backend dependencies
├── src/                    # React frontend
│   ├── components/         # Reusable components
│   ├── pages/              # Page components
│   ├── contexts/           # React contexts
│   ├── utils/              # Utility functions
│   └── styles/             # CSS and Tailwind
├── docker-compose.yml      # Avalanche node setup
├── supabase-schema.sql     # Database schema
└── README.md               # This file
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

- **Documentation**: [Avalanche Docs](https://build.avax.network/docs/nodes)
- **Issues**: GitHub Issues
- **Discord**: Avalanche Community

## 🔮 Roadmap

- [ ] Mainnet deployment support
- [ ] Advanced subnet configurations
- [ ] Multi-chain support
- [ ] Mobile application
- [ ] Advanced analytics dashboard
- [ ] Template marketplace
- [ ] Social features and sharing

## ⚠️ Disclaimer

This application is for educational and development purposes. Always test thoroughly on testnets before deploying to mainnet. The developers are not responsible for any financial losses incurred through the use of this software.
