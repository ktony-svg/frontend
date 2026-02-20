# Frontend Deployment Guide

This guide explains how to deploy the Rodify frontend application.

## Prerequisites

- Node.js and npm installed
- A Vercel account (or another hosting provider)
- Your backend API deployed and accessible

## Deployment Options

### Option 1: Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Vite/React applications.

#### Steps:

1. **Install Vercel CLI** (optional, you can also use the web interface):
   ```bash
   npm install -g vercel
   ```

2. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

3. **Deploy to Vercel**:
   ```bash
   vercel
   ```
   
   Or use the web interface:
   - Go to [vercel.com](https://vercel.com)
   - Import your Git repository
   - Set the root directory to `frontend`
   - Vercel will automatically detect Vite and configure the build

4. **Set Environment Variables**:
   - In your Vercel project settings, add the environment variable:
     - `VITE_API_URL`: Your deployed backend API URL (e.g., `https://your-backend-api.com`)

5. **Redeploy** after setting environment variables

#### Configuration

The `vercel.json` file is already configured with:
- Build command: `npm run build`
- Output directory: `dist`
- SPA routing support (all routes redirect to index.html)

### Option 2: Deploy to Netlify

1. **Create `netlify.toml`** in the frontend directory:
   ```toml
   [build]
     command = "npm run build"
     publish = "dist"
   
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

2. **Deploy**:
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder, or
   - Connect your Git repository and set the build directory to `frontend`

3. **Set Environment Variables**:
   - In Netlify project settings, add `VITE_API_URL`

### Option 3: Deploy to GitHub Pages

1. **Update `vite.config.mjs`** to set the base path:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```

2. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add deploy script to `package.json`**:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

### Option 4: Build and Deploy Manually

1. **Build the application**:
   ```bash
   cd frontend
   npm install
   npm run build
   ```

2. **The `dist` folder** contains your production-ready files

3. **Upload the `dist` folder** to any static hosting service:
   - AWS S3 + CloudFront
   - Google Cloud Storage
   - Azure Static Web Apps
   - Any web server (nginx, Apache, etc.)

## Environment Variables

Before deploying, make sure to set the `VITE_API_URL` environment variable to point to your deployed backend:

- **Local development**: `http://127.0.0.1:8000`
- **Production**: Your deployed backend URL (e.g., `https://api.rodify.com`)

## Important Notes

- The frontend uses React Router for client-side routing. Make sure your hosting provider supports SPA routing (all routes redirect to `index.html`)
- CORS must be configured on your backend to allow requests from your frontend domain
- Update the backend CORS origins in `backend/main.py` to include your deployed frontend URL

## Troubleshooting

### Build fails
- Make sure all dependencies are installed: `npm install`
- Check Node.js version (should be 16+)

### API calls fail after deployment
- Verify `VITE_API_URL` is set correctly
- Check backend CORS configuration
- Ensure backend is accessible from the internet

### Routing doesn't work
- Verify your hosting provider supports SPA routing
- Check that `vercel.json` (or equivalent) has the rewrite rules configured
