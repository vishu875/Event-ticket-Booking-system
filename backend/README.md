# Event Booking Backend - GraphQL API

A robust GraphQL API backend built with Node.js, Express, and MongoDB for managing events and bookings with user authentication.

## 🚀 Features

- **GraphQL API**: Modern query language for efficient data fetching
- **JWT Authentication**: Secure token-based authentication
- **MongoDB Integration**: Flexible NoSQL database with Mongoose ODM
- **DataLoader Pattern**: Optimized database queries with batch loading
- **CORS Support**: Cross-origin resource sharing configuration
- **Password Security**: bcryptjs for secure password hashing
- **Development Tools**: Nodemon for auto-reload during development

## 📦 Technologies

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **GraphQL** - Query language and runtime
- **graphql-http** - GraphQL HTTP server middleware
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing library
- **DataLoader** - Batching and caching layer
- **Ruru** - GraphQL IDE for testing

## 🛠️ Installation

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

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

Create a `.env` file in the backend root:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/event-booking
DB_NAME=event-booking

# Authentication
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=24h

# Server
PORT=5000
NODE_ENV=development

# CORS
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

## 📊 Database Models

### User Model (`/models/user.js`)

```javascript
{
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  createdEvents: [{
    type: Schema.Types.ObjectId,
    ref: "Event"
  }]
}
```

### Event Model (`/models/event.js`)

```javascript
{
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  creator: {
    type: Schema.Types.ObjectId,
    ref: "User"
  }
}
```

### Booking Model (`/models/booking.js`)

```javascript
{
  event: {
    type: Schema.Types.ObjectId,
    ref: "Event"
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User"
  }
}
// With automatic timestamps (createdAt, updatedAt)
```

## 🔧 GraphQL Schema

### Types

#### User Type

```graphql
type User {
  _id: ID!
  fullName: String!
  email: String!
  password: String
  createdEvents: [Event!]
}
```

#### Event Type

```graphql
type Event {
  _id: ID!
  title: String!
  description: String!
  price: Float!
  date: String!
  creator: User!
}
```

#### Booking Type

```graphql
type Booking {
  _id: ID!
  event: Event!
  user: User!
  createdAt: String!
  updatedAt: String!
}
```

#### Auth Data Type

```graphql
type AuthData {
  userId: ID!
  token: String!
  tokenExpiration: Int!
}
```

### Input Types

#### User Input

```graphql
input UserInput {
  fullName: String!
  email: String!
  password: String!
}
```

#### Event Input

```graphql
input EventInput {
  title: String!
  description: String!
  price: Float!
  date: String!
}
```

### Queries

```graphql
type RootQuery {
  events: [Event!]!
  bookings: [Booking!]!
  users: [User!]!
}
```

### Mutations

```graphql
type RootMutation {
  createEvent(eventInput: EventInput): Event
  createUser(userInput: UserInput): User
  bookEvent(eventId: ID!): Booking!
  cancelBooking(bookingId: ID!): Event!
  login(email: String!, password: String!): AuthData!
}
```

## 🔐 Authentication & Authorization

### Middleware (`/middleware/is-auth.js`)

- Validates JWT tokens from Authorization header
- Adds `isAuth` and `userId` to request context
- Allows public access to login/register mutations

### JWT Token Structure

```javascript
{
  userId: "user_id_from_database",
  email: "user@example.com",
  iat: 1234567890,
  exp: 1234567890
}
```

### Protected Operations

- `createEvent` - Requires authentication
- `bookEvent` - Requires authentication
- `cancelBooking` - Requires authentication
- `bookings` query - Requires authentication

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── graphql/
│   │   ├── resolvers/
│   │   │   ├── auth.js           # Authentication resolvers
│   │   │   ├── booking.js        # Booking resolvers
│   │   │   ├── events.js         # Event resolvers
│   │   │   ├── index.js          # Combined resolvers
│   │   │   └── merge.js          # DataLoader utilities
│   │   └── schema/
│   │       ├── auth.js           # Auth type definitions
│   │       ├── booking.js        # Booking type definitions
│   │       ├── event.js          # Event type definitions
│   │       ├── index.js          # Combined schema
│   │       ├── root.js           # Root queries/mutations
│   │       └── user.js           # User type definitions
│   ├── middleware/
│   │   └── is-auth.js            # JWT authentication
│   ├── models/
│   │   ├── booking.js            # Booking model
│   │   ├── event.js              # Event model
│   │   └── user.js               # User model
│   ├── utils/
│   │   └── date.js               # Date formatting utilities
│   └── index.js                  # Server entry point
├── nodemon.json                  # Nodemon configuration
└── package.json                  # Dependencies and scripts
```

## 🚀 API Endpoints

### GraphQL Endpoint

- **URL**: `http://localhost:5000/graphql`
- **Method**: POST
- **Content-Type**: application/json

