import { CheckCircle, FileText, BarChart3 } from "lucide-react";

function ResultCard({ result }) {
  if (!result) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl shadow-soft p-8 border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <CheckCircle className="text-green-500" size={34} />
        <h2 className="text-2xl font-bold text-secondary">
          Classification Result
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <div className="bg-blue-50 rounded-xl p-5">
          <FileText className="text-primary mb-3" size={30} />
          <p className="text-sm text-slate-500">Filename</p>
          <h3 className="font-semibold text-secondary break-words">
            {result.filename}
          </h3>
        </div>

        <div className="bg-teal-50 rounded-xl p-5">
          <CheckCircle className="text-accent mb-3" size={30} />
          <p className="text-sm text-slate-500">Predicted Category</p>
          <h3 className="text-xl font-bold text-secondary">
            {result.predicted_category}
          </h3>
        </div>

        <div className="bg-purple-50 rounded-xl p-5">
          <BarChart3 className="text-purple-600 mb-3" size={30} />
          <p className="text-sm text-slate-500">Confidence Score</p>
          <h3 className="text-xl font-bold text-secondary">
            {result.confidence_score}%
          </h3>
        </div>
      </div>
    </div>
  );
}

export default ResultCard;