import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteStory, getStories } from "../services/storyService";

function StoryList() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    loadStories();
  }, []);

  const loadStories = async () => {
    setLoading(true);
    try {
      const data = await getStories();
      setStories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setStories([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this story?");
    if (!confirmDelete) return;

    setDeletingId(id);
    try {
      await deleteStory(id);
      await loadStories();
    } catch (error) {
      console.error(error);
      alert("Failed to delete story.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <h2 className="text-center text-xl font-semibold text-slate-700">Loading stories...</h2>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-lg shadow-slate-200/50 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Stories</h2>
          <p className="mt-1 text-sm text-slate-500">View all stories stored in the backend.</p>
        </div>
        <Link
          to="/stories/new"
          className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
        >
          Add Story
        </Link>
      </div>

      {stories.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/90 p-10 text-center text-slate-600 shadow-sm">
          No stories found. Create the first one.
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {stories.map((story, index) => {
            const storyId = story.id ?? story._id ?? story.story_id ?? story.storyId ?? index;
            return (
              <div key={storyId} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-900">{story.author || story.authorName || "Untitled author"}</h3>
                <p className="mt-3 whitespace-pre-line text-slate-700">{story.content || "No content available."}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link
                    to={`/stories/${storyId}`}
                    className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                  >
                    View
                  </Link>
                  <Link
                    to={`/stories/${storyId}/edit`}
                    className="rounded-full border border-sky-600 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-100"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(storyId)}
                    disabled={deletingId === storyId}
                    className="rounded-full border border-red-300 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {deletingId === storyId ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default StoryList;
