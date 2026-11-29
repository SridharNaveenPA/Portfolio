/**
 * Video configuration file.
 *
 * To add, remove, or reorder videos:
 *   1. Upload your .mp4 to Cloudinary (cloudinary.com → Media Library → Upload)
 *   2. Copy the video URL from Cloudinary
 *   3. Add or edit an entry in this array
 *   4. Push to GitHub — Vercel will auto-deploy
 *
 * Fields:
 *   id        — unique string identifier
 *   title     — displayed below the video in the reels viewer
 *   url       — Cloudinary direct video URL (or any public .mp4 URL)
 *   poster    — optional thumbnail image URL; leave empty string "" to use browser default
 */

const videos = [
  {
    id: "1",
    title: "Short-Form Edit",
    url: "https://res.cloudinary.com/wi86qkqk/video/upload/v1795771356/Silver_City_-_Rouch_Cut.mp4",
    poster: "",
  },
  {
    id: "2",
    title: "Talking Head Cut",
    url: "https://res.cloudinary.com/wi86qkqk/video/upload/v1795767501/Revive_Roots.mp4",
    poster: "",
  },
  {
    id: "3",
    title: "Brand Reel",
    url: "https://res.cloudinary.com/wi86qkqk/video/upload/v1795767499/Karthick_Erode4.mp4",
    poster: "",
  },
  {
    id: "4",
    title: "Long-Form Highlight",
    url: "https://res.cloudinary.com/wi86qkqk/video/upload/v1795767498/Karthick_Erode5.mp4",
    poster: "",
  },
  {
    id: "5",
    title: "Cinematic Edit",
    url: "https://res.cloudinary.com/wi86qkqk/video/upload/v1795771356/Silver_City_-_Rouch_Cut.mp4",
    poster: "",
  },
  {
    id: "6",
    title: "Social Media Cut",
    url: "https://res.cloudinary.com/wi86qkqk/video/upload/v1795767501/Revive_Roots.mp4",
    poster: "",
  },
  {
    id: "7",
    title: "Motion Reel",
    url: "https://res.cloudinary.com/wi86qkqk/video/upload/v1795767499/Karthick_Erode4.mp4",
    poster: "",
  },
  {
    id: "8",
    title: "Vertical Story",
    url: "https://res.cloudinary.com/wi86qkqk/video/upload/v1795767498/Karthick_Erode5.mp4",
    poster: "",
  },
];

export default videos;
