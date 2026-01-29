# 🚀 Complete Deployment Guide

## Pre-Deployment Checklist

- [ ] Node.js 16+ installed
- [ ] Git installed
- [ ] GitHub account created
- [ ] Spoonacular API key obtained
- [ ] Clarifai PAT obtained
- [ ] Project tested locally

---

## Step 1: Get FREE API Keys

### Spoonacular API (Required)
1. Go to https://spoonacular.com/food-api
2. Click "Get Started" → Select "FREE" plan
3. Sign up with email
4. Verify your email
5. Go to "My Console" → Copy API key
6. **Free Tier**: 150 requests/day (sufficient for demo)

### Clarifai AI (Required for Image Upload)
1. Go to https://clarifai.com/
2. Sign up for free account
3. Navigate to Settings → Security
4. Click "Create Personal Access Token"
5. Give it a name, select "All Scopes"
6. Copy the PAT (Personal Access Token)
7. **Free Tier**: 1,000 operations/month

---

## Step 2: Local Setup & Testing

```bash
# 1. Extract the project
cd recipe-generator-pro

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env

# 4. Edit .env and add your API keys
# Use any text editor (notepad, VS Code, vim, etc.)
VITE_SPOONACULAR_API_KEY=paste_your_spoonacular_key_here
VITE_CLARIFAI_PAT=paste_your_clarifai_pat_here

# 5. Test locally
npm run dev

# 6. Open http://localhost:3000 in browser
# 7. Test all features:
#    - Add ingredients
#    - Upload an image
#    - Search for recipes
#    - Apply filters
#    - Save a recipe
#    - Rate a recipe
```

---

## Step 3: Push to GitHub

```bash
# 1. Initialize Git (if not already done)
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial commit: Smart Recipe Generator with API integration"

# 4. Create repository on GitHub
# Go to github.com → Click "+" → "New repository"
# Name: "smart-recipe-generator" or similar
# Make it PUBLIC
# Do NOT initialize with README (we already have one)

# 5. Add remote origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 6. Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 4: Deploy to Vercel (Recommended - Easiest)

### Why Vercel?
- ✅ FREE for personal projects
- ✅ Automatic deployments on push
- ✅ Easy environment variable management
- ✅ Instant HTTPS
- ✅ Global CDN
- ✅ Zero configuration needed

### Deployment Steps:

1. **Go to Vercel**
   - Visit https://vercel.com/
   - Click "Sign Up" (use GitHub account for easier integration)

2. **Import Your Repository**
   - Click "Add New..." → "Project"
   - Select "Import Git Repository"
   - Find your `smart-recipe-generator` repo
   - Click "Import"

3. **Configure Project**
   - Framework Preset: **Vite** (auto-detected)
   - Build Command: `npm run build` (auto-filled)
   - Output Directory: `dist` (auto-filled)
   - Leave everything else as default

4. **Add Environment Variables**
   - Click "Environment Variables"
   - Add both variables:
     ```
     Name: VITE_SPOONACULAR_API_KEY
     Value: [paste your Spoonacular key]
     
     Name: VITE_CLARIFAI_PAT
     Value: [paste your Clarifai PAT]
     ```
   - Apply to: **Production, Preview, and Development**

5. **Deploy**
   - Click "Deploy"
   - Wait ~2 minutes
   - You'll get a URL like: `https://smart-recipe-generator-abc123.vercel.app`

6. **Test Your Deployment**
   - Open the provided URL
   - Test all features
   - Check browser console for any errors

---

## Step 5: Deploy to Netlify (Alternative)

### Why Netlify?
- ✅ Also FREE
- ✅ Great for static sites
- ✅ Easy environment variables
- ✅ Good performance

### Deployment Steps:

1. **Go to Netlify**
   - Visit https://netlify.com/
   - Sign up (use GitHub for easier auth)

2. **Import Repository**
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub
   - Select your repository

3. **Configure Build Settings**
   ```
   Build command: npm run build
   Publish directory: dist
   ```

4. **Add Environment Variables**
   - Go to Site settings → Environment variables
   - Click "Add a variable"
   - Add:
     ```
     VITE_SPOONACULAR_API_KEY = your_key_here
     VITE_CLARIFAI_PAT = your_pat_here
     ```

5. **Deploy**
   - Click "Deploy site"
   - Wait ~2-3 minutes
   - You'll get a URL like: `https://smart-recipe-abc123.netlify.app`

6. **Custom Domain (Optional)**
   - Go to Domain settings
   - Add custom domain if you have one
   - Netlify provides free subdomain: `your-site-name.netlify.app`

---

## Step 6: Post-Deployment Testing

### Comprehensive Testing Checklist:

