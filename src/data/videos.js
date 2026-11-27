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
    url: "https://res.cloudinary.com/demo/video/upload/v1689000000/portfolio/sample1.mp4",
    poster: "",
  },
  {
    id: "2",
    title: "Talking Head Cut",
    url: "https://res.cloudinary.com/demo/video/upload/v1689000000/portfolio/sample2.mp4",
    poster: "",
  },
  {
    id: "3",
    title: "Brand Reel",
    url: "https://res.cloudinary.com/demo/video/upload/v1689000000/portfolio/sample3.mp4",
    poster: "",
  },
  {
    id: "4",
    title: "Long-Form Highlight",
    url: "https://res.cloudinary.com/demo/video/upload/v1689000000/portfolio/sample4.mp4",
    poster: "",
  },
  {
    id: "5",
    title: "Cinematic Edit",
    url: "https://res.cloudinary.com/demo/video/upload/v1689000000/portfolio/sample5.mp4",
    poster: "",
  },
  {
    id: "6",
    title: "Social Media Cut",
    url: "https://res.cloudinary.com/demo/video/upload/v1689000000/portfolio/sample6.mp4",
    poster: "",
  },
  {
    id: "7",
    title: "Motion Reel",
    url: "https://res.cloudinary.com/demo/video/upload/v1689000000/portfolio/sample7.mp4",
    poster: "",
  },
  {
    id: "8",
    title: "Vertical Story",
    url: "https://res.cloudinary.com/demo/video/upload/v1689000000/portfolio/sample8.mp4",
    poster: "",
  },
];

export default videos;
