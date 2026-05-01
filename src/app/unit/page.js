export default function UnitPage() {
  const lessons = [
    { title: "الدرس الأول: نمو وتوزيع السكان", path: "/unit/lessonone", type: "درس" },
    { title: "اختبار الدرس الأول", path: "/unit/quizzeone", type: "اختبار" },
    { title: "الدرس الثاني: خصائص السكان", path: "/unit/lessontwo", type: "درس" },
    { title: "اختبار الدرس الثاني", path: "/unit/quizzetwo", type: "اختبار" },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-center mb-10 text-slate-800">الوحدة: سكان قارة إفريقيا</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lessons.map((item, index) => (
          <a key={index} href={item.path} className="block p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition border-r-4 border-r-blue-500">
            <span className={`inline-block px-3 py-1 rounded-full text-sm mb-3 ${item.type === 'اختبار' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
              {item.type}
            </span>
            <h3 className="text-xl font-bold">{item.title}</h3>
          </a>
        ))}
      </div>
    </div>
  );
}