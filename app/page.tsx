
"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!input.trim()) return;
    setLoading(true);
    setResult("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();

      if (data.error) {
        setResult("Error: " + data.error);
      } else {
        setResult(data.result);
      }
    } catch {
      setResult("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center p-8">
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Small Claims Case Builder
        </h1>
        <p className="text-gray-600 mb-6">
          Describe your situation and get help understanding your claim,
          what evidence to gather, and a draft demand letter.
        </p>

        <textarea
          className="w-full h-40 p-4 border border-gray-300 rounded-lg text-gray-900 bg-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Example: My landlord kept my $1,500 security deposit and won't explain why. I left the apartment in good condition and have photos from move-out day..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          disabled={loading || !input.trim()}
          className="mt-4 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? "Analyzing..." : "Analyze My Case"}
        </button>

        {result && (
          <div className="mt-6 p-6 bg-white border border-gray-200 rounded-lg whitespace-pre-wrap text-gray-800">
            {result}
          </div>
        )}
      </div>
    </main>
  );
}
