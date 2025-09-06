# API Gateway

This project is an API Gateway built using Node.js and the Express framework. It routes requests to existing microservices: `auth-service` and `threads-service`, while implementing authentication middleware.

## Project Structure

```
api-gateway
├── src
│   ├── app.js
│   ├── server.js
│   ├── config
│   │   └── config.js
│   ├── middleware
│   │   └── auth.middleware.js
│   ├── routes
│   │   └── gateway.routes.js
│   ├── services
│   │   ├── auth.service.js
│   │   └── threads.service.js
│   └── utils
│       └── http.utils.js
├── package.json
├── .env
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd api-gateway
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory and add the following environment variables:
   ```
   PORT=3000
   AUTH_SERVICE_URL=http://localhost:4000
   THREADS_SERVICE_URL=http://localhost:5000
   ```

### Running the Application

To start the application, run the following command:
```
node src/server.js
```
or use npm:
```
npm start
```

### API Endpoints

- **Authentication Service**: Routes prefixed with `/auth` will be forwarded to the `auth-service`.
- **Threads Service**: Routes prefixed with `/threads` will be forwarded to the `threads-service`.

### Middleware

The application includes authentication middleware that checks for a JWT token in the Authorization header. If the token is missing, a 401 Unauthorized response is sent.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

## License

This project is licensed under the MIT License.