### GraphQL Playground

- **URL**: `http://localhost:5000/ui`
- Interactive GraphQL IDE for testing queries and mutations

## 📝 Example Requests

### Register User

```graphql
mutation {
  createUser(
    userInput: {
      fullName: "John Doe"
      email: "john@example.com"
      password: "password123"
    }
  ) {
    _id
    fullName
    email
  }
}
```

### Login

```graphql
mutation {
  login(email: "john@example.com", password: "password123") {
    userId
    token
    tokenExpiration
  }
}
```

### Create Event (with auth header)

```graphql
# Headers: { "Authorization": "Bearer YOUR_JWT_TOKEN" }
mutation {
  createEvent(
    eventInput: {
      title: "Tech Conference 2024"
      description: "Annual technology conference with industry experts"
      price: 99.99
      date: "2024-12-15T09:00:00.000Z"
    }
  ) {
    _id
    title
    description
    price
    date
    creator {
      fullName
    }
  }
}
```

### Get All Events

```graphql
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
      email
    }
  }
}
```

### Book Event (with auth header)

```graphql
# Headers: { "Authorization": "Bearer YOUR_JWT_TOKEN" }
mutation {
  bookEvent(eventId: "EVENT_ID_HERE") {
    _id
    event {
      title
      price
    }
    user {
      fullName
    }
    createdAt
  }
}
```

### Get User Bookings (with auth header)

```graphql
# Headers: { "Authorization": "Bearer YOUR_JWT_TOKEN" }
query {
  bookings {
    _id
    event {
      title
      description
      price
      date
    }
    createdAt
    updatedAt
  }
}
```

## 🔧 DataLoader Implementation

The backend uses DataLoader to solve the N+1 query problem:

```javascript
// In merge.js
const eventLoader = new DataLoader((eventIds) => {
  return events(eventIds);
});

const userLoader = new DataLoader((userIds) => {
  return User.find({ _id: { $in: userIds } });
});
```

## 🧪 Development

### Scripts

```bash
# Start development server with auto-reload
npm run dev

# Run tests (when implemented)
npm test
```

### Nodemon Configuration

```json
{
  "watch": ["src"],
  "ext": "js,json",
  "ignore": ["src/**/*.test.js"],
  "exec": "node src/index.js"
}
```

## 📊 Performance Optimizations

1. **DataLoader**: Batches and caches database requests
2. **Connection Pooling**: MongoDB connection pooling via Mongoose
3. **Selective Field Resolution**: GraphQL resolves only requested fields
4. **JWT Stateless**: No server-side session storage
5. **CORS Optimization**: Configured for specific origins

## 🐛 Error Handling

The API includes comprehensive error handling for:

- Authentication failures
- Validation errors
- Database connection issues
- GraphQL schema validation
- Duplicate resource creation

## 🔧 Configuration Files

### nodemon.json

```json
{
  "watch": ["src"],
  "ext": "js,json",
  "ignore": ["src/**/*.test.js"],
  "exec": "node src/index.js"
}
```

## 🚀 Deployment

### Production Considerations

1. Set `NODE_ENV=production`
2. Use environment variables for sensitive data
3. Enable MongoDB authentication
4. Configure proper CORS origins
5. Set up monitoring and logging
6. Use PM2 or similar for process management

### Docker Deployment (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY src ./src
EXPOSE 5000
CMD ["node", "src/index.js"]
```

## 📄 License

ISC License - see LICENSE file for details.
