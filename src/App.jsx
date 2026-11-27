/**
 * App.jsx — root component with routing.
 *
 * Routes:
 *   /        → HomePage (hero, social links, CTA)
 *   /reels   → ReelsViewer (full-screen video experience)
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ReelsViewer from './components/ReelsViewer';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/reels" element={<ReelsViewer />} />
      </Routes>
    </BrowserRouter>
  );
}
