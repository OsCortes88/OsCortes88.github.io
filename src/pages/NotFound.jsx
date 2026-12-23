import { Link } from "react-router-dom";
import Footer from "../components/Footer";

export default function NotFound() {
  return (
    // Fills the screen below the nav bar, which is 4.75rem tall
    <div className="flex min-h-[calc(100dvh-4.75rem)] flex-col">
      <main className="flex grow flex-col items-center justify-center gap-5 px-5 py-24 text-center">
        <h1 className="text-3xl sm:text-4xl">Page not found</h1>
        <p>This page doesn't exist or has moved.</p>
        <Link to="/projects" className="font-semibold underline">
          See all projects
        </Link>
      </main>
      <Footer />
    </div>
  );
}
