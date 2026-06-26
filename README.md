# KrypTic

KrypTic is a full-stack password manager built with the MERN stack that allows users to securely store and manage their website credentials through a clean and responsive interface.

## Features

- Store website credentials
- View saved passwords in a structured table
- Copy website URL, username, and password with one click
- Show/Hide password while entering
- Edit existing credentials
- Delete saved credentials
- Toast notifications for user actions
- MongoDB database integration
- RESTful API built with Express.js
- Responsive UI with Tailwind CSS

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- React Toastify
- Lord Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Installation

### Clone the repository

```bash
git clone <repository-url>
cd kryptic
```

### Install dependencies

Frontend

```bash
cd client
npm install
```

Backend

```bash
cd server
npm install
```

### Start the application

Backend

```bash
npm run dev
```

Frontend

```bash
npm run dev
```

## Project Structure

```
client/
├── src/
│   ├── components/
│   ├── pages/
│   └── App.jsx

server/
├── controllers/
├── models/
├── routes/
├── config/
└── server.js
```

## Future Improvements

- User Authentication with JWT
- Password Encryption
- Search and Filter
- Password Generator
- Category-wise Organization
- Dark Mode
- Cloud Deployment

## License

This project is licensed under the MIT License.
