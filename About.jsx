function About() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <div className="bg-white rounded-3xl shadow-soft p-10 border border-slate-200">
        <h1 className="text-4xl font-bold text-secondary mb-5">
          About This Project
        </h1>

        <p className="text-slate-600 leading-8 mb-5">
          AI Document Classifier is an AI/ML-based web application that
          classifies uploaded documents into predefined categories. The project
          combines frontend development, backend API development, text
          extraction, Natural Language Processing, and Machine Learning.
        </p>

        <p className="text-slate-600 leading-8 mb-5">
          Users can upload documents such as PDF, DOCX, or TXT files. The
          backend extracts text from the file and sends it to the trained ML
          model. The model then predicts the document category and returns the
          confidence score.
        </p>

        <h2 className="text-2xl font-bold text-secondary mt-8 mb-4">
          Project Modules
        </h2>

        <ul className="list-disc list-inside space-y-3 text-slate-600">
          <li>React frontend for upload and result display</li>
          <li>FastAPI backend for API handling</li>
          <li>Text extraction from PDF, DOCX, and TXT</li>
          <li>TF-IDF based feature extraction</li>
          <li>Machine learning classification model</li>
          <li>SQLite database for prediction history</li>
        </ul>

        <h2 className="text-2xl font-bold text-secondary mt-8 mb-4">
          Developed By
        </h2>

        <p className="text-primary font-semibold text-lg">
          Shobanasri G
        </p>
      </div>
    </section>
  );
}

export default About;