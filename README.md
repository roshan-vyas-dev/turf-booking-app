# TurfBook — Turf Booking & Management Platform

## 🚀 Live Demo

**Live Website:** https://turf-booking-app-gray.vercel.app/

TurfBook is a full-stack MERN application that allows users to discover turfs, check available time slots, and book their preferred turfs online.

The platform includes a dedicated admin dashboard for managing turfs and bookings, along with Razorpay Test Mode payment integration.

Built using MongoDB, Express.js, React.js, and Node.js.

## Features

### User Features
- User registration and login with JWT authentication
- Browse available turfs
- Search and filter turfs
- View turf details and available time slots
- Book turfs by selecting a date and time slot
- Prevent duplicate bookings for the same turf, date, and time slot
- Online payment integration using Razorpay Test Mode
- View booking history
- Cancel bookings
- Track payment and refund statuses

### Admin Features
- Secure admin dashboard
- View booking statistics and revenue
- Create, edit, and delete turfs
- Manage turf images and available time slots
- View and manage customer bookings
- Cancel bookings
- Process refund status updates

### Security
- Password hashing using bcrypt
- JWT-based authentication
- Role-based authorization
- Protected frontend routes
- Backend authorization for admin operations

## Technologies Used

### Frontend
- React.js
- React Router DOM
- Tailwind CSS
- Axios
- Vite
- Razorpay Checkout (Test Mode)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt
- Cloudinary
- Razorpay API (Test Mode)

### Database & Deployment
- MongoDB Atlas
- Vercel (Frontend)
- Render (Backend)

### Development Tools
- Git and GitHub
- Postman
- Visual Studio Code

## Screenshots

### Home Page
![TurfBook Home](screenshots/home.png)

### Turf Details
![Turf Details](screenshots/turf-details.png)

### Customer Bookings
![My Bookings](screenshots/my-bookings.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

## Project Structure

```text
Turf Booking App/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   └── package.json
│
└── README.md
```

The backend handles authentication, turf management, bookings, payments, and database operations.

The frontend provides the customer interface and admin dashboard.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/roshan-vyas-dev/turf-booking-app.git
cd turf-booking-app
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the required environment variables.

Start the backend development server:

```bash
npm run dev
```

The backend runs on `http://localhost:5000` by default.

### 3. Frontend Setup

Open another terminal from the project root directory:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder and configure the required environment variables.

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal to access TurfBook.

The frontend currently connects to the backend at `http://localhost:5000`.

## Environment Variables

TurfBook requires environment variables for database connectivity, authentication, payment processing, and image storage.

### Backend `.env`

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_SECRET=your_razorpay_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### Frontend `.env`

Create a `.env` file inside the `frontend` folder:

```env
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

**Important:**
- Replace the placeholder values with your own credentials.
- Never upload `.env` files or expose secret keys on GitHub.
- Keep Razorpay in Test Mode during development.
- Ensure MongoDB Atlas and Cloudinary credentials are configured correctly.

## API Overview

The backend provides REST APIs for authentication, turf management, bookings, payments, and admin operations.

| Module | Endpoint | Description |
|---|---|---|
| Authentication | `/api/auth` | User registration and login |
| Turfs | `/api/turfs` | Browse and manage turfs |
| Bookings | `/api/bookings` | Create, view, and cancel bookings |
| Payments | `/api/payments` | Create payment orders and verify payments |
| Users | `/api/users` | User-related operations |
| Admin | `/api/admin` | Admin dashboard operations |

### Authentication

Protected endpoints require a JWT access token in the Authorization header:

```http
Authorization: Bearer <your_token>
```

Admin-only operations require an authenticated admin account.

## Payment Integration

TurfBook integrates Razorpay Checkout for online payments.

### Payment Flow

1. Customers create a booking by selecting a turf, date, and time slot.
2. Customers open My Bookings and select Pay Now.
3. The backend creates a Razorpay payment order.
4. Razorpay Checkout handles the payment.
5. The backend verifies the payment signature.
6. Successful payments update the booking to `confirmed` and payment status to `paid`.
7. Failed payments are recorded, and customers can retry payment.

### Cancellation and Refund Tracking

- Customers can cancel their bookings.
- Paid bookings are marked with refund status `pending`.
- Admins can update the refund status to `refunded`.
- Unpaid cancelled bookings do not require refunds.

**Note:** Razorpay is currently configured in Test Mode. Refund processing in this project updates refund status for tracking; it does not initiate an actual money transfer through Razorpay.

## Testing

The application has been manually tested during development.

### Verified Functionality
- User registration and login
- Admin authentication and authorization
- Protected customer and admin routes
- Turf creation, editing, and deletion
- Available time slot management
- Booking creation and double-booking prevention
- Razorpay test payment success
- Payment failure handling and retry
- Paid and unpaid booking cancellation
- Refund status management
- Admin-only refund authorization
- Responsive frontend layouts
- Frontend production build
- Backend server and MongoDB connection

## Author

**Roshan Vyas**

- GitHub: [roshan-vyas-dev](https://github.com/roshan-vyas-dev)

## Future Improvements

- Deploy the application for public access.
- Integrate actual Razorpay refund processing.
- Add automated backend and frontend tests.

## License

This project was developed for learning and portfolio purposes.
