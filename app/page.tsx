'use client';
import { useState } from "react";

export default function Home() {
  const [field1, setField1] = useState("");
  const [field2, setField2] = useState("");
  const [field3, setField3] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const accentColor = "hsl(125, 55%, 45%)";

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field1, field2, field3 }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) { setOutput("Error: " + e.message); }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Utopia/Dystopia Scenario Planner</h1>
          <p className="text-gray-400 mb-8">Explore how technology trends could lead to utopias, dystopias, or ambiguous futures.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div><label className="block text-sm text-gray-400 mb-1">Technology Trend</label>
              <input value={field1} onChange={e => setField1(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400"
                placeholder="e.g., AGI, Brain-computer interfaces, Automated law enforcement, Gene drives" /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Governance Regime</label>
              <input value={field2} onChange={e => setField2(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400"
                placeholder="e.g., Techno-utopian anarcho-capitalism, Eco-authoritarianism, Global technocracy" /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Social Values</label>
              <input value={field3} onChange={e => setField3(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400"
                placeholder="e.g., Individual freedom, Collective solidarity, Meritocratic efficiency" /></div>
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50"
              style={{ backgroundColor: accentColor }}>
              {loading ? "Generating..." : "Generate"}
            </button>
          </form>
          {output && <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg">
            <pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre></div>}
        </div>
      </div>
    </div>
  );
}