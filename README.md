# Polling & Feedback Platform

A production-grade full-stack polling and feedback platform built with the MERN stack. Create polls, collect responses in real-time, and analyze results with powerful analytics.

## 🚀 Tech Stack

### Frontend

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Shadcn UI** - Component library
- **React Router DOM** - Client-side routing
- **TanStack Query** - Server state management
- **Zustand** - Client state management
- **React Hook Form + Zod** - Form handling and validation
- **Framer Motion + GSAP** - Animations
- **Axios** - HTTP client
- **Sonner** - Toast notifications
- **Lucide React** - Icons

### Backend

- **Node.js** - Runtime
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB + Mongoose** - Database
- **JWT** - Authentication
- **Socket.io** - Real-time communication
- **Zod** - Schema validation
- **Winston** - Logging
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Compression** - Response compression

### Dev Tools

- **pnpm** - Package manager with workspaces
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **lint-staged** - Pre-commit linting
- **Concurrently** - Run multiple commands
- **Nodemon + tsx** - Backend hot reload

## 📁 Project Structure

```
polling-feedback-platform/
├── client/                    # Frontend application
│   ├── src/
│   │   ├── app/              # App configuration
│   │   │   ├── layouts/      # Layout components
│   │   │   ├── providers/    # Context providers
│   │   │   └── router/       # Route configuration
│   │   ├── components/       # React components
│   │   │   ├── ui/          # Reusable UI primitives
│   │   │   ├── common/      # Common components
│   │   │   └── forms/       # Form components
│   │   ├── features/        # Feature-based modules
│   │   │   ├── auth/
│   │   │   ├── polls/
│   │   │   ├── analytics/
│   │   │   └── responses/
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API services
│   │   ├── store/           # State management
│   │   ├── lib/             # Utilities and helpers
│   │   ├── types/           # TypeScript types
│   │   ├── styles/          # Global styles
│   │   ├── pages/           # Page components
│   │   └── main.tsx         # Entry point
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── server/                   # Backend application
│   ├── src/
│   │   ├── config/          # Configuration
│   │   │   ├── env.ts       # Environment validation
│   │   │   └── logger.ts    # Winston logger setup
│   │   ├── db/              # Database
│   │   │   └── connection.ts
│   │   ├── modules/         # Feature modules
│   │   │   ├── auth/
│   │   │   ├── polls/
│   │   │   ├── analytics/
│   │   │   └── responses/
│   │   ├── middleware/      # Express middleware
│   │   │   ├── auth.ts
│   │   │   ├── validate.ts
│   │   │   ├── errorHandler.ts
│   │   │   └── requestLogger.ts
│   │   ├── utils/           # Utilities
│   │   │   ├── asyncHandler.ts
│   │   │   ├── response.ts
│   │   │   └── jwt.ts
│   │   ├── socket/          # Socket.io setup
│   │   ├── routes/          # Route aggregation
│   │   ├── types/           # TypeScript types
│   │   ├── validators/      # Zod schemas
│   │   ├── app.ts           # Express app
│   │   └── server.ts        # Server entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── nodemon.json
│
├── packages/                 # Shared packages
│   ├── shared-types/        # Shared TypeScript types
│   ├── eslint-config/       # Shared ESLint config
│   └── tsconfig/            # Shared TypeScript config
│
├── .github/
│   └── workflows/
│       └── ci.yml           # CI/CD pipeline
│
├── .husky/                  # Git hooks
├── package.json             # Root package.json
├── pnpm-workspace.yaml      # pnpm workspace config
├── .prettierrc              # Prettier config
├── .gitignore
└── README.md
```

## 🛠️ Local Setup

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd polling-feedback-platform
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Setup environment variables**

Create `.env` files in both `client` and `server` directories:

**server/.env**

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/polling-platform
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-refresh-token-secret
JWT_REFRESH_EXPIRES_IN=30d
CLIENT_URL=http://localhost:5173
COOKIE_SECRET=your-cookie-secret
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

**client/.env**

```env
VITE_API_URL=http://localhost:5000/api/v1
```

4. **Start development servers**

```bash
# Start both frontend and backend
pnpm dev

# Or start individually
pnpm dev:client
pnpm dev:server
```

The application will be available at:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- API: http://localhost:5000/api/v1

## 📜 Available Scripts

### Root Level

- `pnpm dev` - Start both client and server in development mode
- `pnpm build` - Build both client and server for production
- `pnpm lint` - Lint all packages
- `pnpm lint:fix` - Fix linting issues
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check code formatting
- `pnpm typecheck` - Type check all packages

