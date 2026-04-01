# Next.js 3D Bee Website - Setup Instructions

## What's Been Done

I've successfully converted your HTML/CSS/JS website to Next.js! Here's what was updated:

### Files Modified:
1. **app/page.tsx** - Main page component with all sections (Home, About, Gallery, Contact)
2. **app/globals.css** - Complete styling from the original CSS
3. **app/layout.tsx** - Added Font Awesome icons and updated metadata
4. **app/model-viewer.d.ts** - TypeScript definitions for the 3D model viewer

## ⚠️ Important: Assets Need to be Copied

You need to manually copy these files from the original website to the Next.js public folder:

**Source:** `c:\Users\LENOVO\OneDrive\Desktop\3d\3d_scroll_website\`
**Destination:** `c:\Users\LENOVO\OneDrive\Desktop\3d\nextjs\3d\public\`

### Files to Copy:
- `bee1.png` (yellow bee image)
- `bee3.png` (green bee image)  
- `bee_flying.glb` (3D model file)

### How to Copy (Windows):
1. Open File Explorer
2. Navigate to `c:\Users\LENOVO\OneDrive\Desktop\3d\3d_scroll_website\`
3. Select the three files: `bee1.png`, `bee3.png`, `bee_flying.glb`
4. Copy them (Ctrl+C)
5. Navigate to `c:\Users\LENOVO\OneDrive\Desktop\3d\nextjs\3d\public\`
6. Paste them (Ctrl+V)

## Running the Website

Once you've copied the assets:

1. Open a terminal/command prompt
2. Navigate to the project folder:
   ```
   cd c:\Users\LENOVO\OneDrive\Desktop\3d\nextjs\3d
   ```

3. Install dependencies (if not already done):
   ```
   npm install
   ```

4. Run the development server:
   ```
   npm run dev
   ```

5. Open your browser and go to: `http://localhost:3000`

## Features Included

✅ Scroll-based 3D model animation (bee rotates as you scroll)
✅ Smooth reveal animations for content
✅ Responsive design (mobile, tablet, desktop)
✅ Interactive gallery with hover effects
✅ Contact form
✅ Beautiful purple/gold color scheme
✅ Font Awesome icons
✅ Custom fonts (Inter & Playfair Display)

## What's Different from HTML Version

- Uses Next.js Image component for optimized images
- Client-side rendering with 'use client' directive
- TypeScript for better type safety
- Next.js Script component for loading model-viewer library
- Better code organization with React components

Enjoy your new Next.js 3D website! 🐝✨
