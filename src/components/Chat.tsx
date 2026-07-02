"use client";

import { useState } from "react";
import { searchKnowledge } from "../lib/search";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("ستظهر الإجابة هنا.");
  const [loading, setLoading] = useState(false);

  async function searchBook() {
    if (!question.trim()) return;

    setLoading(true);

    const result = await searchKnowledge(question);

    if (result) {
      setAnswer(
`📘 ${result.book}

📚 الوحدة: ${result.unit}

🎯 Learning Aim: ${result.learningAim}

━━━━━━━━━━━━━━━━━━━━

${result.content}`
      );
    } else {
      setAnswer(
`❌ لم يتم العثور على إجابة داخل الكتب.

سيتم تحسين قاعدة المعرفة قريبًا.`
      );
    }

    setLoading(false);
  }

  return (
    <div className="space-y-6">

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="اكتب سؤالك عن BTEC IT..."
        className="w-full h-40 rounded-2xl bg-slate-900 border border-cyan-500 p-5 text-lg text-white outline-none"
      />

      <button
        onClick={searchBook}
        className="w-full rounded-2xl bg-cyan-500 hover:bg-cyan-600 transition p-4 text-xl font-bold"
      >
        بحث
      </button>

      <div className="rounded-2xl bg-slate-900 border border-cyan-500 p-6 min-h-[260px]">

        {loading ? (
          <div className="text-cyan-300 animate-pulse text-lg">
            🔍 جاري البحث داخل الكتب...
          </div>
        ) : (
          <div className="whitespace-pre-wrap leading-8 text-white">
            {answer}
          </div>
        )}

      </div>

    </div>
  );
}