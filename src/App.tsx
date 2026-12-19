import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { adoptAuthSession } from "./lib/accountAuth";
import { syncLessonsFromSupabase } from "./lib/lessonEdits";
import { supabase } from "./lib/supabaseClient";
import { ScrollToTop } from "./components/ScrollToTop";
import { SiteLayout } from "./components/SiteLayout";
import { PurchaseProvider } from "./context/PurchaseContext";
import { AdminHomePage, AdminLoginPage } from "./pages/AdminPages";
import { AboutPage } from "./pages/AboutPage";
import { AgencyAdminPage, AgencyDirectoryPage, AgencyRegisterPage } from "./pages/AgencyPages";
import { CheckoutCancelPage } from "./pages/CheckoutCancelPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { CheckoutSuccessPage } from "./pages/CheckoutSuccessPage";
import { CreateProfilePage } from "./pages/CreateProfilePage";
import { ContributePage } from "./pages/ContributePage";
import { CoursePage } from "./pages/CoursePage";
import { CoursesPage } from "./pages/CoursesPage";
import { FounderPage, ProfilePage } from "./pages/DirectoryPages";
import { EventsPage } from "./pages/EventsPage";
import { FeedPage } from "./pages/FeedPage";
import { HomePage } from "./pages/HomePage";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { PrivacyPage, TermsPage } from "./pages/LegalPages";
import { LessonPage } from "./pages/LessonPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProgramPage } from "./pages/ProgramPage";

function AuthBridge() {
  useEffect(() => {
    const stopAuth = adoptAuthSession();
    void syncLessonsFromSupabase();
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "INITIAL_SESSION" || event === "TOKEN_REFRESHED") {
        void syncLessonsFromSupabase();
      }
    });
    return () => {
      stopAuth();
      data.subscription.unsubscribe();
    };
  }, []);
  return null;
}

export function App() {
  return (
    <PurchaseProvider>
      <AuthBridge />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="program" element={<ProgramPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="checkout/success" element={<CheckoutSuccessPage />} />
            <Route path="checkout/cancel" element={<CheckoutCancelPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="create-profile" element={<CreateProfilePage />} />
            <Route path="feed" element={<FeedPage />} />
            <Route path="founder" element={<FounderPage />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="courses/:courseSlug" element={<CoursePage />} />
            <Route path="courses/:courseSlug/:lessonSlug" element={<LessonPage />} />
            <Route path="how-it-works" element={<HowItWorksPage />} />
            <Route path="events" element={<EventsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="terms" element={<TermsPage />} />
            <Route path="contribute" element={<ContributePage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="agencies/register" element={<AgencyRegisterPage />} />
            <Route path="agencies/directory" element={<AgencyDirectoryPage />} />
            <Route path="admin/login" element={<AdminLoginPage />} />
            <Route path="admin" element={<AdminHomePage />} />
            <Route path="admin/agencies" element={<AgencyAdminPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PurchaseProvider>
  );
}
