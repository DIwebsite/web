import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesOverview } from './pages/ServicesOverview';
import { MediaPage } from './pages/services/MediaPage';
import { FilmsPage } from './pages/services/FilmsPage';
import { PicturesPage } from './pages/services/PicturesPage';
import { DigitalPage } from './pages/services/DigitalPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { TrainingPage } from './pages/TrainingPage';
import { RateCardPage } from './pages/RateCardPage';
import { BookingPage } from './pages/BookingPage';
import { EnquiryPage } from './pages/EnquiryPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { ScrollToTop } from './components/common/ScrollToTop';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesOverview />} />
            <Route path="/services/media" element={<MediaPage />} />
            <Route path="/services/films" element={<FilmsPage />} />
            <Route path="/services/pictures" element={<PicturesPage />} />
            <Route path="/services/digital" element={<DigitalPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/rate-card" element={<RateCardPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/enquiry" element={<EnquiryPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;