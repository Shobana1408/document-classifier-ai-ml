import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

function Result() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16 text-center">
      <CheckCircle className="mx-auto text-green-500 mb-5" size={60} />

      <h1 className="text-4xl font-bold text-secondary mb-4">
        Result Page
      </h1>

      <p className="text-slate-600 mb-8">
        Classification results will appear after uploading a document.
      </p>

      <Link
        to="/upload"
        className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Go to Upload Page
      </Link>
    </section>
  );
}

export default Result;