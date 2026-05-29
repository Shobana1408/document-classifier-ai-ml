import { useEffect, useState } from "react";
import HistoryCard from "../components/HistoryCard";
import { getHistory } from "../services/api";

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await getHistory();
      setHistory(response.data);
    } catch (err) {
      setError("Unable to fetch history. Please check backend server.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-secondary mb-3">
          Classification History
        </h1>
        <p className="text-slate-500">
          View previously uploaded documents and their predicted categories.
        </p>
      </div>

      {loading && <p className="text-slate-500">Loading history...</p>}

      {error && (
        <div className="bg-red-100 text-red-700 px-5 py-3 rounded-lg">
          {error}
        </div>
      )}

      {!loading && history.length === 0 && !error && (
        <div className="bg-white p-8 rounded-2xl shadow-soft text-center">
          <p className="text-slate-500">No classification history found.</p>
        </div>
      )}

      <div className="grid gap-5">
        {history.map((item) => (
          <HistoryCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default History;