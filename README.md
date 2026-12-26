# AI Smart Code Translator

An AI-powered code assistant built using the MERN stack and Google Gemini. It helps developers translate, analyze, optimize, and understand code using generative AI.

## Features

- **Code Translation:** Convert code from one programming language to another.
- **Code Analysis:** Understand code functionality, time complexity, and space complexity.
- **Code Optimization:** Improve code readability and efficiency.
- **Code Explanation:** Get understandable explanations of code.
- **Google Authentication:** Secure sign-in using Google OAuth.
- **History Management:** View previous operations, inspect results, and delete history.
- **Monaco Editor:** Write and edit code with syntax highlighting.
- **MongoDB Integration:** Persist user information and code operation history.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- Vite
- Monaco Editor
- CSS
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Google Gemini API
- JSON Web Tokens
- Google OAuth

## Project Structure

```text
AI_Smart_Code_Translator/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
├── server/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Ansar9493/AI_Smart_Code_Translator.git
cd AI_Smart_Code_Translator
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

```bash
cd ../server
npm install
```

### 4. Configure environment variables

Create the required `.env` files in the `client` and `server` directories.

Configure your Google OAuth credentials, Gemini API key, MongoDB connection string, and JWT settings using the variable names expected by the application.

Never upload actual API keys or credentials to GitHub.

### 5. Start the backend

From the `server` directory:

```bash
npm start
```

### 6. Start the frontend

From the `client` directory:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Security

- Environment files are excluded through `.gitignore`.
- API keys and database credentials should remain private.
- Authentication is handled using Google OAuth and JWT.

## Author

**Ansar Basha Gajula**

GitHub: https://github.com/Ansar9493

LinkedIn: https://linkedin.com/in/ansar-basha-gajula/


---

## 📸 Application Screenshots

### 1. Home Page
![Home Page](screenshots/home.png)

### 2. Code Translation
![Code Translation](screenshots/translation.png)

### 3. Code Analysis
![Code Analysis](screenshots/analysis.png)

### 4. Operation History
![Operation History](screenshots/history.png)



---

## 🏗️ Project Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Monaco Code Editor]
    B --> D[Axios API Requests]
    D --> E[Node.js Express Backend]
    E --> F[Authentication Middleware]
    F --> G[Controllers]

    G --> H[Translation Service]
    G --> I[Analysis Service]
    G --> J[Optimization Service]
    G --> K[Explanation Service]

    H --> L[Google Gemini API]
    I --> L
    J --> L
    K --> L

    G --> M[History Service]
    M --> N[(MongoDB Atlas)]
    B --> O[Google OAuth Login]
```
