"use client";
import { useState } from "react";

export default function QuizTwo() {
  const questions = [
    {
      q: "ما هي الفئة العمرية الأكثر انتشاراً في إفريقيا؟",
      options: ["كبار السن", "صغار السن", "فئة الوسط", "المسنين"],
      answer: "صغار السن"
    },
    {
      q: "ماذا يسبب ارتفاع نسبة صغار السن؟",
      options: [
        "زيادة الإنتاج",
        "ضغط على الخدمات",
        "زيادة الصناعة",
        "قلة التعليم"
      ],
      answer: "ضغط على الخدمات"
    },
    {
      q: "كيف تتوزع نسب الذكور والإناث في إفريقيا؟",
      options: [
        "الذكور أكثر بكثير",
        "الإناث أكثر بكثير",
        "متقاربة",
        "غير معروفة"
      ],
      answer: "متقاربة"
    },
    {
      q: "ما أبرز تحديات التعليم في إفريقيا؟",
      options: [
        "ارتفاع نسبة الأمية",
        "زيادة المدارس",
        "قلة الطلاب",
        "تطور التعليم"
      ],
      answer: "ارتفاع نسبة الأمية"
    },
    {
      q: "أين تزداد مشكلة الأمية؟",
      options: [
        "في المدن",
        "في القرى والمناطق الريفية",
        "في السواحل",
        "في الجبال"
      ],
      answer: "في القرى والمناطق الريفية"
    },
    {
      q: "ما أبرز التحديات الصحية في إفريقيا؟",
      options: [
        "قلة الأطباء",
        "الأمراض المعدية",
        "زيادة المستشفيات",
        "قلة السكان"
      ],
      answer: "الأمراض المعدية"
    },
    {
      q: "ما سبب عمالة الأطفال في إفريقيا؟",
      options: [
        "حب العمل",
        "الفقر والحاجة الاقتصادية",
        "التعليم",
        "السفر"
      ],
      answer: "الفقر والحاجة الاقتصادية"
    },
    {
      q: "في أي مجالات يعمل الأطفال غالباً؟",
      options: [
        "البرمجة",
        "الزراعة والمناجم",
        "التعليم",
        "السياحة"
      ],
      answer: "الزراعة والمناجم"
    },
    {
      q: "ما الهدف من تمكين المرأة في إفريقيا؟",
      options: [
        "تقليل السكان",
        "نهضة المجتمع",
        "تقليل التعليم",
        "زيادة البطالة"
      ],
      answer: "نهضة المجتمع"
    },
    {
      q: "يشمل تمكين المرأة:",
      options: [
        "التعليم والعمل والمشاركة السياسية",
        "الزراعة فقط",
        "العمل فقط",
        "التعليم فقط"
      ],
      answer: "التعليم والعمل والمشاركة السياسية"
    }
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
      setFeedback({
        text: "ممتاز! إجابة صحيحة ✅",
        color: "text-green-600 bg-green-50"
      });
    } else {
      setFeedback({
        text: `خطأ ❌، الإجابة الصحيحة: ${questions[current].answer}`,
        color: "text-red-600 bg-red-50"
      });
    }

    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setFeedback(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      {!showResult ? (
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-blue-50">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800">
              اختبار خصائص السكان
            </h2>

            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
              {current + 1} / {questions.length}
            </span>
          </div>

          <p className="text-2xl font-medium text-slate-700 mb-6">
            {questions[current].q}
          </p>

          <div className="grid gap-4">
            {questions[current].options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleAnswer(opt)}
                disabled={feedback}
                className={`p-4 rounded-xl border text-right transition
                ${
                  feedback
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-blue-50 hover:border-blue-400"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {feedback && (
            <div
              className={`mt-6 p-4 rounded-xl text-center font-bold ${feedback.color}`}
            >
              {feedback.text}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white p-10 rounded-3xl shadow-xl text-center">
          <h2 className="text-3xl font-bold mb-4">🎉 انتهى الاختبار</h2>

          <p className="text-xl mb-4">
            نتيجتك: {score} / {questions.length}
          </p>

          <p className="mb-6">
            {score >= 8
              ? "ممتاز 🔥"
              : score >= 5
              ? "جيد 👍"
              : "حاول مرة أخرى 💪"}
          </p>

          <div className="flex flex-col gap-3">
            <a
              href="/unit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              العودة للوحدة
            </a>

            <button
              onClick={() => window.location.reload()}
              className="text-gray-500 hover:text-black"
            >
              إعادة الاختبار
            </button>
          </div>
        </div>
      )}
    </div>
  );
}