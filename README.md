# Stream Application

This repository contains the source code for a video streaming application.

## Tech Stack

-   **Frontend**: Next.js, React, TypeScript, Tailwind CSS
-   **Backend**: Node.js, Express, TypeScript
-   **Streaming**: Nginx with RTMP module
-   **Containerization**: Docker, Docker Compose

## Project Structure

```
.
├── backend/         # Node.js/Express backend
├── docker-compose.yml # Docker orchestration
├── frontend/         # Next.js frontend
└── nginx/           # Nginx RTMP configuration
```

## Running with Docker Compose

To run the application, you will need to have Docker and Docker Compose installed.

1.  **Build and start the services:**

    ```bash
    docker-compose up --build
    ```

This will start the following services:

-   `nginx-rtmp`: RTMP server for video streaming.
-   `backend`: The backend application.
-   `frontend`: The Next.js frontend application.

2.  **Access the application:**

    -   **Frontend**: `http://localhost:3000`
    -   **Backend API**: `http://localhost:5000`
    -   **RTMP Stream Key**: `rtmp://localhost/live/<STREAM_KEY>` (e.g., `rtmp://localhost/live/test`)

## Development

### Frontend

Refer to the `frontend/README.md` for detailed instructions on running the frontend development server.

### Backend

Refer to the `backend/README.md` for detailed instructions on running the backend development server.

## Nginx RTMP Configuration

The `nginx/nginx.conf` file contains the Nginx configuration for the RTMP server. It sets up an RTMP application named `live` which allows for streaming.

## Environment Variables

Each service may require specific environment variables. Refer to the respective `README.md` files in the `backend` and `frontend` directories for details.


