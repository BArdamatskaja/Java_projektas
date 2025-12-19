import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <nav className="max-w-4xl mx-auto p-4 flex gap-4 ">
      <Link
        to="/projects"
        className="text-[#F7ECE1] hover:underline"
      >
        Projects
      </Link>

      <Link
        to="/projects/new"
        className="text-[#F7ECE1] hover:underline"
      >
        New Project
      </Link>
    </nav>
  );
}
