"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditPostForm({ post, postId }) {
  const [caption, setCaption] = useState(post.caption || "");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch(`/api/posts/${postId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caption }),
    });

    if (res.ok) {
      router.push("/dashboard");
      router.refresh();
    } else {
      alert("Error while Editing post");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md">
        <img
          src={post.imageUrl}
          alt={post.caption || "post image"}
          className="w-full h-auto block"
        />

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
              Caption
            </label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows="4"
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
              placeholder="Enter new caption"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-md hover:bg-black/60 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Save changes"}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="bg-navy-300/20 text-white px-4 py-2 rounded-md hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}