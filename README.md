# Atlas - 3D Financial Analytics Dashboard 🚀

> A modern full-stack financial management platform featuring immersive 3D data visualizations and AI-powered insights.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-In%20Development-orange.svg)
![Next.js](https://img.shields.io/badge/Next.js-15.4-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)

## 🌟 Features

- **🏦 Secure Bank Integration** - Connect multiple accounts via Plaid API
- **🌍 3D Globe Visualization** - Interactive transaction mapping with geographic insights
- **💫 Floating 3D Metrics** - Financial statistics suspended in 3D space
- **📊 Interactive Charts** - Multi-dimensional bar charts with hover effects
- **🔐 Secure Authentication** - JWT-based auth with NextAuth.js
- **📱 Responsive Design** - Seamless experience across all devices
- **⚡ Real-time Updates** - Live transaction synchronization
- **🤖 AI-Powered Insights** - Smart categorization and financial analysis

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with server-side rendering
- **TypeScript** - Type-safe development
- **Three.js & React Three Fiber** - 3D graphics and animations
- **Tailwind CSS** - Utility-first styling
- **NextAuth.js** - Authentication solution

### Backend
- **FastAPI** - High-performance Python web framework
- **SQLite** - Lightweight database
- **Alembic** - Database migrations
- **Pydantic** - Data validation

### APIs & Services
- **Plaid API** - Bank account integration
- **OpenAI API** - AI-powered insights

## 📸 Screenshots

*[Screenshots will be added as development progresses]*

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **Python** (v3.8 or higher)
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/avyaktrout/atlas.git
   cd atlas
   ```

2. **Setup Frontend**
   ```bash
   cd atlas-frontend
   npm install
   cp .env.local.example .env.local
   # Add your environment variables
   npm run dev
   ```

3. **Setup Backend**
   ```bash
   cd ../atlas-backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   
   # Run database migrations
   alembic upgrade head
   
   # Start the server
   uvicorn app.main:app --reload
   ```

4. **Access the application**
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:8000

## 📁 Project Structure

```
atlas/
├── atlas-frontend/          # Next.js frontend application
│   ├── src/
│   │   ├── app/            # App router pages
│   │   ├── components/     # Reusable components
│   │   │   └── 3d/        # Three.js 3D components
│   │   └── types/         # TypeScript type definitions
│   ├── public/            # Static assets
│   └── package.json
│
├── atlas-backend/          # FastAPI backend application
│   ├── app/
│   │   ├── api/           # API endpoints
│   │   ├── core/          # Core configurations
│   │   ├── models/        # Database models
│   │   └── services/      # Business logic
│   ├── alembic/           # Database migrations
│   └── requirements.txt
│
└── README.md
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Accounts
- `GET /api/accounts` - Get user accounts
- `POST /api/accounts/link` - Link new bank account

### Transactions
- `GET /api/transactions` - Get transactions with filters
- `POST /api/transactions/sync` - Sync latest transactions

## 🎯 Roadmap

- [ ] **Phase 1: Core Features** *(Current)*
  - [x] Basic authentication system
  - [x] 3D visualization components
  - [x] Interactive dashboard UI
  - [ ] Plaid integration
  - [ ] Transaction management

- [ ] **Phase 2: Advanced Features**
  - [ ] AI-powered insights
  - [ ] Budget tracking
  - [ ] Goal setting
  - [ ] Investment tracking

- [ ] **Phase 3: Mobile & Enhancement**
  - [ ] Mobile app (React Native)
  - [ ] Advanced analytics
  - [ ] Social features
  - [ ] API marketplace

## 🤝 Contributing

This project is currently in development. Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Avyakt Rout**
- LinkedIn: [@avyaktr](https://linkedin.com/in/avyaktr)
- GitHub: [@avyaktrout](https://github.com/avyaktrout)
- Email: avyakt.rout@outlook.com

## 🙏 Acknowledgments

- [Three.js](https://threejs.org/) for incredible 3D graphics capabilities
- [Next.js](https://nextjs.org/) for the amazing React framework
- [Plaid](https://plaid.com/) for secure financial data access
- [FastAPI](https://fastapi.tiangolo.com/) for the high-performance backend framework

---

**⭐ Star this repo if you find it interesting!**