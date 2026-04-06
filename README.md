# PollVibe - Multi-Theme Voting Application

PollVibe is a modern, full-stack voting application featuring an advanced dynamic multi-theme visual system. The frontend is built on **Angular 18** with a robust CSS-variable design system, and the backend is powered by **Spring Boot** with a **MySQL** database.

## Features

- **Multi-Theme System**: Built-in support for three distinct visual aesthetics that can be toggled in real-time.
  - ☀️ **Light Mode (Pure Cloud)**: Clean layout with soft blue accents, high legibility, and minimalistic shadows.
  - 🌙 **Dark Mode (Deep Galaxy)**: Deep purple/blue hues, glassmorphism card effects, and soft glowing elements.
  - 🎨 **Colorful Mode (Neon Cyberpunk)**: High-contrast black backdrop featuring vibrant neon cyan and magenta borders/shadows.
- **Dynamic Backgrounds**: Responsive, animated mesh gradients that fluidly adapt their colors based on the active theme.
- **Real-Time Data**: Fully integrated with a Spring Boot REST API for tracking and registering live votes in a MySQL database.
- **Modern State Management**: Uses Angular 18 Signals to effortlessly manage theme state and reactivity.

## Tech Stack

- **Frontend**: Angular 18, TypeScript, Bootstrap 5 (for grid/layout), HTML5, Vanilla CSS Variables.
- **Backend**: Spring Boot 3, Java, Spring Data JPA.
- **Database**: MySQL.

## Setup & Installation

### Prerequisites
- Node.js (v18+)
- Java (v17+) & Maven
- MySQL Server

### 1. Database Configuration
Ensure MySQL is running on port 3306. The backend connects to a database named `voting-app`.
Create the database in MySQL:
```sql
CREATE DATABASE `voting-app`;
```
Ensure your `DB_PASSWORD` environment variable is set before running the backend.

### 2. Running the Backend (Spring Boot)
Open a terminal in the root directory (where `mvnw` is located) and run:
```bash
./mvnw clean spring-boot:run
```
*(On Windows, use `mvnw.cmd clean spring-boot:run`)*
The API will be available at `http://localhost:8080/api/polls`.

### 3. Running the Frontend (Angular)
In a separate terminal, navigate into the `poll-app` directory and start the Angular dev server:
```bash
cd poll-app
npm install
npm start
```
Navigate to `http://localhost:4200/` in your browser. The app will automatically reload if you change any of the source files.

## Credits
Designed and maintained with a focus on modern web aesthetics and Angular best practices.