#### Desktop Browser (Chrome/Firefox/Safari)
- [ ] Page loads without errors
- [ ] Can add ingredients manually
- [ ] Can upload image (if Clarifai configured)
- [ ] Search returns results
- [ ] Filters work correctly
- [ ] Can view recipe details
- [ ] Can save/unsave recipes
- [ ] Can rate recipes
- [ ] Saved recipes persist after refresh
- [ ] All images load properly

#### Mobile Browser (Real Device)
- [ ] Responsive layout works
- [ ] Touch interactions smooth
- [ ] Image upload works (camera access)
- [ ] All buttons easily tappable
- [ ] Scrolling smooth
- [ ] Modal opens correctly
- [ ] No horizontal scrolling

#### Performance
- [ ] Page loads in < 3 seconds
- [ ] API calls show loading states
- [ ] No console errors
- [ ] Images load progressively

---

## Step 7: Prepare Submission

### What to Submit:

1. **GitHub Repository URL**
   ```
   https://github.com/YOUR_USERNAME/smart-recipe-generator
   ```

2. **Live Application URL**
   ```
   https://your-app-name.vercel.app
   ```

3. **Brief Write-up** (from APPROACH.md)
   - Technical approach
   - API integrations used
   - Key features implemented
   - Time spent

### Sample Submission Email:

```
Subject: Technical Assessment Submission - Smart Recipe Generator

Dear [Hiring Manager],

I have completed the Smart Recipe Generator technical assessment. Here are the details:

GitHub Repository: https://github.com/YOUR_USERNAME/smart-recipe-generator
Live Application: https://your-app-name.vercel.app

Key Features Implemented:
✅ AI-powered ingredient recognition (Clarifai API)
✅ Real-time recipe search (Spoonacular API - 1M+ recipes)
✅ Advanced filtering & sorting
✅ Mobile-responsive design
✅ User favorites & ratings with persistence
✅ Complete nutritional information
✅ Clean, intuitive UI with smooth animations

Technologies: React 18, Vite, Spoonacular API, Clarifai AI, Pure CSS
Time Investment: ~7 hours

All features have been tested on desktop and mobile devices. The application is fully functional and meets all specified requirements.

Please let me know if you need any additional information.

Best regards,
[Your Name]
```

---

## Troubleshooting Common Issues

### Issue: "API key is invalid"
**Solution**: 
- Double-check API keys in `.env`
- Ensure no extra spaces or quotes
- Verify keys are active in API dashboard
- Restart dev server after changing `.env`

### Issue: "Build fails on Vercel/Netlify"
**Solution**:
- Check Node.js version (should be 16+)
- Verify `package.json` has correct dependencies
- Check build logs for specific errors
- Ensure environment variables are set

### Issue: "Images not loading"
**Solution**:
- Check browser console for CORS errors
- Verify image URLs are accessible
- Check network tab in DevTools
- Ensure API responses are correct

### Issue: "App works locally but not on deployment"
**Solution**:
- Verify environment variables are set on hosting platform
- Check if API keys have domain restrictions
- Review deployment logs for errors
- Ensure build command completed successfully

### Issue: "Image upload not working"
**Solution**:
- Verify Clarifai PAT is correctly set
- Check browser console for API errors
- Ensure image file is < 5MB
- Try with different image formats (JPG, PNG)

---

## Performance Optimization Tips

After deployment, you can further optimize:

1. **Enable Compression**: Both Vercel and Netlify do this automatically
2. **Add Caching**: Configure cache headers (already optimized in Vite)
3. **Optimize Images**: Use WebP format when possible
4. **Minimize API Calls**: Implement request caching (can be added)
5. **Add Service Worker**: For offline functionality (future enhancement)

---

## Continuous Deployment

Once set up, future deployments are automatic:

```bash
# Make changes to your code
git add .
git commit -m "Description of changes"
git push origin main

# Vercel/Netlify will automatically:
# 1. Detect the push
# 2. Build the project
# 3. Deploy to production
# 4. Takes ~2 minutes
```

---

## Need Help?

If you encounter any issues:

1. Check the project README
2. Review this deployment guide
3. Check API documentation:
   - Spoonacular: https://spoonacular.com/food-api/docs
   - Clarifai: https://docs.clarifai.com/
4. Check hosting platform docs:
   - Vercel: https://vercel.com/docs
   - Netlify: https://docs.netlify.com/

---

## Success Criteria

Your deployment is successful if:

✅ Application loads without errors
✅ Can search for recipes with ingredients
✅ Filters work correctly
✅ Can save and rate recipes
✅ Data persists after page reload
✅ Works on mobile devices
✅ All images load properly
✅ No console errors

---

**Congratulations! Your app is now live! 🎉**

Share your URL with the hiring team and showcase your work!
