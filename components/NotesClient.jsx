"use client";
import React, { useState } from "react";

const NotesClient = () => {
  const [notes, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setloading] = useState(false);

  const createNote = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;
    setloading(true);
    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const result = await response.json();
      console.log(result);
      setloading(false);
    } catch (error) {}
  };

  return (
    <div className="space-y-6">
      <form onSubmit={createNote} className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl text-gray-800 font-semibold mb-4">
          Create New Notes
        </h2>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Notes Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            required
          />

          <textarea
            placeholder="Notes Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
          />
          <button>
            type="Submit" disabled= {loading}
            className="bg-blue-500 text-white px-6 py-2 rounded-md
            hover:bg-blue-600 disabled:opacity-50"
            {loading ? "Creating..." : "Create Note"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NotesClient;
