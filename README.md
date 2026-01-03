# ILMS - Intelligent Library Management System

A production-ready React frontend application for an intelligent library management system with AI-powered book recommendations.

## 🚀 Features

- **Authentication System**: Secure login/register with JWT tokens
- **Protected Routing**: Route guards for authenticated access
- **Book Catalog**: Browse and search books with responsive grid layout
- **AI Recommendations**: Personalized book suggestions based on borrowing history
- **Admin Dashboard**: Real-time system statistics and metrics
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Full-Stack Architecture**: Built with React (Frontend) and Node.js/Express (Backend)

## 🛠️ Tech Stack

### Frontend
- **React 19**: Modern UI library with Hooks
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API requests
- **React Router DOM**: Client-side routing

### Backend (Separate Service)
- **Node.js & Express**: RESTful API server
- **MongoDB**: NoSQL database for flexible data storage
- **JWT**: Stateless authentication

## 📋 Prerequisites

- Node.js 18+
- npm 9+
- MongoDB (for local backend)

## 🛠️ Installation

### Frontend Setup

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your backend URL
# VITE_API_BASE_URL=http://localhost:8000/api
```

### Backend Setup
*Ensure your backend service is running on port 8000 (or update the `.env` accordingly).*

## 🏃 Running the Application

### Development Server
```bash
npm run dev
```
Server will start at `http://localhost:5173`

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── BookCard.jsx
│   ├── ErrorAlert.jsx
│   ├── LoadingSpinner.jsx
│   ├── ProtectedRoute.jsx
│   └── RecommendationRow.jsx
├── context/            # React context providers
│   └── AuthContext.jsx
├── layouts/            # Page layouts
│   ├── AuthLayout.jsx
│   └── DashboardLayout.jsx
├── pages/              # Route components
│   ├── AdminDashboard.jsx
│   ├── CatalogPage.jsx
│   ├── DashboardPage.jsx
│   ├── LoginPage.jsx
│   └── RegisterPage.jsx
├── services/           # API service layer
│   ├── apiClient.js
│   ├── bookService.js
│   ├── recommendationService.js
│   └── statsService.js
├── App.jsx
├── AppRouter.jsx
└── index.css
```

## 🔌 Backend API Integration

The frontend is configured to communicate with a REST API at `VITE_API_BASE_URL`.

### Key Endpoints

#### Authentication
- `POST /auth/login/` - Login user
- `POST /auth/register/` - Register new user

#### Books
- `GET /books/` - List all books
- `GET /books/:id/` - Get single book details
- `GET /books/search/?q=query` - Search books

#### Recommendations
- `GET /recommendations/me/` - Get AI recommendations for current user

#### Statistics
- `GET /stats/` - Get dashboard statistics (Admin only)

## 🎨 Styling

- **Framework**: Tailwind CSS v3.4.1
- **Color Palette**:
  - Primary: Indigo (#4f46e5)
  - Secondary: Slate (#64748b)

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

## 🧪 Testing

### Without Backend
The application will handle API errors gracefully, showing error messages or empty states where appropriate.

### With Backend
1. Ensure backend is running at the URL specified in `.env`
2. Navigate to `http://localhost:5173`
3. Register a new user or login
4. Browse the catalog, view recommendations, and check admin stats

## 👥 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is part of the ILMS system.
