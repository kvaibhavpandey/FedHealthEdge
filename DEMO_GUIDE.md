# FedHealthEdge - Demo Mode Quick Start Guide

## 🚀 Try Demo in 10 Seconds

1. Start the app: `npm run dev`
2. Visit: `http://localhost:3000`
3. Click: **"Try Demo Now"** button
4. Explore: Full dashboard with real data
5. Toggle: Dark mode with 🌙 icon in header

## 📊 What You'll See

### Landing Page
- Modern hero section with gradient backgrounds
- 3 feature cards highlighting Private/Collaborative/Secure
- Three CTA buttons: Try Demo, Sign In, Create Account
- Responsive design that looks great on mobile

### Dashboard Overview
- **Total Rounds**: 6
- **Completed Rounds**: 5
- **Active Clients**: 6
- **Latest Accuracy**: 91.2%
- **Charts showing**: Accuracy improvement & Loss reduction

### Health Records Page
- 4 sample patient records
- Vitals: Age, BP, Cholesterol, Glucose, BMI
- Risk scores from 0.32 to 0.42
- Dates spread over 5 days showing progression

### Federation Page
- 6 federation rounds tracked
- Accuracy progression: 78% → 91%
- Loss reduction: 0.52 → 0.19
- 6 participating hospitals/clinics
- Status: Active training in progress

### Models Page
- Current model accuracy: 91%
- Model size: 5.2 MB
- Inference time: 45ms
- Total parameters: 1.25M

### Settings Page
- User profile management
- Password change (demo only shows form)
- Account preferences

## 🌙 Dark Mode

### Toggle Dark Mode
Click the moon 🌙 / sun ☀️ icon in the dashboard header

### Automatic Preference
- Detects system dark mode setting
- Saves your preference
- Applies across all pages

### Theme Colors
- Light mode: White backgrounds, dark text
- Dark mode: Dark backgrounds, light text
- All components adapt automatically

## 🎨 Visual Features

### Modern Design Elements
- **Glassmorphic cards** - Frosted glass effect on cards
- **Gradient backgrounds** - Animated gradients on landing
- **Smooth animations** - Transitions on hover and interactions
- **Better contrast** - Improved readability in both themes

### Responsive Layout
- Desktop: Full width with sidebars
- Tablet: Optimized card layouts
- Mobile: Single column, full-width cards
- Touch-friendly buttons and inputs

## 📱 Demo User Profile

**Username**: demo_user
**Email**: demo@fedhealthedge.com
**Full Name**: Demo User

## 📊 Demo Data Breakdown

### Health Records Timeline
```
Day 1 (5 days ago):   Risk: 0.42
Day 2 (3 days ago):   Risk: 0.38
Day 3 (1 day ago):    Risk: 0.35
Day 4 (Today):        Risk: 0.32
```

### Federation Rounds Progress
```
Round 1: 78% accuracy  → Completed
Round 2: 82% accuracy  → Completed
Round 3: 85% accuracy  → Completed
Round 4: 87% accuracy  → Completed
Round 5: 89% accuracy  → Completed
Round 6: 91% accuracy  → In Progress (5/6 clients)
```

### Participating Institutions
1. Hospital A (2,847 samples)
2. Hospital B (3,142 samples)
3. Clinic C (1,256 samples)
4. Medical Center D (2,165 samples)
5. Health Lab E (1,890 samples)
6. Research Institute F (2,234 samples)

**Total**: 13,534 samples across 6 institutions

## 🔄 Page Navigation

### Sidebar Menu
- **Dashboard** - Overview & charts
- **Health Records** - Patient vitals & history
- **Federation** - Training rounds & clients
- **Models** - Model performance metrics
- **Settings** - User preferences

### Top Navigation
- **Logo** - Returns to dashboard
- **Theme Toggle** 🌙 - Switch dark/light mode
- **User Menu** 👤 - Profile & logout

## ✨ Interactive Features

### Health Records Page
- View sample records with full vitals
- Risk scores calculated automatically
- Timeline shows 5-day health progression
- Form to add new records (demo mode)

### Federation Page
- Track training round progress
- See client participation status
- View accuracy and loss metrics
- Monitor real-time client connections

### Dashboard Charts
- **Accuracy Chart** - Line chart showing improvement
- **Loss Chart** - Bar chart showing reduction
- **Recent Activity** - Timeline of events
- **Statistics** - Key performance indicators

## 🔐 Security Features (Demo Info)

- **Federated Learning** - Data stays local
- **Encryption** - TLS in transit
- **Privacy** - No data sharing between clients
- **Compliance** - HIPAA-ready architecture

## 🐛 Troubleshooting

### Dark Mode Not Persisting
- Clear localStorage: `localStorage.clear()`
- Refresh page: `Ctrl+R` or `Cmd+R`

### Demo Data Not Loading
- Check browser console: `Ctrl+Shift+J`
- Verify JavaScript is enabled
- Try incognito/private mode

### Page Not Responsive
- Try different screen size
- Clear browser cache
- Check device width

## 📖 Learn More

### View Code
- Demo service: `/app/services/demoService.ts`
- Theme provider: `/app/contexts/ThemeProvider.tsx`
- Auth context: `/app/contexts/AuthContext.tsx`

### Read Documentation
- `README.md` - Full project overview
- `UI_UX_IMPROVEMENTS.md` - Design improvements
- `PROJECT_OVERVIEW.md` - Architecture details
- `QUICKSTART.md` - Setup guide

## 🎯 Key Takeaways

✅ **Zero Setup** - No backend needed, works standalone
✅ **Real Features** - All dashboard features functional
✅ **Beautiful UI** - Modern design with dark mode
✅ **Responsive** - Works on any device
✅ **Sample Data** - Realistic health & federation data
✅ **Easy Logout** - Return to home & try again

## 💡 Next Steps

### To Explore Real Backend:
1. Set up PostgreSQL database
2. Start FastAPI backend: `python -m uvicorn app.main:app --reload`
3. Update `.env.local`: `NEXT_PUBLIC_BACKEND_URL=http://localhost:8000`
4. Use real Sign In / Register

### To Run Federated Learning:
1. Start FL server: `python -m fl_server.server`
2. Connect clients: `python -m fl_server.client`
3. Monitor progress in dashboard

### To Deploy:
1. Frontend → Vercel (automatic from GitHub)
2. Backend → AWS/Railway/Heroku
3. Database → Neon PostgreSQL
4. See `DEPLOYMENT.md` for details

---

**Ready to explore?** Click "Try Demo Now" on the landing page! 🚀
