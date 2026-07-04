# Assets Required for New-Landing

This file lists all assets that need to be copied from the original project to make the landing page fully functional.

## 🖼️ Critical Assets to Copy

All assets must be placed in `New-Landing/public/` to match the directory structure below:

### Banner Images
```
public/pics/
├── decorationbanner.jpeg    (Hero banner slide 1)
├── venuebanner.jpeg         (Hero banner slide 2)
├── photobanner.jpeg         (Hero banner slide 3)
└── photobanner2.jpeg        (Hero banner slide 4)
```

### Couple Avatar Images
```
public/pics/
├── copule1.png              (Couple avatar 1)
├── couple2.png              (Couple avatar 2)
├── couple3.jpeg             (Couple avatar 3)
└── couple4.jpg              (Couple avatar 4)
```

### Vendor Images
```
public/pics/
├── photographerimg.jpeg     (Photographer vendor card image)
├── makeupartistimg.jpg      (Makeup artist vendor card image)
├── decoratorimg.jpg         (Decorator vendor card image)
└── venueimg.jpg             (Venue vendor card image)
```

### UI Assets & Icons
```
public/icons/
├── WedzatLogoMain.png       (Logo - PNG version)
└── WedzatLogoMain.svg       (Logo - SVG version)

public/pics/
├── wedzat.png               (Logo alternate)
├── likeicon.png             (Like animation icon)
└── hearticon.png            (Heart animation icon)
```

### Vendor Category Logos
```
public/pics/
├── makeuplogo.jpeg          (Makeup artist category logo)
├── decorationlogo.jpeg      (Decoration category logo)
└── photographerlogo.jpeg    (Photographer category logo)
```

### Three Audiences Section Images
```
public/pics/
├── image1.png               (Planning your dream wedding card)
├── image2.png               (Married couples card)
└── image3.png               (Vendor business card)
```

### Blog Post Cover Images
```
public/pics/
├── blog-post-1-1.svg        (Destination Wedding blog cover)
├── blog-post-2-1.svg        (Choose Vendors blog cover)
├── blog-post-3-1.svg        (Wedding Décor blog cover)
├── blog-post-4-1.svg        (Bridal Beauty blog cover)
├── blog-post-5-1.svg        (Real Weddings blog cover)
└── blog-post-6-1.svg        (Micro Luxury Weddings blog cover)
```

### Role Selection Modal Images
```
public/pics/
├── imagemarried.png         (Married couples modal image)
├── imageplanning.png        (Planning couples modal image)
├── imagevendor.png          (Vendor modal image)
└── explorer.png             (Guest explorer modal image)
```

### Video Assets
```
public/videos/
├── herovideo.mp4            (Hero section video - main phone mockup)
└── v2.mp4                   (Vendor extraction video example)
```

### Secondary Images
```
public/pics/
└── secondimg.jpg            (Background card in hero section)
```

## 📋 Copy Instructions

### From Original Project

Copy all files from `wedzat-web/public/` to `New-Landing/public/`:

```bash
# From the project root directory
cp -r public/pics/* New-Landing/public/pics/
cp -r public/icons/* New-Landing/public/icons/
cp -r public/videos/* New-Landing/public/videos/ 2>/dev/null || true
```

Or using Windows PowerShell:
```powershell
Copy-Item -Path "public/pics/*" -Destination "New-Landing/public/pics/" -Recurse
Copy-Item -Path "public/icons/*" -Destination "New-Landing/public/icons/" -Recurse
Copy-Item -Path "public/videos/*" -Destination "New-Landing/public/videos/" -Recurse -ErrorAction SilentlyContinue
```

## ✅ Verification Checklist

After copying assets, verify:

- [ ] `New-Landing/public/pics/` contains 28+ image files
- [ ] `New-Landing/public/icons/` contains at least 2 logo files
- [ ] `New-Landing/public/videos/` contains .mp4 files
- [ ] All referenced assets load in browser without 404 errors
- [ ] Hero banner slides rotate properly
- [ ] Blog post cover images display correctly
- [ ] Logo appears in header and footer

## 🎬 Video Asset Details

The app references two video files:
- **herovideo.mp4**: Displays in the hero section mobile mockup (18-30 seconds recommended)
- **v2.mp4**: Vendor extraction video in the "Extract Vendors" section (20-40 seconds recommended)

For demo purposes, you can:
1. Use placeholder videos from a stock video service
2. Replace with your own wedding videos
3. Temporarily disable if unavailable (edit Landing.tsx video tags)

## 🔍 Asset Path Verification

All asset paths in `Landing.tsx` are relative to the `public/` folder:
- Image paths: `/pics/filename.ext`
- Icon paths: `/icons/filename.ext`
- Video paths: `/videos/filename.mp4`

No path modifications are needed if assets are copied correctly.

## 📦 Total Assets Summary

| Category | Count | Format |
|----------|-------|--------|
| Images | 26+ | PNG, JPEG, SVG |
| Videos | 2 | MP4 |
| Icons | 2 | PNG, SVG |
| **Total** | **30+** | Mixed |

## 🚨 What Happens If Assets Are Missing?

The landing page will still render, but:
- Missing images show browser broken-image icons
- Videos fail to load (show black box)
- Icons may not display properly
- UI will have visual gaps

All functionality (navigation, interactions, animations) continues to work regardless of missing assets.

## 💡 Alternative: Host Assets Externally

If you don't want to include assets locally, you can:

1. Upload all assets to a CDN (Cloudinary, Imgix, etc.)
2. Update asset paths in `Landing.tsx`:
   ```typescript
   const wedzatlogo = "https://your-cdn.com/icons/WedzatLogoMain.png";
   const decorationBanner = "https://your-cdn.com/pics/decorationbanner.jpeg";
   // ...
   ```

This reduces deployment size but requires external service management.
