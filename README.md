# Personal Finance App

A full-stack personal finance application built with Java, Spring Boot, React, and PostgreSQL.

The application allows users to create, view, update, and delete financial transactions. Users can also filter transactions by category and view the total amount for the selected category.

## Screenshot

![Personal Finance App](screenshots/screenshot.png)

## Tech Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Web
- PostgreSQL
- Flyway
- MapStruct
- Maven

### Frontend
- React
- JavaScript
- Vite
- HTML / CSS

### Tools
- Docker / Docker Compose
- Git / GitHub
- IntelliJ IDEA

## Features

- Create new financial transactions
- View all saved transactions
- Edit existing transactions
- Delete transactions
- Filter transactions by category
- Calculate the total amount for the selected category
- Form validation for required fields and transaction amounts
- Persistent storage using PostgreSQL

## Prerequisites

To run this application locally, you will need:

- Java 17 or newer (JDK)
- Maven
- Node.js and npm
- Docker Desktop with Docker Compose

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/pcharles89/personal-finance-app.git
cd personal-finance-app
```

### 2. Start the Database


Create a `.env` file in the project root with the following variables:

```env
DB_NAME=finance_db
DB_USERNAME=finance_user
DB_PASSWORD=your_local_password
```

Replace `your_local_password` with a password of your choice. These values are used by Docker Compose to configure PostgreSQL.

Make sure Docker Desktop is running.

From the project root, run:

```bash
docker compose up -d
```

This starts the PostgreSQL database container.


### 3. Start the Backend

Open a new terminal and navigate to the backend directory:

```bash
cd backend/finance-api
```

Before starting the backend, configure the `DB_USERNAME` and `DB_PASSWORD` environment variables in your terminal or IDE. Use the same values specified in your root `.env` file.

For example, in Windows PowerShell:

```powershell
$env:DB_USERNAME="finance_user"
$env:DB_PASSWORD="your_local_password"
```

Replace `your_local_password` with the password you chose in your `.env` file.


Start the Spring Boot application using the Maven wrapper:

```bash
./mvnw spring-boot:run
```

The backend API will be available at `http://localhost:8080`.


### 4. Start the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the JavaScript dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser to use the application.
