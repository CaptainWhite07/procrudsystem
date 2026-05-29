# Pro CRUD System

A sleek, lightweight, and modern asynchronous CRUD (Create, Read, Update, Delete) application built using native web technologies and PHP.

## 🚀 Features

- **Single-Class JS Architecture:** Core logic is consolidated into a clean, object-oriented JavaScript class.
- **Modern UI:** Styled using raw Bootstrap 5 utilizing native `<dialog>` modals for forms.
- **Prepared Statements:** Secure backend interaction using MySQLi prepared statements to prevent SQL Injection.
- **JSON API:** Fully decoupled frontend and backend communication via a JSON API controller.

## 🛠️ Tech Stack

- **Frontend:** HTML5, JavaScript (ES6+), Bootstrap 5 (via CDN)
- **Backend:** PHP 8+ (Strict Types enabled)
- **Database:** MySQL / MariaDB (MySQLi)

## 📦 Installation & Setup

1. **Clone the Repository:**
   Place the project folder inside your local server directory (e.g., `C:/xampp/htdocs/procrudsystem`).

2. **Database Configuration:**
   - Open phpMyAdmin or your MySQL console.
   - Create a database named `procrudsystem`.
   - Run the following SQL schema to set up the `users` table:

   ```sql
   CREATE TABLE users (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       age INT NOT NULL
   );
   ```

3. **Run the Project:**
   - Start Apache and MySQL via the XAMPP Control Panel.
   - Open your browser and navigate to `http://localhost/procrudsystem/`.
