import React, { Component, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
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
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = "Lakshya Gupta | " + ({"/":"Portfolio", "/about":"About", "/projects":"Projects", "/ai-twin":"AI Twin", "/contact":"Contact"}[pathname] || "Page not found");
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
  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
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
        <Link to="/" className="btn-gold mt-2">Return Home</Link>
      </div>
    </div>
  );
}

function AppContent() {
  const { pathname } = useLocation();
  return (
    <ErrorBoundary resetKey={pathname}>
      <ScrollToTop />
      <div className="min-h-screen portfolio">
        <TopNav />
        <main id="main-content" key={pathname} className="page-enter">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route
              path="/ai-twin"
              element={
                <div className="twin-page">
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
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <AppContent />
      </Router>
    </MotionConfig>
  );
}
