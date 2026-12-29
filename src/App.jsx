import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import NavBar from "./components/NavBar";
import PageTitle from "./components/PageTitle";
import ScrollToTop from "./components/ScrollToTop";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectPage from "./pages/ProjectPage";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";

function App() {
  return (
    <Router>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:text-black focus:p-3"
      >
        Skip to content
      </a>

      <NavBar />

      {/* Page Routing */}
      <div id="content" tabIndex={-1} className="outline-none">
        <ScrollToTop />
        <PageTitle />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            element={
              <div className="flow-root">
                <Outlet />
              </div>
            }
          >
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
