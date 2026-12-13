import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import { AuthProvider } from "./AuthContext.jsx";
import "./pages/pages.css";

// Performance: only the Home page is in the main bundle. Every other page is
// loaded on demand (code splitting), so the first page loads faster.
const About = lazy(() => import("./pages/About.jsx"));
const Projects = lazy(() => import("./pages/Projects.jsx"));
const Education = lazy(() => import("./pages/Education.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const SignIn = lazy(() => import("./pages/SignIn.jsx"));
const SignUp = lazy(() => import("./pages/SignUp.jsx"));
const Messages = lazy(() => import("./pages/Messages.jsx"));

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <main>
        <Suspense fallback={<p className="container" style={{ padding: "2rem 0" }}>Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/education" element={<Education />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/messages" element={<Messages />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </AuthProvider>
  );
}
