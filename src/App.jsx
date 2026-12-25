import React, { Component, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import TopNav from "./components/Sidebar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import AITwin from "./components/AITwin";
import Contact from "./pages/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0e0c0a] text-[#f0ece3] flex items-center justify-center p-6 text-center">
          <div className="space-y-4 max-w-md">
            <h1 className="font-display text-2xl font-bold text-[#c9a84c]">Something went wrong</h1>
            <p className="text-sm text-[rgba(240,236,227,0.68)]">
              An unexpected display error occurred. Reload the page to continue.
            </p>
            <button onClick={() => window.location.reload()} className="btn-gold">
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-20 text-center">
      <div className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[#c9a84c]">404</p>
        <h1 className="font-display text-4xl font-bold text-[#f0ece3]">Page not found</h1>
        <p className="text-sm text-[rgba(240,236,227,0.65)]">That route does not exist on this portfolio.</p>
        <a href="/" className="btn-gold mt-2">Return Home</a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen bg-[#0e0c0a] text-[#f0ece3] antialiased selection:bg-gold/20 selection:text-gold-light relative overflow-x-hidden">
            <div className="grain-overlay" aria-hidden="true" />
            <TopNav />
            <main className="relative z-10 w-full">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route
                  path="/ai-twin"
                  element={
                    <div className="flex min-h-[100dvh] w-full items-center justify-center px-4 pt-20 pb-8 sm:px-12 md:px-24">
                      <div className="w-full max-w-3xl h-[calc(100dvh-7rem)] max-h-[760px]">
                        <AITwin />
                      </div>
                    </div>
                  }
                />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </div>
        </Router>
      </ErrorBoundary>
    </MotionConfig>
  );
}
