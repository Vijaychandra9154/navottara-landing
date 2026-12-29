import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Technology from "./pages/Technology";
import { ProjectsPage, ProjectDetailPage } from "./pages/Projects";
import Research from "./pages/Research";
import Updates from "./pages/Updates";
import About from "./pages/About";
import Company from "./pages/Company";
import Contact from "./pages/Contact";
import { PrivacyPage, TermsPage } from "./pages/Legal";

export default function App() {
  // Vite BASE_URL ends with "/" (e.g. "/navottara-landing/"); strip the trailing slash for basename.
  const basename = import.meta.env.BASE_URL.replace(/\/+$/, "") || "/";

  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="technology" element={<Technology />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:slug" element={<ProjectDetailPage />} />
          <Route path="research" element={<Research />} />
          <Route path="updates" element={<Updates />} />
          <Route path="about" element={<About />} />
          <Route path="company" element={<Company />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
