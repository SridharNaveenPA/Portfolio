# Sridhar Naveen — Portfolio

Personal portfolio website for Sridhar Naveen, Freelance Video Editor.

Built with React + Vite. Hosted on Vercel. Videos hosted on Cloudinary.

---

## Live Site

`https://sridhar-naveen-portfolio.vercel.app` *(URL assigned after first deploy)*

---

## Features

- Full-screen hero homepage
- Instagram Reels-style vertical video viewer
- Swipe (mobile), mouse-wheel, and keyboard navigation
- Autoplay muted with one-tap unmute
- Cloudinary video delivery — no large files in this repo
- Responsive across mobile, tablet, and desktop

---

## Adding or Updating Videos

1. Upload your `.mp4` file to [Cloudinary](https://cloudinary.com) → Media Library
2. Click the video → Copy URL (direct `.mp4` link)
3. Open `src/data/videos.js`
4. Add a new entry or update an existing one:

```js
{
  id: "9",
  title: "Your Video Title",
  url: "https://res.cloudinary.com/YOUR_CLOUD/video/upload/v.../your-video.mp4",
  poster: "",   // leave empty for auto browser thumbnail
}
```

5. Save, commit, push to GitHub — Vercel auto-deploys in ~30 seconds.

---

## Adding Your Profile Photo

1. Place your photo at `src/assets/images/profile.jpg`
2. Open `src/pages/HomePage.jsx`
3. At the top of the file, change:
   ```js
   const profileImg = null;
   ```
   to:
   ```js
   import profileImg from '../assets/images/profile.jpg';
   ```
4. Save, commit, push.

---

## Local Development

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`

---

## Deployment (Vercel)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your GitHub repo
3. Framework: **Vite** (auto-detected)
4. Click Deploy — that's it.

Future deploys happen automatically on every `git push`.

---

## Project Structure

```
src/
  assets/images/      ← put your profile photo here
  components/
    ui/Icons.jsx      ← all SVG icons
    ReelSlide.jsx     ← single video slide component
    ReelsViewer.jsx   ← full reels viewer (navigation, layout)
  data/
    videos.js         ← edit this to manage your video list
  hooks/
    useSwipe.js       ← touch gesture detection
    useKeyboard.js    ← keyboard navigation
    useWheelNav.js    ← mouse-wheel navigation
  pages/
    HomePage.jsx      ← hero page
  styles/
    globals.css       ← design tokens, reset, utilities
    homepage.css      ← homepage styles
    reels.css         ← reels viewer styles
  App.jsx             ← routes
  main.jsx            ← entry point
```
