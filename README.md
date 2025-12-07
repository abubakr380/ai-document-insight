# AI Document Insight (Angular)

This repository now contains the Angular 10 implementation of the document insight experience. The Angular workspace lives in [`angular-app/`](angular-app), replacing the previous React/Vite codebase.

## Getting started

1. Use Node 14 for compatibility with the Angular 10 toolchain (an `.nvmrc` is provided in `angular-app/`):
   ```sh
   cd angular-app
   nvm use
   ```
2. Install dependencies (Angular CLI is included as a dev dependency):
   ```sh
   cd angular-app
   npm install
   ```
3. Run the development server:
   ```sh
   npm start
   ```
4. Create a production build:
   ```sh
   npm run build
   ```

The Angular app includes routing, Material-based UI components, and services that mirror the original filtering, selection, and streaming summary behavior.
