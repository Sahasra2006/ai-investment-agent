"use client";

import { useState } from "react";
import type { GraphState } from "@/types/state";

export default function Home() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GraphState | null>(null);

  async function analyzeCompany() {
    if (!company.trim()) return;

    setLoading(true);
    setResult(null);

    try {
        const response = await fetch("/api/research", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            company,
          }),
        });

        const data = await response.json();
      console.log("API RESPONSE:", data);
        if (!response.ok) {
          alert(data.error || "Something went wrong");
          return;
        }

        setResult(data);
      } catch (error) {
        console.error(error);
        alert("Something went wrong");
      } finally {
        setLoading(false);
      }
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-100 via-blue-50 to-sky-100 flex flex-col items-center p-10">

      <div className="text-center mb-10">
        <h1 className="text-5xl md:text-4xl font-extrabold text-slate-800">
          AI Investment Research Agent
        </h1>
      </div>

      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
        <input
          type="text"
          placeholder="Enter Company Name (Apple, Tesla, Microsoft...)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4 text-black"
        />
        <button
            onClick={analyzeCompany}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 rounded-full bg-sky-300 hover:bg-sky-400 active:scale-95 transition-all duration-300 py-4 text-sky-950 text-lg font-bold shadow-lg"
          >
            {loading ? (
              <>
                <div className="h-5 w-5 border-2 border-sky-950 border-t-transparent rounded-full animate-spin"></div>
                Analyzing Company...
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
                </svg>
                Analyze Company
              </>
            )}
          </button>
      </div>

      {result && (
  <div className="w-full max-w-5xl mt-10 bg-white rounded-3xl shadow-2xl p-10">

    <h2 className="text-3xl font-bold text-gray-500 mb-8">
      📊 Investment Report
    </h2>

    <div className="grid md:grid-cols-2 gap-6">

      <div className="bg-sky-50 rounded-2xl p-6 shadow">
        <h3 className="text-gray-500 font-semibold mb-2">
          Company
        </h3>

        <p className="text-3xl font-bold text-black">
          {result.company
            ? result.company.charAt(0).toUpperCase() + result.company.slice(1) : "Unknown Company"}
        </p>
      </div>

      <div className="bg-indigo-50 rounded-2xl p-6 shadow">
        <h3 className="text-gray-500 font-semibold mb-2">
          Ticker
        </h3>

        <p className="text-3xl font-bold text-black">
          {result.ticker}
        </p>
      </div>

      <div className="bg-emerald-50 rounded-2xl p-6 shadow">
        <h3 className="text-green-700 font-semibold mb-2">
          Recommendation
        </h3>

        <p className="text-4xl font-extrabold text-green-700">
          {result.decision}
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-md">
        <h3 className="text-gray-500 font-semibold mb-2">
          Confidence
        </h3>

        <p className="text-4xl font-extrabold text-slate-900">
          {result.confidence}%
        </p>

        <div className="w-full bg-blue-200 rounded-full h-3 mt-5">
          <div
            className="bg-blue-500 h-3 rounded-full"
            style={{
              width: `${result.confidence ?? 0}%`,
            }}
          />
        </div>
      </div>

    </div>

    <div className="mt-10">

      <h3 className="text-3xl font-bold text-gray-900 mb-5">
        🤖 AI Investment Analysis
      </h3>

      <div className="bg-gray-50 rounded-2xl p-8 shadow">

        <h4 className="text-2xl font-bold text-black mb-3">
          Investment Summary
        </h4>

        <p className="text-gray-700 leading-8 whitespace-pre-wrap">
          {result.reasoning}
        </p>

        <div className="mt-8">

          <h4 className="text-2xl font-bold text-green-700 mb-4">
            ✅ Strengths
          </h4>

          <ul className="space-y-3">
            {result.strengths?.map((item, index) => (
              <li
                key={index}
                className="bg-green-50 border border-green-200 rounded-xl p-4 text-gray-800"
              >
                {item}
              </li>
            ))}
          </ul>

        </div>

        <div className="mt-8">

          <h4 className="text-2xl font-bold text-red-700 mb-4">
            ⚠ Risks
          </h4>

          <ul className="space-y-3">
            {result.risks?.map((item, index) => (
              <li
                key={index}
                className="bg-red-50 border border-red-200 rounded-xl p-4 text-gray-800"
              >
                {item}
              </li>
            ))}
          </ul>

        </div>

      </div>

    </div>

  </div>
  )}
    <footer className="mt-16 mb-6 text-center text-gray-500 text-sm">
      <p>
        Powered by <span className="font-semibold">Google Gemini</span> •
        <span className="font-semibold"> LangGraph</span> •
        <span className="font-semibold"> Next.js 15</span> •
        <span className="font-semibold"> TypeScript</span>
      </p>

      <p className="mt-2">
        © 2026 AI Investment Research Agent
      </p>
    </footer>

  </main>
  );
}