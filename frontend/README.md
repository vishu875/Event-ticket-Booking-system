# Event Booking Frontend - React Application

A modern, responsive React frontend for the Event Booking system, built with Vite, Tailwind CSS, and optimized for performance and user experience.

## 🌟 Features

- **Modern React**: Built with React 18 and modern hooks
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **User Authentication**: JWT-based auth with context management
- **Real-time Updates**: Dynamic event and booking management
- **Form Validation**: Client-side validation for better UX
- **Error Handling**: Comprehensive error boundaries and feedback
- **Loading States**: Smooth loading indicators and transitions
- **Routing**: Client-side routing with React Router DOM

## 🚀 Tech Stack

- **React 18** - Modern UI library with concurrent features
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Declarative routing for React
- **Axios** - Promise-based HTTP client
- **Lucide React** - Beautiful icon library
- **Context API** - State management for user authentication

## 📦 Installation

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- Backend server running on port 5000

### Setup

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

### Environment Variables

Create a `.env` file in the frontend root:

```env
# Backend API URL
VITE_GRAPHQL_URL=http://localhost:5000/graphql

# App Configuration
VITE_APP_NAME=Event Booking System
VITE_APP_VERSION=1.0.0

# Development
VITE_DEBUG=true
```

## 📁 Project Structure

```
frontend/
├── public/
│   └── vite.svg                 # Vite logo
├── src/
│   ├── assets/
│   │   └── react.svg            # React logo
│   ├── components/              # Reusable UI components
│   │   ├── Input.jsx            # Styled input component
│   │   ├── Backdrop/
│   │   │   └── Backdrop.jsx     # Modal backdrop
│   │   ├── Events/
│   │   │   ├── EventItem.jsx    # Individual event card
│   │   │   └── EventList.jsx    # Events grid container
│   │   ├── Modal/
│   │   │   └── Modal.jsx        # Reusable modal component
│   │   └── Spinner/
│   │       └── Spinner.jsx      # Loading spinner
│   ├── context/
│   │   └── UserContext.jsx      # User authentication context
│   ├── hooks/
│   │   ├── useLogout.jsx        # Logout functionality hook
│   │   └── useUserAuth.jsx      # Authentication hook
│   ├── pages/
│   │   ├── Auth/
│   │   │   ├── Login.jsx        # Login page
│   │   │   └── SignUp.jsx       # Registration page
│   │   └── Main/
│   │       ├── Events.jsx       # Main events dashboard
│   │       └── Home.jsx         # Home page
│   ├── services/
│   │   ├── authQuery.js         # Authentication GraphQL queries
│   │   └── eventQuery.js        # Event GraphQL queries
│   ├── utils/
│   │   ├── apiPaths.js          # API endpoint constants
│   │   ├── axiosInstance.js     # Configured axios instance
│   │   └── helper.js            # Utility functions
│   ├── App.jsx                  # Main app component
│   ├── index.css                # Global styles with Tailwind
│   └── main.jsx                 # App entry point
├── eslint.config.js             # ESLint configuration
├── index.html                   # HTML template
├── package.json                 # Dependencies and scripts
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.js           # Tailwind CSS configuration
└── vite.config.js               # Vite configuration
```

## 🎨 Components

### Core Components

#### `<Input />` - Styled Input Component

```jsx
<Input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>
```

#### `<Modal />` - Reusable Modal

```jsx
<Modal
  title="Create New Event"
  canCancel
  canConfirm
  onCancel={closeModal}
  onConfirm={handleSubmit}
  confirmText="Create Event"
>
  {/* Modal content */}
</Modal>
```

#### `<EventList />` - Events Grid

```jsx
<EventList
  events={events}
  authUserId={userId}
  onViewDetail={handleViewDetail}
/>
```

#### `<EventItem />` - Individual Event Card

```jsx
<EventItem event={event} authUserId={userId} onDetail={onViewDetail} />
```

### Layout Components

#### `<Backdrop />` - Modal Overlay

```jsx
<Backdrop onClick={closeModal} />
```

#### `<Spinner />` - Loading Indicator

```jsx
<Spinner />
```

## 🔧 Hooks

### `useUserAuth` - Authentication Hook

```javascript
// Automatically redirects to login if not authenticated
// Validates JWT token and user session
const { user, loading } = useUserAuth();
```

### `useLogout` - Logout Hook

```javascript
const { handleLogout, isLoading } = useLogout();

// Usage
<button onClick={handleLogout}>
  {isLoading ? "Logging out..." : "Logout"}
</button>;
```

## 🌐 Context Management

### UserContext

```javascript
// Provides user state across the application
const { user, setUser, loading, setLoading } = useContext(UserContext);

// User object structure
{
  id: "user_id",
  fullName: "John Doe",
  email: "john@example.com",
  token: "jwt_token"
}
```

## 📡 API Integration

### GraphQL Queries and Mutations

#### Authentication Queries (`/services/authQuery.js`)

```javascript
// User registration
export const SIGNUP_MUTATION = `
  mutation CreateUser($userInput: UserInput) {
    createUser(userInput: $userInput) {
      _id
      fullName
      email
    }
  }
`;

// User login
export const LOGIN_MUTATION = `
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      userId
      token
      tokenExpiration
    }
  }
`;
```

#### Event Queries (`/services/eventQuery.js`)

