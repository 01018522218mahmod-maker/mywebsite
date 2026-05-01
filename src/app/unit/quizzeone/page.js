"use client";
import { useState } from "react";

export default function QuizOne() {
  const questions = [
    {
      q: "تُعد إفريقيا من أسرع قارات العالم في:",
      options: ["النمو الصناعي", "النمو السكاني", "السياحة", "التعليم"],
      answer: "النمو السكاني"
    },
    {
      q: "يرجع النمو السكاني في إفريقيا إلى:",
      options: ["قلة الموارد", "الزيادة الطبيعية", "انخفاض المواليد", "قلة الهجرة"],
      answer: "الزيادة الطبيعية"
    },
    {
      q: "ما المقصود بالزيادة الطبيعية؟",
      options: [
        "الهجرة فقط",
        "الفرق بين المواليد والوفيات",
        "عدد السكان",
        "عدد المهاجرين"
      ],
      answer: "الفرق بين المواليد والوفيات"
    },
    {
      q: "من أسباب النمو السكاني في إفريقيا:",
      options: ["السياحة", "الهجرة", "الصناعة", "التكنولوجيا"],
      answer: "الهجرة"
    },
    {
      q: "ما أكبر دولة إفريقية من حيث عدد السكان؟",
      options: ["مصر", "نيجيريا", "إثيوبيا", "الجزائر"],
      answer: "نيجيريا"
    },
    {
      q: "تأتي إثيوبيا في الترتيب:",
      options: ["الأول", "الثاني", "الثالث", "الرابع"],
      answer: "الثاني"
    },
    {
      q: "تأتي مصر في الترتيب:",
      options: ["الأول", "الثاني", "الثالث", "الرابع"],
      answer: "الثالث"
    },
    {
      q: "يتركز السكان بكثافة في:",
      options: [
        "الصحراء الكبرى",
        "نهر النيل",
        "الغابات",
        "الجبال"
      ],
      answer: "نهر النيل"
    },
    {
      q: "تُعد السواحل من المناطق:",
      options: ["منخفضة السكان", "متوسطة السكان", "مرتفعة السكان", "خالية"],
      answer: "متوسطة السكان"
    },
    {
      q: "تُعد الصحراء الكبرى من المناطق:",
      options: ["مرتفعة السكان", "متوسطة السكان", "منخفضة السكان", "مزدحمة"],
      answer: "منخفضة السكان"
    }
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
      setFeedback({ text: "إجابة صحيحة ✅", color: "text-green-600" });
    } else {
      setFeedback({
        text: `خطأ ❌، الإجابة الصحيحة: ${questions[current].answer}`,
        color: "text-red-600"
      });
    }

    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setFeedback(null);
      } else {
        setShowResult(true);
      }
    }, 1200);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
      {!showResult ? (
        <div>
          <span className="text-blue-500 font-bold">
            السؤال {current + 1} من {questions.length}
          </span>

          <h2 className="text-2xl font-bold my-4">
            {questions[current].q}
          </h2>

          <div className="space-y-3">
            {questions[current].options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleAnswer(opt)}
                disabled={feedback}
                className="w-full text-right p-4 border rounded-xl hover:bg-blue-50 transition active:scale-[0.98] disabled:opacity-50"
              >
                {opt}
              </button>
            ))}
          </div>

          {feedback && (
            <p className={`mt-4 font-bold text-center ${feedback.color}`}>
              {feedback.text}
            </p>
          )}
        </div>
      ) : (
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">انتهى الاختبار 🎉</h2>

          <p className="text-xl mb-4">
            نتيجتك: {score} / {questions.length}
          </p>

          {/* تقييم */}
          <p className="mb-6">
            {score >= 8
              ? "ممتاز 🔥"
              : score >= 5
              ? "جيد 👍"
              : "حاول مرة أخرى 💪"}
          </p>

          <a
            href="/unit"
            className="inline-block bg-blue-600 text-white px-8 py-2 rounded-lg"
          >
            العودة للوحدة
          </a>
        </div>
      )}
    </div>
  );
}