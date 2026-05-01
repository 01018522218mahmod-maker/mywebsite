export default function LessonTwo() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
      <h1 className="text-3xl font-bold text-blue-800 mb-6 border-b pb-4">الدرس الثاني: خصائص سكان قارة إفريقيا</h1>
      
      <section className="space-y-8">
        {/* قسم الفيديو التعليمي */}
        <div className="overflow-hidden rounded-2xl shadow-lg bg-slate-900 aspect-video mb-10">
            <iframe 
            className="w-full h-full"
            src="https://www.youtube.com/embed/VDtAHbxj9fA"
            title="فيديو خصائص سكان إفريقيا"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            ></iframe>
        </div>

        {/* التركيب العمري والنوعي + الصورة الأولى */}
        <article className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold mb-3 text-blue-600 flex items-center">
              <span className="ml-2">📊</span> التركيب العمري والنوعي
            </h2>
            <p className="leading-relaxed text-slate-700">
              تتميز قارة إفريقيا بارتفاع نسبة فئة "صغار السن" (الأطفال)، مما يضع ضغطاً كبيراً على الحكومات لتوفير الخدمات الأساسية. أما من حيث النوع، فتتقارب نسب الذكور والإناث مع وجود تباينات في بعض مناطق العمل.
            </p>
          </div>
          <div className="w-full md:w-72 h-48 rounded-xl overflow-hidden shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400" 
              alt="صغار السن في إفريقيا" 
              className="w-full h-full object-cover"
            />
          </div>
        </article>

        {/* التعليم والصحة + الصورة الثانية */}
        <article className="bg-blue-50 p-6 rounded-xl border-r-4 border-blue-500">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <h2 className="text-2xl font-semibold mb-3 text-blue-600">التحديات: التعليم والصحة</h2>
              <ul className="list-disc list-inside space-y-3 text-slate-700">
                <li><span className="font-bold">التعليم:</span> رغم الجهود، لا تزال معدلات الأمية مرتفعة في بعض الدول الريفية.</li>
                <li><span className="font-bold">الصحة:</span> تواجه القارة تحديات في مواجهة الأمراض المعدية، ولكن هناك تحسن ملحوظ في الرعاية الصحية.</li>
              </ul>
            </div>
            <div className="w-full md:w-64 h-40 rounded-lg overflow-hidden border-2 border-white shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=400" 
                alt="التعليم في إفريقيا" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </article>

        {/* عمالة الأطفال وتمكين المرأة */}
        <article className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 border border-red-100 rounded-lg bg-red-50">
            <h3 className="font-bold text-red-700 mb-2">عمالة الأطفال</h3>
            <p className="text-sm">تعتبر من القضايا الخطيرة في إفريقيا، حيث يضطر الأطفال للعمل في الزراعة والمناجم بسبب الفقر.</p>
          </div>
          <div className="p-5 border border-green-100 rounded-lg bg-green-50">
            <h3 className="font-bold text-green-700 mb-2">تمكين المرأة</h3>
            <p className="text-sm">هناك توجه قوي نحو زيادة مشاركة المرأة في التعليم وسوق العمل والقرار السياسي لنهضة المجتمع الإفريقي.</p>
          </div>
        </article>

        {/* التنوع الثقافي + الصورة الثالثة */}
        <article>
          <h2 className="text-2xl font-semibold mb-3 text-blue-600">التنوع الثقافي واللغوي</h2>
          <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-4">
             <img 
              src="\images\2143ffd766812aeac1467c4099eaff9d.jpg" 
              alt="التنوع الثقافي" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
               <p className="text-white font-medium leading-relaxed">
                تضم إفريقيا أكثر من <span className="text-yellow-400 font-bold">2000 لغة محلية</span>، مما يجعلها القارة الأكثر تنوعاً ثقافياً في العالم.
              </p>
            </div>
          </div>
        </article>
      </section>

      <div className="mt-12 flex justify-between items-center border-t pt-6">
        <a href="/unit/lessonone" className="text-blue-600 hover:underline">← الدرس السابق</a>
        <a href="/unit/quizzetwo" className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition shadow-lg shadow-orange-200">
          ابدأ اختبار الخصائص
        </a>
      </div>
    </div>
  );
}