```javascript
// Get all events
export const GET_ALL_EVENTS_QUERY = `
  query {
    events {
      _id
      title
      description
      price
      date
      creator {
        _id
        fullName
      }
    }
  }
`;

// Create new event
export const CREATE_EVENT_MUTATION = `
  mutation CreateEvent($eventInput: EventInput) {
    createEvent(eventInput: $eventInput) {
      _id
      title
      description
      price
      date
      creator {
        _id
        fullName
      }
    }
  }
`;

// Book event
export const BOOK_EVENT_MUTATION = `
  mutation BookEvent($eventId: ID!) {
    bookEvent(eventId: $eventId) {
      _id
      createdAt
      updatedAt
    }
  }
`;
```

### Axios Configuration (`/utils/axiosInstance.js`)

```javascript
// Configured instance with interceptors
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_GRAPHQL_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for auth token
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// GraphQL request helper
export const graphqlRequest = async (query, variables = {}) => {
  const response = await axiosInstance.post("", {
    query,
    variables,
  });
  return response.data;
};
```

## 🎯 Pages

### Authentication Pages

#### Login Page (`/pages/Auth/Login.jsx`)

- Email/password authentication
- Form validation
- JWT token storage
- Redirect to events page on success
- Link to registration page

#### SignUp Page (`/pages/Auth/SignUp.jsx`)

- User registration form
- Full name, email, password fields
- Client-side validation
- Automatic login after registration
- Link to login page

### Main Application Pages

#### Events Page (`/pages/Main/Events.jsx`)

- Display all available events
- Create new events (authenticated users)
- Book events
- View event details
- User profile and logout
- Real-time updates

## 🎨 Styling

### Tailwind CSS Configuration

```javascript
// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0fdf4",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
```

### Global Styles (`/src/index.css`)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    box-sizing: border-box;
  }

  body {
    font-family: "Inter", sans-serif;
    line-height: 1.6;
  }
}

@layer components {
  .btn-primary {
    @apply bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors;
  }

  .btn-secondary {
    @apply bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors;
  }
}
```

## 🔒 Authentication Flow

1. **Registration**: User creates account with full name, email, password
2. **Login**: User authenticates with email/password
3. **Token Storage**: JWT token stored in localStorage
4. **Route Protection**: `useUserAuth` hook protects authenticated routes
5. **Auto-redirect**: Unauthenticated users redirected to login
6. **Token Validation**: Automatic token validation on app load
7. **Logout**: Token removal and redirect to login

## 📱 Responsive Design

### Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Mobile-First Approach

```jsx
// Example responsive component
<div
  className="
  grid 
  grid-cols-1 
  sm:grid-cols-2 
  lg:grid-cols-3 
  xl:grid-cols-4 
  gap-6
"
>
  {events.map((event) => (
    <EventItem key={event._id} event={event} />
  ))}
</div>
```

## ⚡ Performance Optimizations

1. **Vite Build Tool**: Fast development server and optimized builds
2. **Code Splitting**: Dynamic imports for route-based splitting
3. **Lazy Loading**: Components loaded on demand
4. **Memoization**: React.memo and useMemo for expensive operations
5. **Image Optimization**: Optimized image formats and lazy loading
6. **Bundle Analysis**: Built-in bundle analyzer

## 🧪 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix
```

### Development Server

- **URL**: `http://localhost:5173`
- **Hot Module Replacement**: Instant updates without page refresh
- **Error Overlay**: In-browser error display
- **TypeScript Support**: Built-in TypeScript support

### ESLint Configuration

```javascript
// eslint.config.js
export default [
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      react: reactPlugin,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      "react/jsx-no-target-blank": "off",
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },
];
```

## 🎯 User Experience Features

1. **Loading States**: Spinners and skeleton screens
2. **Error Boundaries**: Graceful error handling
3. **Form Validation**: Real-time validation feedback
4. **Success Messages**: User feedback for actions
5. **Responsive Design**: Seamless mobile experience
6. **Accessibility**: WCAG compliant components
7. **Keyboard Navigation**: Full keyboard support

## 🚀 Build & Deployment

### Production Build

```bash
npm run build
```

### Build Output

```
dist/
├── index.html
├── assets/
│   ├── index.[hash].js
│   ├── index.[hash].css
│   └── [other-assets]
└── vite.svg
```

### Deployment Options

#### Netlify

```bash
# Build command
npm run build

# Publish directory
dist
```

#### Vercel

```bash
# Framework Preset: Vite
# Build Command: npm run build
# Output Directory: dist
```

#### GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts
"deploy": "gh-pages -d dist"

# Deploy
npm run build && npm run deploy
```

## 🔧 Configuration Files

### Vite Configuration (`vite.config.js`)

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: "dist",
    sourcemap: true,
  },
});
```

### PostCSS Configuration (`postcss.config.js`)

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

## 🐛 Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure backend CORS is configured for frontend URL
2. **Token Expiration**: Handle token refresh or re-authentication
3. **Build Errors**: Check dependencies and Node.js version
4. **Environment Variables**: Ensure .env file is properly configured

### Debug Mode

```javascript
// Enable debug mode in .env
VITE_DEBUG = true;

// Use in components
if (import.meta.env.VITE_DEBUG) {
  console.log("Debug info:", data);
}
```

## 📄 License

ISC License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📞 Support

For issues and questions:

- Create an issue on GitHub
- Check existing documentation
- Review the backend API documentation