### Client

- `pnpm --filter client dev` - Start Vite dev server
- `pnpm --filter client build` - Build for production
- `pnpm --filter client preview` - Preview production build

### Server

- `pnpm --filter server dev` - Start with nodemon
- `pnpm --filter server build` - Compile TypeScript
- `pnpm --filter server start` - Start production server

## 🚢 Deployment

### Frontend (Vercel)

1. **Connect repository to Vercel**
2. **Configure build settings:**
   - Framework Preset: Vite
   - Root Directory: `client`
   - Build Command: `pnpm build`
   - Output Directory: `dist`
3. **Add environment variables:**
   - `VITE_API_URL`: Your backend API URL

### Backend (Railway/Render)

1. **Connect repository**
2. **Configure build settings:**
   - Root Directory: `server`
   - Build Command: `pnpm install && pnpm build`
   - Start Command: `pnpm start`
3. **Add environment variables:**
   - All variables from `server/.env.example`
   - Update `MONGO_URI` with production database
   - Update `CLIENT_URL` with production frontend URL
   - Generate secure secrets for JWT and cookies

### Database (MongoDB Atlas)

1. Create a MongoDB Atlas cluster
2. Whitelist deployment server IPs
3. Create database user
4. Get connection string and update `MONGO_URI`

## 🏗️ Architecture Decisions

### Monorepo Structure

- **Why**: Shared types, configs, and utilities between frontend and backend
- **Tool**: pnpm workspaces for efficient dependency management
- **Benefit**: Single source of truth, easier refactoring, better DX

### Feature-Based Frontend

- **Why**: Scalability and maintainability
- **Structure**: Each feature (auth, polls, analytics) has its own folder
- **Benefit**: Easy to locate code, clear boundaries, team-friendly

### Modular Backend

- **Why**: Separation of concerns, testability
- **Structure**: Modules contain routes, controllers, services, models
- **Benefit**: Easy to add features, clear responsibility

### Type Safety

- **Why**: Catch errors at compile time
- **Implementation**: TypeScript everywhere + shared types package
- **Benefit**: Better IDE support, fewer runtime errors

### API Communication

- **Frontend**: Axios with interceptors for auth and error handling
- **Backend**: RESTful API with versioning (/api/v1)
- **Real-time**: Socket.io for live poll updates
- **Validation**: Zod schemas on both ends

## 🔄 Frontend-Backend Communication

### REST API

```typescript
// Frontend (client/src/services/api.ts)
const api = new ApiService();
api.get('/polls'); // GET http://localhost:5000/api/v1/polls

// Backend (server/src/modules/polls/polls.routes.ts)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    // Handle request
  })
);
```

### WebSocket (Socket.io)

```typescript
// Frontend
const socket = io(API_URL);
socket.on('poll-update', (data) => {
  // Handle real-time update
});

// Backend
io.on('connection', (socket) => {
  socket.emit('poll-update', data);
});
```

### Authentication Flow

1. User logs in → Backend generates JWT
2. JWT stored in localStorage + httpOnly cookie
3. Axios interceptor adds JWT to requests
4. Backend middleware validates JWT
5. Protected routes check authentication

## 📈 Scaling Strategy

### Frontend

- **Code splitting**: React.lazy() for route-based splitting
- **CDN**: Deploy static assets to CDN
- **Caching**: TanStack Query for intelligent caching
- **Optimization**: Vite's built-in optimizations

### Backend

- **Horizontal scaling**: Stateless design allows multiple instances
- **Load balancing**: Use Nginx or cloud load balancer
- **Database**: MongoDB replica sets for read scaling
- **Caching**: Redis for session storage and caching
- **Rate limiting**: Prevent abuse and ensure fair usage

### Real-time

- **Socket.io adapter**: Redis adapter for multi-server support
- **Room-based**: Users join specific poll rooms
- **Selective updates**: Only emit to relevant clients

## 🔐 Security

- **Helmet**: Security headers
- **CORS**: Configured for specific origins
- **Rate limiting**: Prevent brute force attacks
- **JWT**: Secure token-based authentication
- **Input validation**: Zod schemas on all inputs
- **MongoDB injection**: Mongoose sanitization
- **XSS protection**: React's built-in escaping

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Team

Built with ❤️ by the development team.

---

**Note**: This is Step 1 - Foundation setup. Business logic, authentication, poll management, analytics, and real-time features will be implemented in subsequent steps.
