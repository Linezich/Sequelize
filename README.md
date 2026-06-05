# My First Full-Stack CRUD App

This project is a small user management app and also my first GitHub repository experience. It is not meant to be a production-level application, but it was a great learning project for connecting a frontend, backend, and database together.

The frontend is built with React, Vite, and TypeScript. The backend is built with Express, Sequelize, and MySQL.

## What I Built

- A form for adding users
- A table for displaying users
- Edit and delete actions
- A REST API with Express
- A MySQL connection using Sequelize
- Environment variables for database configuration

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Express
- Sequelize
- MySQL

## Project Structure

```txt
Frontend/       React + TypeScript frontend
sequelizeback/  Express + Sequelize backend
```

## Running The Project

### Backend

```bash
cd sequelizeback
npm install
cp .env.example .env
npm start
```

Before starting the backend, update `sequelizeback/.env` with your own MySQL database credentials.

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

The frontend expects the backend to run on:

```txt
http://localhost:3000
```

## Environment Variables

Create a local `.env` file inside `sequelizeback` using the example file:

```env
DB_NAME=your_database_name
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
PORT=3000
```

## Note

This project is mainly about practice, learning, and getting comfortable with GitHub for the first time. There are many things that could be improved in the future, but it was an important step in understanding how a full-stack app works.
