import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HomePage } from './pages/HomePage';
import { EventsPage } from './pages/EventsPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { CommunityPage } from './pages/CommunityPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CatanGuidePage } from './pages/CatanGuidePage';
import { MemberUpdatesPage } from './pages/MemberUpdatesPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experiences" element={<Navigate to="/#experiences" replace />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/event-list" element={<Navigate to="/events" replace />} />
          <Route path="/events/:slug" element={<EventDetailPage />} />
          <Route path="/event-details-1/:slug" element={<EventDetailPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blank-2" element={<Navigate to="/about" replace />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/how-to-play-catan" element={<CatanGuidePage />} />
          <Route path="/notifications" element={<MemberUpdatesPage />} />
          <Route path="/my-subscriptions" element={<MemberUpdatesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
