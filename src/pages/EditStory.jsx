import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getStoryById, updateStory } from "../services/storyService";

function EditStory() {
  const { id } = useParams();
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loadStory = async () => {
      try {
        const story = await getStoryById(id);
        setAuthorName(story.authorName || "");
        setContent(story.content || "");
      } catch (error) {
        console.error(error);
        alert("Unable to load story.");
      } finally {
        setLoading(false);
      }
    };

    loadStory();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!authorName.trim() || !content.trim()) {
      alert("Please enter an author name and story content.");
      return;
    }

    setSaving(true);
    try {
      await updateStory(id, { authorName, content });
      alert("Story updated successfully.");
      navigate(`/stories/${id}`);
    } catch (error) {
      console.error(error);
      alert("Failed to update story. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <h2 className="text-center text-xl font-semibold text-slate-700">Loading story details...</h2>;
  }

  return (
    <div className="max-w-3xl mx-auto rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-lg shadow-slate-200/50">
      <h2 className="mb-4 text-2xl font-semibold text-slate-900">Edit Story</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Author Name</span>
          <input
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Author Name"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Story Content</span>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Edit story content..."
            rows={6}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />
        </label>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-5 py-3 text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {saving ? "Saving..." : "Update Story"}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-5 py-3 text-slate-700 transition hover:bg-slate-100"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditStory;
