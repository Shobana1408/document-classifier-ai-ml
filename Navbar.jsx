import { Link, NavLink } from "react-router-dom";
import { FileText, Upload, History, Info } from "lucide-react";

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-primary font-semibold"
      : "text-slate-600 hover:text-primary";

  return (
    <nav className="bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="AI Document Classifier Logo"
            className="w-10 h-10 object-contain"
          />
          <div>
            <h1 className="text-xl font-bold text-secondary">
              AI Document Classifier
            </h1>
            <p className="text-xs text-slate-500">
              ML-powered document classification
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-6 text-sm">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/upload" className={navLinkClass}>
            <span className="flex items-center gap-1">
              <Upload size={16} />
              Upload
            </span>
          </NavLink>

          <NavLink to="/history" className={navLinkClass}>
            <span className="flex items-center gap-1">
              <History size={16} />
              History
            </span>
          </NavLink>

          <NavLink to="/model-info" className={navLinkClass}>
            <span className="flex items-center gap-1">
              <FileText size={16} />
              Model
            </span>
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            <span className="flex items-center gap-1">
              <Info size={16} />
              About
            </span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;