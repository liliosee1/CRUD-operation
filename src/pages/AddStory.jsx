import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createStory } from "../services/storyService";

function AddStory() {
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!authorName.trim() || !content.trim()) {
      alert("Please fill in both author name and content.");
      return;
    }

    setSaving(true);
    try {
      await createStory({ authorName, content });
      alert("Story created successfully.");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Failed to create story. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-lg shadow-slate-200/50">
      <h2 className="mb-4 text-2xl font-semibold text-slate-900">Add New Story</h2>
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
            placeholder="Write your story here..."
            rows={6}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />
        </label>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-5 py-3 text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {saving ? "Saving..." : "Save Story"}
        </button>
      </form>
    </div>
  );
}

export default AddStory;
