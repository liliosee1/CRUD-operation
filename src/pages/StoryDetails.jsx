import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getStoryById } from "../services/storyService";

function StoryDetails() {
  const { id } = useParams();
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const data = await getStoryById(id);
        setStory(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStory();
  }, [id]);

  if (loading) {
    return <h2 className="text-center text-xl font-semibold text-slate-700">Loading story...</h2>;
  }

  if (!story) {
    return <h2 className="text-center text-xl font-semibold text-slate-700">Story not found.</h2>;
  }

  return (
    <div className="space-y-6 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-lg shadow-slate-200/50">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{story.authorName || "Author"}</h2>
          <p className="mt-1 text-sm text-slate-500">Story details loaded from the API.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/"
            className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-100"
          >
            Back to list
          </Link>
          <Link
            to={`/stories/${id}/edit`}
            className="rounded-full border border-sky-600 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-100"
          >
            Edit story
          </Link>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
        <p className="whitespace-pre-line text-slate-700">{story.content || "No content available."}</p>
      </div>
    </div>
  );
}

export default StoryDetails;
