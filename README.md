# Japanese Learning Application

A comprehensive web application for learning Japanese, featuring hiragana, katakana, radicals (bushu), kanji, vocabulary, and grammar with spaced repetition system (SRS).

## Features

- **Learning Modules**:
  - Hiragana character learning
  - Katakana character learning
  - Radicals (Bushu) learning
  - Kanji learning with furigana support
  - Vocabulary learning with hiragana/romaji options
  - Grammar reference pages

- **Spaced Repetition System (SRS)**:
  - Automatic review scheduling
  - 8 SRS levels (apprentice to burned)
  - Progress tracking
  - Accuracy statistics

- **Authentication**:
  - OIDC-based authentication using Keycloak
  - Role-based access control
  - Admin panel for content management

- **Admin Features**:
  - Vocabulary management (CRUD operations)
  - User progress monitoring

## Technology Stack

### Backend
- Spring Boot 3.2.0
- PostgreSQL 16
- Spring Security with OAuth2
- JPA/Hibernate
- Java 17

### Frontend
- Angular 21
- Angular Material
- TypeScript
- SCSS
- OAuth2 Client (angular-oauth2-oidc)

### Authentication
- Keycloak (OIDC provider)

## Prerequisites

- Docker and Docker Compose
- Java 17 or higher
- Node.js 18 or higher
- Maven 3.6+

## Setup Instructions

### 1. Start PostgreSQL and Keycloak

```bash
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- Keycloak on port 8080

### 2. Configure Keycloak

1. Access Keycloak Admin Console: http://localhost:8080
2. Login with credentials: `admin` / `admin`
3. Create a new realm called `kanji-realm`
4. Create a client:
   - Client ID: `kanji-app`
   - Client Protocol: `openid-connect`
   - Access Type: `public`
   - Valid Redirect URIs: `http://localhost:4200/*`
   - Web Origins: `http://localhost:4200`
5. Create roles:
   - `USER` (default role)
   - `ADMIN`
6. Create test users and assign roles

### 3. Backend Setup

```bash
cd backend

# Build the application
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend will be available at: http://localhost:8081/api

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

The frontend will be available at: http://localhost:4200

## Configuration

### Backend Configuration

Edit `backend/src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/kanji_learning
    username: kanji_user
    password: kanji_pass

  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: http://localhost:8080/realms/kanji-realm
```

### Frontend Configuration

Edit `frontend/src/app/app.config.ts`:

```typescript
export const authConfig: AuthConfig = {
  issuer: 'http://localhost:8080/realms/kanji-realm',
  clientId: 'kanji-app',
  // ...
};
```

## API Endpoints

### Public Endpoints
- GET `/api/hiragana` - Get all hiragana
- GET `/api/katakana` - Get all katakana
- GET `/api/bushu` - Get all radicals
- GET `/api/kanji` - Get all kanji
- GET `/api/vocabulary` - Get all vocabulary
- GET `/api/grammar` - Get all grammar points

### Protected Endpoints
- GET `/api/reviews/due` - Get due reviews
- GET `/api/reviews/progress` - Get user progress
- POST `/api/reviews/start` - Start a review session
- POST `/api/reviews/submit` - Submit review answer

### Admin Endpoints
- POST `/api/vocabulary` - Create vocabulary
- PUT `/api/vocabulary/{id}` - Update vocabulary
- DELETE `/api/vocabulary/{id}` - Delete vocabulary

## Database Schema

The application uses the following main tables:
- `hiragana` - Hiragana characters
- `katakana` - Katakana characters
- `bushu` - Radicals
- `kanji` - Kanji characters
- `vocabulary` - Vocabulary words
- `grammar` - Grammar points
- `review_items` - SRS review tracking

## Spaced Repetition System

The SRS uses the following intervals:
- Level 0→1: 4 hours
- Level 1→2: 8 hours
- Level 2→3: 1 day
- Level 3→4: 2 days
- Level 4→5: 1 week
- Level 5→6: 2 weeks
- Level 6→7: 1 month
- Level 7→8: 3 months

## Development

### Running Tests

Backend:
```bash
cd backend
mvn test
```

Frontend:
```bash
cd frontend
npm test
```

### Building for Production

Backend:
```bash
cd backend
mvn clean package
java -jar target/kanji-learning-1.0.0.jar
```

Frontend:
```bash
cd frontend
npm run build
# Build output will be in dist/kanji-learning-frontend
```

## Troubleshooting

### Keycloak Connection Issues
- Ensure Keycloak is running on port 8080
- Verify the realm name is correct
- Check client configuration

### Database Connection Issues
- Ensure PostgreSQL is running
- Verify database credentials
- Check if the database `kanji_learning` exists

### CORS Issues
- Verify the CORS configuration in `SecurityConfig.java`
- Ensure frontend URL is whitelisted

## License

This project is licensed under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
