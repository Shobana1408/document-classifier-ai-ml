import { Link } from "react-router-dom";
import { Upload, Brain, FileText, History } from "lucide-react";

function Home() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block bg-blue-100 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-5">
            AI / ML Document Classification System
          </span>

          <h1 className="text-5xl font-bold text-secondary leading-tight mb-6">
            Classify Documents Instantly Using Machine Learning
          </h1>

          <p className="text-slate-600 text-lg mb-8">
            Upload PDF, DOCX, or TXT files and let the system predict the
            document category using NLP and Machine Learning.
          </p>

          <div className="flex gap-4">
            <Link
              to="/upload"
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Upload Document
            </Link>

            <Link
              to="/model-info"
              className="border border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              View Model Info
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-soft p-10 text-center">
          <img
            src="/logo.png"
            alt="AI Document Classifier"
            className="w-64 mx-auto mb-6"
          />
          <h2 className="text-2xl font-bold text-secondary">
            AI Document Classifier
          </h2>
          <p className="text-slate-500 mt-2">
            Smart document prediction with confidence score.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mt-16">
        <FeatureCard
          icon={<Upload />}
          title="Upload"
          description="Upload PDF, DOCX, or TXT files."
        />
        <FeatureCard
          icon={<FileText />}
          title="Extract Text"
          description="Extract useful content from documents."
        />
        <FeatureCard
          icon={<Brain />}
          title="Classify"
          description="Predict document category using ML."
        />
        <FeatureCard
          icon={<History />}
          title="History"
          description="View previous classification records."
        />
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-soft border border-slate-200">
      <div className="text-primary mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-secondary mb-2">{title}</h3>
      <p className="text-slate-500">{description}</p>
    </div>
  );
}

export default Home;