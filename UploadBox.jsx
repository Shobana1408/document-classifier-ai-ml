import { UploadCloud, FileText } from "lucide-react";

function UploadBox({ selectedFile, onFileChange, onSubmit, loading }) {
  return (
    <div className="bg-white rounded-2xl shadow-soft p-8 border border-slate-200">
      <div className="border-2 border-dashed border-primary/40 rounded-2xl p-10 text-center bg-blue-50">
        <UploadCloud className="mx-auto text-primary mb-4" size={52} />

        <h2 className="text-2xl font-bold text-secondary mb-2">
          Upload Your Document
        </h2>

        <p className="text-slate-500 mb-6">
          Supported formats: PDF, DOCX, and TXT
        </p>

        <label className="inline-block cursor-pointer bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
          Choose File
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            onChange={onFileChange}
            className="hidden"
          />
        </label>

        {selectedFile && (
          <div className="mt-6 flex items-center justify-center gap-2 text-slate-700">
            <FileText size={20} className="text-accent" />
            <span className="font-medium">{selectedFile.name}</span>
          </div>
        )}

        <button
          onClick={onSubmit}
          disabled={!selectedFile || loading}
          className="mt-8 bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-600 transition disabled:bg-slate-300 disabled:cursor-not-allowed"
        >
          {loading ? "Classifying..." : "Classify Document"}
        </button>
      </div>
    </div>
  );
}

export default UploadBox;