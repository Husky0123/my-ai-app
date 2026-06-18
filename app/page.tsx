'use client';
import { useState } from 'react';

export default function Home() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse('');
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();
      setResponse(data.text || data.error || '未收到預期回應');
    } catch (err) {
      setResponse('連線失敗，請檢查後端服務');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8 max-w-2xl mx-auto flex flex-col justify-center">
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-gray-800 text-center">🤖 我的 AI 期末報告 App</h1>
        <form onSubmit={handleSubmit} className="mb-4">
          <textarea
            className="w-full p-3 border border-gray-300 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="輸入你想問 AI 的問題..."
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-3 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:bg-gray-400 transition"
          >
            {loading ? '思考中...' : '送出問題'}
          </button>
        </form>
        {response && (
          <div className="p-4 bg-gray-100 rounded-lg text-black whitespace-pre-wrap border border-gray-200">
            <strong className="text-gray-700">AI 回應：</strong>
            <p className="mt-2 text-gray-600 leading-relaxed">{response}</p>
          </div>
        )}
      </div>
    </main>
  );
}