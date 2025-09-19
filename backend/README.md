# Backend

This is the backend for the stream application.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1.  Clone the repository.
2.  Install dependencies:

    ```bash
    npm install
    ```

3.  Create a `.env` file in the `backend` directory and add the following environment variables:

    ```
    CROS=http://localhost:3000/
    ```

### Running the Application

-   **Development:**

    ```bash
    npm run dev
    ```

-   **Production:**

    ```bash
    npm run build
    npm run start
    ```

## API Routes

The base path for all v1 routes is `/api/v1`.

### Auth Routes

-   **`POST /auth`**: Authenticate a user.

### User Routes

-   **`POST /user`**: Create a new user.
-   **`POST /user/find-or-create`**: Find a user or create a new one.

### Stream Routes

-   **`POST /stream/start`**: Start a new stream.
-   **`POST /stream/end`**: End a stream.
-   **`GET /stream/live`**: Get all live streams.
