# Deployment Guide - New-Landing

Complete guide to deploy the Wedzat Landing Page standalone app to production.

## 📋 Pre-Deployment Checklist

- [ ] All assets copied to `public/` folder (see ASSETS_REQUIRED.md)
- [ ] `npm install` completed successfully
- [ ] `npm run build` passes without errors
- [ ] `npm run dev` works locally on localhost:3001
- [ ] All images load correctly
- [ ] Navigation links are configured (internal or external)
- [ ] Git repository initialized and committed

## 🚀 Deploy to Vercel (Recommended)

### Step 1: Prepare Repository

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Wedzat landing page extraction"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/new-landing.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub account
3. Click "Add New" → "Project"
4. Import the `new-landing` repository
5. Configure project settings:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./ (default)`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Environment Variables**: Leave blank (none required)
6. Click "Deploy"

Vercel will automatically:
- Detect Next.js
- Install dependencies
- Run build
- Deploy to a live URL (e.g., `new-landing.vercel.app`)

### Step 3: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from project directory
vercel

# Follow the prompts:
# - Link to GitHub account
# - Create new project
# - Confirm build settings
# - Wait for deployment

# Production deployment (after testing preview)
vercel --prod
```

## 🌐 Alternative Deployment Options

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy

# or for production
netlify deploy --prod
```

**netlify.toml configuration:**
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Deploy to AWS Amplify

1. Push code to GitHub
2. Go to AWS Amplify Console
3. Click "New App" → "Host Web App"
4. Connect GitHub repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Deploy

### Deploy to Docker

```dockerfile
# Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY public ./public

EXPOSE 3001
CMD ["npm", "start"]
```

Build and push:
```bash
docker build -t new-landing:latest .
docker push your-registry/new-landing:latest
```

### Deploy to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create new-landing-app

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

**Procfile:**
```
web: npm run start
```

## 🔒 Production Security Checklist

- [ ] Enable HTTPS (automatic with Vercel, Netlify, Amplify)
- [ ] Set Security Headers (configured in next.config.ts)
- [ ] Enable SPA Fallback if needed
- [ ] Configure CORS if adding API calls
- [ ] Review Content Security Policy
- [ ] Test response headers with [securityheaders.com](https://securityheaders.com)

## 📊 Performance Optimization

### Image Optimization (Already Configured)

The app uses Next.js Image component with:
- Automatic format conversion (WebP/AVIF)
- Responsive image serving
- Lazy loading
- Compression

### Bundle Analysis

```bash
# Analyze bundle size
npm install --save-dev @next/bundle-analyzer

# Create .babelrc
echo '{"presets":["next/babel"]}' > .babelrc

# Build and analyze
ANALYZE=true npm run build
```

### Performance Metrics

Expected Lighthouse scores:
- **Performance**: 85-95
- **Accessibility**: 90-100
- **Best Practices**: 90-100
- **SEO**: 95-100

Test with:
- PageSpeed Insights: https://pagespeed.web.dev
- WebPageTest: https://www.webpagetest.org
- Lighthouse CLI: `npm install -g lighthouse`

## 🔄 Post-Deployment

### 1. Verify Deployment

```bash
# Test production URL
curl -I https://your-domain.vercel.app

# Check performance
lighthouse https://your-domain.vercel.app --view
```

### 2. Configure Domain

For custom domain:
1. Update DNS records (point to Vercel nameservers or CNAME)
2. Add domain in Vercel dashboard
3. Enable automatic SSL certificate
4. Wait 24-48 hours for DNS propagation

### 3. Monitor Performance

- Vercel Analytics: Available in Vercel dashboard
- Set up Error Tracking: Sentry, LogRocket
- Monitor Uptime: Pingdom, UptimeRobot

### 4. Continuous Deployment

Automatic deployments trigger when pushing to main branch:
```bash
# This automatically triggers deployment
git push origin main
```

## 🚨 Troubleshooting Deployments

### Build Fails with Module Not Found

```bash
# Solution: Clear dependencies and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Images Not Loading

1. Verify all assets in `public/` folder
2. Check image paths in code
3. Ensure Next.js image domains are configured

### Performance Issues

1. Run Lighthouse audit
2. Check bundle size: `npm run build`
3. Optimize images: Use smaller formats, compress
4. Enable compression in next.config.ts

### High Memory Usage

Add to next.config.ts:
```typescript
const nextConfig: NextConfig = {
  experimental: {
    optimizeCss: false, // Already set
  },
  compress: true,
};
```

## 📝 Version Management

Track versions in `package.json`:
```json
{
  "name": "wedzat-landing",
  "version": "1.0.0",
  "description": "Wedzat wedding platform landing page"
}
```

Increment version:
- **Patch** (1.0.1): Bug fixes
- **Minor** (1.1.0): New features
- **Major** (2.0.0): Breaking changes

## 🔄 Rollback Process

If deployment has issues:

### Vercel
- Dashboard → Deployments → Select previous version → Promote to Production

### GitHub + CI/CD
```bash
# Revert last commit
git revert HEAD
git push origin main
```

## 📚 Additional Resources

- Next.js Deployment: https://nextjs.org/docs/app/building-your-application/deploying
- Vercel Docs: https://vercel.com/docs
- Docker & Containers: https://docs.docker.com/

## ✅ Deployment Success Criteria

- [ ] App loads at custom domain or assigned URL
- [ ] All pages render correctly
- [ ] Images display properly
- [ ] Videos load (if included)
- [ ] Navigation works
- [ ] Responsive design on mobile
- [ ] Lighthouse score > 85
- [ ] No console errors
- [ ] HTTPS working
- [ ] Performance acceptable

---

**Ready to deploy? Let's go! 🎉**
