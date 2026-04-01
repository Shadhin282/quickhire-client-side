# 🎯 QuickHire - Job Portal Client

A modern, type-safe job portal application built with Next.js, React, and TypeScript. QuickHire connects job seekers with employers through an intuitive and responsive platform.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Production Build](#production-build)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Support](#support)

---

## 📱 Project Overview

**QuickHire** is the client-side application for a comprehensive job portal platform. It provides job seekers with a modern interface to browse job listings, search by category and location, and apply for positions. The platform features a responsive design optimized for desktop, tablet, and mobile devices.

### Key Capabilities

- 🔍 **Job Search** - Search jobs by title, category, and location
- 📋 **Job Listings** - Browse detailed job postings with requirements and benefits
- 👤 **User Authentication** - Secure login and registration system
- 📱 **Job Applications** - Apply for jobs with resume and cover letter
- 🎯 **Admin Dashboard** - Manage job postings (for admin users)
- 🎨 **Responsive Design** - Works seamlessly on all devices

---

## ✨ Features

### For Job Seekers
- ✅ View all available job postings
- ✅ Advanced search and filtering (category, location, keywords)
- ✅ Detailed job information including requirements and benefits
- ✅ Apply for jobs with contact information and resume
- ✅ User authentication with secure token storage
- ✅ Responsive and intuitive UI

### For Administrators
- ✅ Dedicated admin dashboard
- ✅ Post and manage job listings
- ✅ View and manage applications
- ✅ Update job information

---

## 🛠️ Tech Stack

### Frontend Framework
- **Next.js 16.2.1** - React metaframework with SSR and static generation
- **React 19.2.4** - UI library
- **TypeScript 5** - Type-safe development

### Styling & Components
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Beautiful SVG icons
- **React Icons** - Additional icon library

### Development Tools
- **ESLint 9** - Code linting and quality
- **PostCSS 4** - CSS processing

### Build Tool
- **Turbopack** - Next.js optimized bundler

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** - Version 18 or higher ([Download](https://nodejs.org/))
- **npm** - Version 9 or higher (comes with Node.js)
- **Git** - For version control ([Download](https://git-scm.com/))

### Verify Installation
```bash
node --version    # Should be v18 or higher
npm --version     # Should be 9 or higher
```

---

## 📦 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/Shadhin282/quickhire-client-side
cd quickhire/quickhire-client-side
```

### 2. Install Dependencies
```bash
npm install
```

This command installs all required packages listed in `package.json`.

### 3. Setup Environment Variables
Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local  # If .env.example exists
# OR
touch .env.local            # Create new file
```

---

## 🔐 Environment Variables

Create a `.env.local` file in the project root with the following environment variables:

```env
# Backend API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1

# Optional: For production builds
# NEXT_PUBLIC_API_URL=https://quickhire-server-kappa.vercel.app/api/v1
```

### Variable Explanation

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:3000/api` |

**Important Notes:**
- Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser
- Never commit `.env.local` to version control (it's in `.gitignore`)
- For different environments, create `.env.local` (dev) or use deployment platform's secrets

### Environment Configuration Examples

**Development:**
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

**Staging:**
```env
NEXT_PUBLIC_API_URL=https://quickhire-server-kappa.vercel.app/api/v1
```

**Production:**
```env
NEXT_PUBLIC_API_URL=https://quickhire-server-kappa.vercel.app/api/v1
```

---

## 🚀 Running Locally

### Start Development Server
```bash
npm run dev
```

The application will be available at:
- **Local**: [http://localhost:3000](http://localhost:3000)
- **Network**: Look for `Local:` URL in terminal output

### What's Running
- Next.js development server with hot-reload
- TypeScript compilation
- TSX/JSX file watching
- Tailwind CSS compilation

### Verify Installation
1. Open [http://localhost:3000](http://localhost:3000) in your browser
2. You should see the QuickHire home page
3. Navigation should work (Jobs, Login, Register)
4. API calls should connect to your backend

### Troubleshooting
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install

# Run build to check for errors
npm run build

# Check for port conflicts
# If port 3000 is in use, Next.js will use the next available port
```

---

## 📂 Project Structure

```
quickhire-client-side/
├── app/                          # Next.js app directory
│   ├── page.tsx                 # Home page
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   ├── login/
│   │   └── page.tsx             # Login page
│   ├── register/
│   │   └── page.tsx             # Registration page
│   ├── jobs/
│   │   ├── page.tsx             # Job listings page
│   │   └── [id]/
│   │       └── page.tsx         # Job detail page
│   └── admin/
│       └── dashboard/
│           └── page.tsx         # Admin dashboard
│
├── components/                   # Reusable React components
│   ├── JobCard.tsx              # Job listing card
│   ├── SearchFilters.tsx        # Search and filter component
│   ├── Navbar.tsx               # Navigation bar
│   ├── Footer.tsx               # Footer component
│   ├── HeroSection.tsx          # Hero banner
│   ├── FeaturedJobs.tsx         # Featured jobs section
│   └── ...                      # Other components
│
├── lib/                         # Utility functions and hooks
│   ├── api.ts                   # API client functions
│   ├── types.ts                 # Type definitions (NEW)
│   ├── auth-context.tsx         # Authentication context
│   └── toast.tsx                # Toast notification utility
│
├── public/                      # Static assets
│   └── ...                      # Images, icons, etc.
│
├── .env.local                   # Environment variables (local)
├── .env.example                 # Environment variables template
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript configuration
├── next.config.ts               # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.mjs           # PostCSS configuration
└── README.md                    # This file
```

---

## 📜 Available Scripts

### Development
```bash
npm run dev
# Starts development server on http://localhost:3000
# Hot-reload enabled for instant changes
```

### Production Build
```bash
npm run build
# Creates optimized production build
# Generates .next/ directory with compiled code
# Run this before `npm start`
```

### Production Server
```bash
npm start
# Starts Next.js production server
# Must run `npm run build` first
# Port: 3000 (or next available if in use)
```

### Linting
```bash
npm run lint
# Runs ESLint to check code quality
# Fixes auto-fixable issues with --fix flag
```

---

## 🏗️ Production Build

### Build for Production
```bash
npm run build
```

### Verify Build
```bash
npm start
# Test production build locally
# Visit http://localhost:3000
```

### Build Output
- **Location**: `.next/` directory
- **Size**: ~500KB (gzipped)
- **Optimizations**: Code splitting, image optimization, CSS minification

### Automated Build Script
For one-command deployment preparation:

**Windows:**
```bash
.\build-production.bat
```

**Linux/Mac:**
```bash
./build-production.sh
```

---

## 🌐 Deployment

### Option 1: Vercel (Recommended)
Easiest deployment for Next.js applications:

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Set environment variables
6. Deploy!

```bash
# Environment variables in Vercel dashboard:
NEXT_PUBLIC_API_URL=https://your-api.com/api
```

### Option 2: Docker
```bash
# Build Docker image
docker build -t quickhire-client:latest .

# Run container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api \
  quickhire-client:latest
```

### Option 3: Traditional Server (Node.js)
```bash
# On your server:
git clone your-repo
cd quickhire-client-side
npm install --production
npm run build
npm start
```

### Option 4: AWS/Azure/GCP
Deploy `.next/` directory with:
- AWS Amplify
- Azure App Service
- Google Cloud Run
- Or your preferred serverless platform

---

## 🌍 API Integration

The application connects to the QuickHire backend API. Ensure:

1. **Backend is running** on configured API URL
2. **CORS is enabled** on backend (if on different domain)
3. **API endpoints match** the expected format

### API Endpoints Used
- `GET /api/jobs` - Fetch all jobs
- `GET /api/jobs/:id` - Fetch single job
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register user
- `POST /api/applications` - Submit job application

---

## 🔒 Security

### Best Practices Implemented
- ✅ **Type Safety** - Full TypeScript coverage
- ✅ **Authentication** - Secure token-based auth
- ✅ **HTTPS Ready** - Works with SSL/TLS
- ✅ **Environment Secrets** - Never commit sensitive data
- ✅ **CORS Protected** - API integration security

### Before Deployment
- [ ] Set strong environment variables
- [ ] Enable HTTPS on production
- [ ] Configure CORS on backend
- [ ] Review security headers
- [ ] Update dependencies: `npm audit fix`

---

## 🚨 Troubleshooting

### Port 3000 Already in Use
```bash
# Windows: Find and kill process
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### API Connection Errors
```
Check:
1. Backend server is running
2. NEXT_PUBLIC_API_URL is correct
3. Backend CORS is configured
4. Network connectivity
```

### Build Errors
```bash
# Clear and rebuild
rm -rf node_modules .next
npm install
npm run build
```

### TypeScript Errors
```bash
# Check types
npx tsc --noEmit

# Regenerate types
rm -rf node_modules/.cache
npm install
```

---

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [API Documentation](../API_TESTING_GUIDE.md) - Backend API guide

---

## 🤝 Contributing

We welcome contributions! Here's how to help:

### Process
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Standards
- Write TypeScript for type safety
- Follow ESLint rules
- Use functional components with hooks
- Write descriptive commit messages

---

## 📞 Support & Contact

### Getting Help
- 📖 Check [PRODUCTION_DEPLOYMENT.md](./PRODUCTION_DEPLOYMENT.md) for deployment help
- 🐛 Report bugs on GitHub Issues
- 💬 Start Discussions for questions
- 📧 Email: your-email@example.com

### Additional Resources
- [QuickHire Backend Repository](../quickhire-server-side)
- [Admin Guide](../ADMIN_DASHBOARD_GUIDE.md)
- [API Testing Guide](../API_TESTING_GUIDE.md)
- [Setup Complete Documentation](../SETUP_COMPLETE.md)

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🎯 Roadmap

### Planned Features
- [ ] Advanced job filtering with saved searches
- [ ] User profile with application history
- [ ] Email notifications for new jobs
- [ ] Dark mode support
- [ ] Multi-language support
- [ ] Mobile app version
- [ ] Real-time notifications

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vercel](https://vercel.com/) - Hosting platform
- [Lucide React](https://lucide.dev/) - Icons

---

<div align="center">

### Made with ❤️ by the QuickHire Team

**[Live Demo](https://quickhire-project.vercel.app/)** • **[Report Bug](../../issues)** • **[Request Feature](../../issues)**

</div>
