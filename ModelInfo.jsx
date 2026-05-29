import { Brain, Database, FileText, BarChart3 } from "lucide-react";

function ModelInfo() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-secondary mb-3">
          Machine Learning Model Information
        </h1>
        <p className="text-slate-500">
          Details about the NLP and ML workflow used in this project.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <InfoCard
          icon={<FileText />}
          title="Text Preprocessing"
          description="The document text is cleaned by converting to lowercase, removing special characters, and removing extra spaces."
        />

        <InfoCard
          icon={<Database />}
          title="TF-IDF Vectorizer"
          description="TF-IDF converts text data into numerical features that can be understood by the machine learning model."
        />

        <InfoCard
          icon={<Brain />}
          title="Classification Model"
          description="The project uses Logistic Regression for document category prediction."
        />

        <InfoCard
          icon={<BarChart3 />}
          title="Evaluation"
          description="The model is evaluated using accuracy score, classification report, and confusion matrix."
        />
      </div>

      <div className="bg-white rounded-2xl shadow-soft p-8 mt-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-secondary mb-4">
          ML Workflow
        </h2>

        <ol className="list-decimal list-inside space-y-3 text-slate-600">
          <li>Load dataset from documents.csv</li>
          <li>Preprocess and clean document text</li>
          <li>Convert text into TF-IDF vectors</li>
          <li>Train classification model</li>
          <li>Save trained model and vectorizer</li>
          <li>Use saved model for document prediction</li>
        </ol>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-soft p-6 border border-slate-200">
      <div className="text-primary mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-secondary mb-2">{title}</h3>
      <p className="text-slate-500">{description}</p>
    </div>
  );
}

export default ModelInfo;