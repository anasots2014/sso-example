# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
# SSO Implementation Example

Complete Single Sign-On implementation with three projects:

1. **SSOInitiatorApp** - ASP.NET MVC Application (Port 5002)
2. **SSOAuthAPI** - Web API for Authentication (Port 5001)
3. **SSOReactApp** - React Application (Port 3000)

## Prerequisites

- .NET 6.0 SDK or later
- Node.js 16+ and npm
- Visual Studio Code
- Git

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/anasots2014/sso-example.git
cd sso-example
```

### 2. Setup Web API (SSOAuthAPI)

```bash
cd SSOAuthAPI/SSOAuthAPI
dotnet restore
dotnet run --urls="https://localhost:5001"
```

API will run on: https://localhost:5001

### 3. Setup ASP.NET MVC App (SSOInitiatorApp)

Open a new terminal:

```bash
cd SSOInitiatorApp/SSOInitiatorApp
dotnet restore
dotnet run --urls="https://localhost:5002"
```

MVC App will run on: https://localhost:5002

### 4. Setup React App (SSOReactApp)

Open a new terminal:

```bash
cd SSOReactApp
npm install
npm start
```

React App will run on: http://localhost:3000

## How to Test SSO Flow

### Option 1: Start from MVC App

1. Open https://localhost:5002
2. Click "Login with SSO"
3. You'll be redirected to React app (http://localhost:3000/callback)
4. Login with test credentials
5. You'll be redirected back to MVC app dashboard

### Option 2: Direct React Login

1. Open http://localhost:3000
2. Click "Go to Login Page"
3. Login with test credentials
4. View dashboard in React app

## Test Users

| Username | Password | Role |
|----------|----------|------|
| john.doe | password123 | Admin |
| jane.smith | password123 | User |
| demo | demo123 | User |

## API Endpoints

### Authentication Endpoints

- `POST /api/auth/login` - Login and get authorization code
- `POST /api/auth/token` - Exchange code for access token
- `POST /api/auth/authorize` - OAuth authorization endpoint

### User Endpoints

- `GET /api/user/me` - Get current user info (requires JWT token)
- `GET /api/user/test-users` - Get list of test users

## Project Structure

```
sso-example/
├── SSOInitiatorApp/           # ASP.NET MVC App
│   └── SSOInitiatorApp/
│       ├── Controllers/
│       ├── Models/
│       ├── Views/
│       └── Program.cs
├── SSOAuthAPI/                # Web API
│   └── SSOAuthAPI/
│       ├── Controllers/
│       ├── Models/
│       ├── Services/
│       └── Program.cs
├── SSOReactApp/               # React App
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
└── README.md
```

## OAuth 2.0 Flow

1. User clicks "Login with SSO" in MVC app
2. MVC app redirects to React app with client_id and state
3. React app shows login page
4. User enters credentials
5. React app calls API `/auth/login` → receives authorization code
6. React app exchanges code for JWT token via `/auth/token`
7. React app fetches user info via `/user/me`
8. React app redirects back to MVC app with token and user info
9. MVC app creates session and shows dashboard

## Technologies Used

- **Backend**: ASP.NET Core 6.0, C#
- **Frontend**: React 18, React Router v6
- **Authentication**: OAuth 2.0, JWT
- **API Communication**: Axios
- **Styling**: CSS3, Bootstrap (via CDN)

## Security Notes

⚠️ **This is a DEMO application. DO NOT use in production without:**

- Proper password hashing (bcrypt, Argon2)
- HTTPS certificates
- Secure secret key management
- CSRF protection
- Input validation
- Rate limiting
- Proper error handling
- Database instead of in-memory storage

## Troubleshooting

### HTTPS Certificate Issues

```bash
dotnet dev-certs https --trust
```

### CORS Errors

Ensure all three applications are running on correct ports:
- API: https://localhost:5001
- MVC: https://localhost:5002
- React: http://localhost:3000

### Port Already in Use

Change ports in:
- API: `dotnet run --urls="https://localhost:5011"`
- MVC: Update in command and `.env` file
- React: Set `PORT=3001` in `.env`

## License

MIT License - Feel free to use for learning purposes