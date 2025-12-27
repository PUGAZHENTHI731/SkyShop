# SkyShop - Netlify Deployment Guide

## 🚀 Deploying to Netlify

### Prerequisites
- GitHub account
- Netlify account (sign up at https://netlify.com)
- Your backend deployed (Render, Railway, Heroku, etc.)

---

## Step 1: Prepare Your Repository

### 1.1 Push to GitHub
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - SkyShop E-Commerce"

# Create repository on GitHub named "SkyShop"
# Then push
git remote add origin https://github.com/YOUR_USERNAME/SkyShop.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Frontend to Netlify

### 2.1 Connect to Netlify

1. Go to https://app.netlify.com
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **"Deploy with GitHub"**
4. Authorize Netlify to access your GitHub
5. Select your **SkyShop** repository

### 2.2 Configure Build Settings

**Site settings:**
- **Site name:** `skyshop` (or your preferred subdomain)
- **Branch to deploy:** `main`
- **Base directory:** `frontend`
- **Build command:** `npm run build`
- **Publish directory:** `frontend/dist`

### 2.3 Set Environment Variables

In Netlify dashboard:
1. Go to **Site settings** → **Environment variables**
2. Add the following variable:

```
Key: VITE_API_BASE_URL
Value: https://your-backend-url.com
```

**Important:** Replace `your-backend-url.com` with your actual backend URL

### 2.4 Deploy

Click **"Deploy site"**

Your site will be available at: `https://skyshop.netlify.app`

---

## Step 3: Deploy Backend

### Option A: Railway (Recommended)

1. Go to https://railway.app
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your SkyShop repository
4. Railway will auto-detect Node.js
5. Set **Root Directory:** `backend`
6. Add environment variables:
   ```
   DB_HOST=your-mysql-host
   DB_USER=your-mysql-user
   DB_PASSWORD=your-mysql-password
   DB_NAME=ecommerce_db
   PORT=5000
   NODE_ENV=production
   ```
7. Deploy!

### Option B: Render

1. Go to https://render.com
2. Click **"New"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name:** skyshop-backend
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables (same as Railway)
6. Create Web Service

### Option C: Heroku

```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create skyshop-backend

# Set buildpack
heroku buildpacks:set heroku/nodejs

# Set environment variables
heroku config:set DB_HOST=your-mysql-host
heroku config:set DB_USER=your-mysql-user
heroku config:set DB_PASSWORD=your-mysql-password
heroku config:set DB_NAME=ecommerce_db
heroku config:set NODE_ENV=production

# Deploy
git subtree push --prefix backend heroku main
```

---

## Step 4: Database Setup

### Option A: PlanetScale (Free MySQL)

1. Go to https://planetscale.com
2. Create new database: `ecommerce_db`
3. Get connection string
4. Update backend environment variables
5. Run database.sql in PlanetScale console

### Option B: Railway MySQL

1. In Railway project, click **"New"** → **"Database"** → **"Add MySQL"**
2. Railway will provide connection details
3. Connect using MySQL client
4. Run your `database.sql` file

### Option C: AWS RDS / DigitalOcean

Follow their MySQL setup guides and use the connection details in your backend environment variables.

---

## Step 5: Update Frontend Environment

After deploying backend:

1. Go to Netlify dashboard
2. **Site settings** → **Environment variables**
3. Update `VITE_API_BASE_URL` with your backend URL:
   ```
   VITE_API_BASE_URL=https://skyshop-backend.railway.app
   ```
4. **Deploys** → **Trigger deploy** → **Clear cache and deploy site**

---

## Step 6: Configure CORS

Update your backend `server.js`:

```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://skyshop.netlify.app',
    'https://your-custom-domain.com'
  ],
  credentials: true
}));
```

Redeploy backend after this change.

---

## Step 7: Custom Domain (Optional)

### On Netlify:
1. **Domain settings** → **Add custom domain**
2. Enter your domain (e.g., `skyshop.com`)
3. Follow DNS configuration instructions
4. Enable HTTPS (automatic with Netlify)

---

## 📋 Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Backend deployed and running
- [ ] Database created and schema imported
- [ ] Backend environment variables set
- [ ] Frontend deployed to Netlify
- [ ] Frontend environment variable updated with backend URL
- [ ] CORS configured in backend
- [ ] Test all features:
  - [ ] User registration/login
  - [ ] Product browsing
  - [ ] Cart functionality
  - [ ] Admin panel
  - [ ] Ad management
  - [ ] Image uploads
- [ ] Custom domain configured (optional)

---

## 🔧 Troubleshooting

### Frontend can't connect to backend
- Check `VITE_API_BASE_URL` in Netlify environment variables
- Verify backend is running (visit backend URL in browser)
- Check CORS configuration in backend

### Images not loading
- Ensure backend serves static files: `app.use('/uploads', express.static('uploads'))`
- Check image URLs in database
- Verify uploads directory exists on backend server

### Database connection errors
- Verify all DB environment variables are set correctly
- Check database is accessible from backend server
- Ensure database schema is imported

### Build fails on Netlify
- Check build logs in Netlify dashboard
- Verify `package.json` has all dependencies
- Ensure build command is correct: `npm run build`

---

## 🌐 Your Deployed URLs

**Frontend:** https://skyshop.netlify.app  
**Backend:** https://skyshop-backend.railway.app (or your chosen platform)  
**Admin Panel:** https://skyshop.netlify.app/admin

**Admin Credentials:**
- Email: admin@skyshop.com
- Password: admin

---

## 📊 Monitoring

### Netlify
- View deployment logs
- Monitor bandwidth usage
- Check build times

### Backend Platform
- Monitor server health
- Check API response times
- View error logs

---

## 🎉 Success!

Your SkyShop e-commerce application is now live!

**Share your site:**
- Frontend: https://skyshop.netlify.app
- Tell your users to visit and start shopping!

---

## 💡 Next Steps

1. **Add Analytics:** Google Analytics, Plausible, or Fathom
2. **SEO Optimization:** Add meta tags, sitemap
3. **Performance:** Optimize images, enable caching
4. **Security:** Add rate limiting, input validation
5. **Features:** Payment integration, email notifications
6. **Monitoring:** Set up error tracking (Sentry)

---

## 📞 Support

If you encounter issues:
1. Check Netlify build logs
2. Check backend server logs
3. Verify environment variables
4. Test API endpoints directly
5. Check browser console for errors

Happy deploying! 🚀
