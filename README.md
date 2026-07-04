# Wedzat Landing Page - Standalone Next.js Application

A production-ready, independently deployable Next.js application containing the Wedzat landing page. This is a complete extraction from the original Wedzat monorepo with all dependencies included.

## 🚀 Quick Start

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser to http://localhost:3001
```

### Building for Production

```bash
# Build the project
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
New-Landing/
├── app/
│   ├── components/
│   │   └── landing/
│   │       ├── Landing.tsx          # Main landing page component
│   │       ├── RoleSelectionModal.tsx
│   │       └── landing.css
│   ├── globals.css                  # Global styles
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # Home page (/)
├── data/
│   └── blogData.json                # Blog content data
├── public/
│   ├── pics/                        # Product images
│   ├── icons/                       # Icon assets
│   └── videos/                      # Video assets
├── next.config.ts                   # Next.js configuration
├── tailwind.config.ts               # Tailwind CSS configuration
├── tsconfig.json                    # TypeScript configuration
├── postcss.config.mjs               # PostCSS configuration
└── package.json                     # Dependencies and scripts
```

## 🎯 Features

- **Landing Page**: Full-featured wedding platform landing page
- **Video Banner**: Rotating wedding photography banner
- **Vendor Cards**: Interactive vendor showcase
- **Blog Section**: Blog posts and trending stories
- **Role Selection Modal**: User journey selection
- **Responsive Design**: Mobile, tablet, and desktop layouts
- **Animations**: Confetti celebration effects, smooth transitions
- **Tailwind CSS**: Utility-first CSS framework

## 🛠️ Technologies Used

- **Next.js 15.5.7**: React framework
- **React 19.0.0**: UI library
- **TypeScript 5.9.2**: Type-safe JavaScript
- **Tailwind CSS 4**: Utility CSS framework
- **Lucide React**: Icon library
- **React Icons**: Additional icon library

## 📦 Dependencies

### Runtime
- `next`: ^15.5.7
- `react`: ^19.0.0
- `react-dom`: ^19.0.0
- `lucide-react`: ^0.479.0
- `react-icons`: ^5.5.0

### Development
- `typescript`: 5.9.2
- `tailwindcss`: ^4
- `@tailwindcss/postcss`: ^4

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will auto-detect Next.js and configure settings
4. Deploy with one click

```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms

This app uses the `standalone` output mode, making it lightweight and deployable to:
- Netlify
- AWS Amplify
- Google Cloud Run
- Azure App Service
- DigitalOcean

## 🔧 Configuration

### Next.js Config
The `next.config.ts` includes:
- Standalone output for minimal bundle size
- Image optimization
- Security headers
- TypeScript strict mode

### Tailwind Config
Configured with app router path patterns:
```typescript
content: [
  './app/**/*.{js,ts,jsx,tsx}',
  './components/**/*.{js,ts,jsx,tsx}',
]
```

## 🖼️ Assets

All required assets are included in the `public` folder:
- Product images in `public/pics/`
- Icon assets in `public/icons/`
- Video files in `public/videos/`

For video assets, replace `/videos/*.mp4` files with actual video content.

## 📱 Responsive Breakpoints

The design is mobile-first with breakpoints:
- Mobile: < 640px (sm)
- Tablet: 640px - 1024px (md, lg)
- Desktop: > 1024px (xl, 2xl)

## 🔐 Security Features

- Strict Content Security Policy
- X-Frame-Options: SAMEORIGIN
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy for camera, microphone, geolocation

## 🚨 Known Limitations

This is a landing page extraction with:
- Navigation routes point to the original Wedzat platform (can be customized)
- Blog links navigate to article routes (requires blog implementation)
- Social links point to external Wedzat social profiles
- Video sources assume `/videos/herovideo.mp4` and `/videos/v2.mp4`

## 📝 Environment Variables

No environment variables are required for basic functionality. The app is fully static.

For custom functionality, extend `.env.local` as needed.

## 🐛 Troubleshooting

### Images not loading
- Ensure all image files exist in `public/pics/`
- Check image paths in Landing.tsx constants

### Videos not playing
- Replace video files in `public/videos/`
- Ensure video format is MP4 (h.264)
- Check browser video codec support

### Styles not applying
- Clear Next.js cache: `rm -rf .next`
- Rebuild: `npm run build`

## 📄 License

This is a commercial project. All rights reserved.

## 🤝 Support

For issues or questions about the extracted landing page, refer to the original Wedzat project documentation.

## 🔄 Updates

To keep this app updated with future Landing.tsx changes:
1. Update `app/components/landing/Landing.tsx`
2. Update `data/blogData.json` if blog data changes
3. Update `public/` assets as needed
4. Rebuild: `npm run build`

---

**Happy deploying! 🎉**
