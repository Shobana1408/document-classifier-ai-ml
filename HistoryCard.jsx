import { FileText, Calendar, Percent } from "lucide-react";

function HistoryCard({ item }) {
  const formattedDate = item.uploaded_at
    ? new Date(item.uploaded_at).toLocaleString()
    : "Not available";

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-soft transition">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FileText className="text-primary" size={22} />
            <h3 className="font-bold text-secondary break-words">
              {item.filename}
            </h3>
          </div>

          <p className="text-sm text-slate-500">
            File Type: {item.file_type || "Unknown"}
          </p>
        </div>

        <span className="bg-blue-100 text-primary px-3 py-1 rounded-full text-sm font-semibold">
          {item.predicted_category}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
        <span className="flex items-center gap-1">
          <Percent size={16} />
          {item.confidence_score}%
        </span>

        <span className="flex items-center gap-1">
          <Calendar size={16} />
          {formattedDate}
        </span>
      </div>
    </div>
  );
}

export default HistoryCard;