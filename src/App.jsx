import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  NavLink,
} from "react-router-dom";
import PageTitle from "./components/PageTitle";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectPage from "./pages/ProjectPage";
import Projects from "./pages/Projects";

function App() {
  return (
    <Router>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:text-black focus:p-3"
      >
        Skip to content
      </a>

      {/* Shared Navigation Bar */}
      <nav className="pl-4 pr-8 md:pl-12 md:pr-18 py-5 bg-black border-b border-b-zinc-700 text-white flex items-center justify-between">
        <Link to="/">
          <img
            className="object-cover h-10"
            src="/img/icons/initials.png"
            alt="Oswaldo Cortes-Tinoco, home"
          />
        </Link>

        <div className="flex gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-blue-400"
                : "hover:text-blue-400 transition-colors"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive
                ? "text-blue-400"
                : "hover:text-blue-400 transition-colors"
            }
          >
            Projects
          </NavLink>
        </div>
      </nav>

      {/* Page Routing */}
      <div id="content" tabIndex={-1} className="outline-none">
        <ScrollToTop />
        <PageTitle />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
