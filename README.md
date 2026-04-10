# Footprint Logger Platform 🍃

The **Footprint Logger Platform** is a full-stack web application developed as a capstone project for a local South African environmental group. The primary goal of this project is to help individuals track, visualise, and reduce their daily carbon emissions across three key areas: **Food, Transport, and Energy**.

By providing data-driven insights, the platform empowers our community to make more sustainable choices, whether it's opting for public transport over a private vehicle or managing energy consumption more effectively during peak times.

## 🚀 Key Features

-   **Secure User Authentication:** Register and log in safely using JWT (JSON Web Tokens).
-   **Activity Logging:** Track daily activities such as commuting, meal choices (like that Sunday braai), and energy usage.
-   **Interactive Dashboard:** Visualise your footprint using dynamic bar charts powered by **Chart.js**.
-   **Insight Engine:** Receive personalised tips based on your highest emission categories to help you reduce your impact.
-   **Community Benchmarking:** See how your footprint compares to the community average to encourage collective change.

## 🛠️ Tech Stack

-   **Backend:** Node.js & Express
-   **Database:** MongoDB Atlas (Cloud Database)
-   **Frontend:** Vanilla JavaScript, HTML5, & CSS3
-   **Visualisation:** Chart.js
-   **Authentication:** JWT & Bcryptjs

## 📂 Project Structure

```text
footprint-logger-backend/
├── config/             # Database connection logic
├── controllers/        # Business logic for Auth and Activities
├── middleware/         # Security and Error handling
├── models/             # Mongoose schemas (User, ActivityLog)
├── routes/             # API endpoint definitions
├── public/             # Frontend files (HTML, CSS, JS)
├── .env                # Environment variables (Private)
└── server.js           # Application entry point
```

## ⚙️ Installation & Setup

To get this project running on your local machine, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd footprint-logger-backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root directory and add the following:
    ```env
    PORT=5000
    NODE_ENV=development
    MONGO_URI=your_mongodb_atlas_connection_string
    JWT_SECRET=your_super_secret_key
    ```

4.  **Run the application:**
    ```bash
    # Run in development mode (with nodemon)
    npm run dev

    # Run in production mode
    npm start
    ```

5.  **Access the Frontend:**
    Open `index.html` in your browser or use a VS Code extension like **Live Server**.

## 📝 License

This project is licensed under the ISC License.

---
*Built with ❤️ for a greener South Africa.*