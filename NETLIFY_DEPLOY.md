# Netlify Deployment Guide

This guide will help you deploy the PATA STATS Roadmap application to Netlify.

## Prerequisites

- A Netlify account (free tier works fine)
- Your code pushed to a Git repository (GitHub, GitLab, or Bitbucket)

## Deployment Steps

### Option 1: Deploy via Netlify Dashboard (Recommended)

1. **Push your code to Git:**
   ```bash
   git add .
   git commit -m "Ready for Netlify deployment"
   git push origin main
   ```

2. **Log in to Netlify:**
   - Go to [netlify.com](https://www.netlify.com)
   - Sign in with your Git provider (GitHub, GitLab, or Bitbucket)

3. **Create a New Site:**
   - Click "Add new site" → "Import an existing project"
   - Select your Git provider and repository
   - Netlify will auto-detect the settings from `netlify.toml`

4. **Build Settings (Auto-detected):**
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** 18 (or latest)

5. **Deploy:**
   - Click "Deploy site"
   - Wait for the build to complete
   - Your site will be live!

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Initialize and Deploy:**
   ```bash
   netlify init
   netlify deploy --prod
   ```

## Configuration Files

The project includes:

- **`netlify.toml`** - Netlify configuration with build settings and redirects
- **`public/_redirects`** - SPA routing redirects (all routes → index.html)

## Environment Variables (if needed)

If you need environment variables:

1. Go to Site settings → Environment variables
2. Add any required variables (e.g., `GEMINI_API_KEY` if needed)

## Custom Domain

To add a custom domain:

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow the DNS configuration instructions

## Build Optimization

The build process:
- Compiles TypeScript
- Bundles React components
- Optimizes assets
- Outputs to `dist` folder

## Troubleshooting

### Build Fails
- Check Node version (should be 18+)
- Verify all dependencies are in `package.json`
- Check build logs in Netlify dashboard

### Routes Not Working
- Ensure `_redirects` file is in `public` folder
- Verify `netlify.toml` has redirect rules

### Assets Not Loading
- Check paths are relative (not absolute)
- Verify `public` folder contents are copied to `dist`

## Post-Deployment

After deployment:
- Your site will have a URL like: `your-site-name.netlify.app`
- You can set up continuous deployment (auto-deploy on git push)
- Enable HTTPS (automatic on Netlify)

## Support

For issues:
- Check Netlify build logs
- Review [Netlify Documentation](https://docs.netlify.com)
- Check project README.md

