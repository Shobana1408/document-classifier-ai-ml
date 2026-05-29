import { useState } from "react";
import UploadBox from "../components/UploadBox";
import ResultCard from "../components/ResultCard";
import { predictDocument } from "../services/api";

function Upload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    setResult(null);
    setError("");
  };

  const handleSubmit = async () => {
    if (!selectedFile) {
      setError("Please select a file first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await predictDocument(selectedFile);
      setResult(response.data);
    } catch (err) {
      setError("Something went wrong. Please check if backend is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-secondary mb-3">
          Upload Document
        </h1>
        <p className="text-slate-500">
          Upload a document and get its predicted category.
        </p>
      </div>

      <UploadBox
        selectedFile={selectedFile}
        onFileChange={handleFileChange}
        onSubmit={handleSubmit}
        loading={loading}
      />

      {error && (
        <div className="mt-6 bg-red-100 text-red-700 px-5 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="mt-8">
        <ResultCard result={result} />
      </div>
    </section>
  );
}

export default Upload;