# Copilot Instructions for Kindearth

## Overview
Kindearth is a full-stack project with a React Native client (`client/`) and a Node.js/Express backend (`server/`). The backend uses Prisma ORM and Passport for authentication, while the client leverages modern React Native conventions and Redux Toolkit for state management.

## Architecture
- **Client (`client/`)**: React Native app structured by features (e.g., `features/posts/`, `features/auth/`). Navigation is handled via React Navigation. Shared UI components are in `components/`, and assets are organized under `assets/`.
- **Server (`server/`)**: Node.js/Express REST API. Routes are grouped by resource (e.g., `routes/post.route.ts`, `routes/user.route.ts`). Prisma manages database access (`prisma/`). Passport strategies are configured in `config/passport.ts`.

## Developer Workflows
### Client
- **Start Metro Bundler**: `npm start` (from `client/`)
- **Run Android**: `npm run android`
- **Run iOS**: `npm run ios` (requires CocoaPods setup)
- **Lint**: `npm run lint`
- **Test**: `npm run test` (Jest)
- **Fast Refresh**: Editing `App.tsx` or screens auto-refreshes the app.

### Server
- **Start Dev Server**: `npm run dev` (from `server/`)
- **Build**: `npm run build`
- **Start Production**: `npm start`
- **Prisma Migrations**: `npx prisma migrate dev`
- **Generate Prisma Client**: `npx prisma generate`

## Conventions & Patterns
- **Feature-based structure**: Both client and server group code by domain (e.g., posts, auth).
- **Redux Toolkit**: State slices and async thunks in `features/` (client).
- **API Integration**: Client-side API calls are in `app/api/` and `features/*/API.ts`.
- **Navigation**: Defined in `client/app/Navigations/`.
- **Type Safety**: Shared types in `client/app/types/` and `server/src/types/`.
- **Component Reuse**: UI primitives in `client/app/components/`.
- **Environment Setup**: iOS requires CocoaPods (`bundle install`, `bundle exec pod install`).

## Integration Points
- **Auth**: Passport strategies in server, client uses API endpoints in `app/api/auth.ts`.
- **Database**: Prisma schema in `server/prisma/schema.prisma`.
- **Cross-component communication**: Redux for state, React Navigation for routing.

## External Dependencies
- **Client**: React Native, Redux Toolkit, React Navigation, Axios, various UI libraries.
- **Server**: Express, Prisma, Passport, JWT, Nodemailer, PostgreSQL.

## Key Files & Directories
- `client/App.tsx`: App entry point
- `client/app/Navigations/`: Navigation setup
- `client/features/`: Feature modules
- `server/src/app.ts`: Express app setup
- `server/src/server.ts`: Server entry point
- `server/prisma/schema.prisma`: DB schema

## Example Patterns
- **API Route Example (server)**:
  ```ts
  app.use('/api', postsRoutes);
  ```
- **Redux Slice Example (client)**:
  ```ts
  // features/posts/postSlice.ts
  const postsSlice = createSlice({ ... })
  ```
- **API Call Example (client)**:
  ```ts
  // app/api/auth.ts
  export const login = async (credentials) => axios.post('/api/login', credentials);
  ```

---
_If any section is unclear or missing, please provide feedback for improvement._
