import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutConferencePage } from './pages/AboutConferencePage';
import { AboutTaePage } from './pages/AboutTaePage';
import { AdvisoryCommitteePage } from './pages/AdvisoryCommitteePage';
import { AuthorGuidelinesPage } from './pages/AuthorGuidelinesPage';
import { CallForPapersPage } from './pages/CallForPapersPage';
import { ContactFaqPage } from './pages/ContactFaqPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ImportantDatesPage } from './pages/ImportantDatesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OrganizingCommitteePage } from './pages/OrganizingCommitteePage';
import { PaperSubmissionPage } from './pages/PaperSubmissionPage';
import { PreviousConferenceDetailPage } from './pages/PreviousConferenceDetailPage';
import { PreviousConferencesPage } from './pages/PreviousConferencesPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { PublicationPage } from './pages/PublicationPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { SchedulePage } from './pages/SchedulePage';
import { SpeakersPage } from './pages/SpeakersPage';
import { TechnicalProgramCommitteePage } from './pages/TechnicalProgramCommitteePage';
import { TracksPage } from './pages/TracksPage';
import { VenuePage } from './pages/VenuePage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const main = document.getElementById('main-content');
    main?.classList.remove('page-enter');
    void main?.offsetWidth;
    main?.classList.add('page-enter');

    if (hash) {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="min-h-screen flex flex-col bg-bg text-text">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" tabIndex={-1} className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-conference" element={<AboutConferencePage />} />
            <Route path="/about-tae" element={<AboutTaePage />} />
            <Route path="/call-for-papers" element={<CallForPapersPage />} />
            <Route path="/tracks" element={<TracksPage />} />
            <Route path="/important-dates" element={<ImportantDatesPage />} />
            <Route path="/author-guidelines" element={<AuthorGuidelinesPage />} />
            <Route path="/paper-submission" element={<PaperSubmissionPage />} />
            <Route path="/registration" element={<RegistrationPage />} />
            <Route path="/speakers" element={<SpeakersPage />} />
            <Route path="/organizing-committee" element={<OrganizingCommitteePage />} />
            <Route path="/advisory-committee" element={<AdvisoryCommitteePage />} />
            <Route
              path="/technical-program-committee"
              element={<TechnicalProgramCommitteePage />}
            />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="/publication" element={<PublicationPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/previous-conferences" element={<PreviousConferencesPage />} />
            <Route
              path="/previous-conferences/2025-pending-verification"
              element={<Navigate to="/previous-conferences/sem-2024" replace />}
            />
            <Route path="/previous-conferences/:slug" element={<PreviousConferenceDetailPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/venue" element={<VenuePage />} />
            <Route path="/contact" element={<ContactFaqPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
