# SupportHub

An internal IT support platform that allows employees to submit support requests and enables administrators to manage and track them.

## Live Demo

**Try SupportHub online:**

[https://supporthub-three.vercel.app/auth/login](https://supporthub-three.vercel.app/auth/login)

## Features

### Employee

- Create a new support request.
- View personal support requests.
- View request details and comments.
- Track request status and priority.
- View dashboard statistics and recent requests.
- Manage account authentication.

### Administrator

- View all employee support requests.
- View request details.
- Update request status.
- Communicate through request comments.

### Authentication

- Employee registration and login.
- Email verification.
- Forgot and reset password.
- Access and refresh token handling.
- Role-based access control.

## Tech Stack

**Frontend**

- Vue 3
- Vue Router
- Pinia
- Axios
- Bootstrap

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Multer
- Nodemailer

## Project Structure

```text
supporthub/
├── backend/
│   ├── controller/
│   ├── models/
│   ├── repositories/
│   ├── services/
│   ├── routes/
│   ├── middlewares/
│   └── utils/
│
├── frontend/
│   └── src/
│       ├── api/
│       ├── assets/
│       ├── components/
│       ├── router/
│       ├── services/
│       ├── stores/
│       └── views/
│
└── README.md
```

## Installation and Setup

### 1. Backend

```bash
cd backend
npm install
```

Create a `.env` file based on `.env.example` and configure:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN=your_access_token_secret
REFRESH_TOKEN=your_refresh_token_secret
```

Start the backend:

```bash
npm run dev
```

### 2. Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file and configure:

```env
VITE_API_URL=http://localhost:8000
```

Start the frontend:

```bash
npm run dev
```

## Security

- Environment variables are used to protect sensitive configuration.
- Authentication uses HTTP-only cookies.
- Protected routes enforce authentication and authorization.
- Rate limiting is applied to API requests.

**Note:** Never commit real credentials or `.env` files to the repository.
