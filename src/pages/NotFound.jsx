import { Link } from "react-router-dom";
import Footer from "../components/Footer";

export default function NotFound() {
  return (
    <>
      <main className="flex flex-col items-center gap-5 px-5 py-24 text-center">
        <h1 className="text-3xl sm:text-4xl">Page not found</h1>
        <p>This page doesn't exist or has moved.</p>
        <Link to="/projects" className="text-blue-400 underline">
          See all projects
        </Link>
      </main>
      <Footer />
    </>
  );
}
