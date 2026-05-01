export default function LessonOne() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
      <h1 className="text-3xl font-bold text-blue-800 mb-6 border-b pb-4">نمو وتوزيع سكان قارة إفريقيا</h1>
      
      <section className="space-y-8">
        {/* قسم الفيديو التعليمي */}
        <div className="overflow-hidden rounded-xl shadow-md bg-slate-100 mb-8">
          <div className="aspect-video">
            <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/0Sompef3oa0"
            title="فيديو تعليمي عن سكان إفريقيا"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            ></iframe>
          </div>
          <p className="p-3 text-center text-sm text-slate-500 bg-slate-50 font-medium">فيديو توضيحي: الأنماط السكانية في القارة السمراء</p>
        </div>

        <article>
          <h2 className="text-2xl font-semibold mb-3 text-blue-600">أولاً: النمو السكاني</h2>
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-1">
              <p className="leading-relaxed mb-4 text-slate-700">تعتبر إفريقيا من أسرع قارات العالم نمواً سكانياً. ويرجع ذلك إلى:</p>
              <ul className="list-disc list-inside space-y-2 bg-slate-50 p-4 rounded-lg border-r-4 border-blue-400">
                <li><span className="font-bold">الزيادة الطبيعية:</span> ارتفاع معدلات المواليد وانخفاض الوفيات.</li>
                <li><span className="font-bold">الهجرة:</span> انتقال السكان بحثاً عن فرص عمل.</li>
              </ul>
            </div>
            {/* الصورة الأولى: نمو السكان */}
            <div className="w-full md:w-1/3">
              <img 
                src="\images\f0745277d0cd79f9adc1381a52a57107.jpg" 
                alt="نمو السكان" 
                className="rounded-lg shadow-sm border border-slate-200"
              />
            </div>
          </div>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-3 text-blue-600">أكبر الدول سكاناً</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center mb-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 font-bold text-blue-800">نيجيريا</div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 font-bold text-blue-800">إثيوبيا</div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 font-bold text-blue-800">مصر</div>
          </div>
          {/* الصورة الثانية: خريطة توضيحية */}
          <div className="w-full h-48 bg-slate-100 rounded-xl overflow-hidden relative group">
            <img 
              src="\images\82bab3c040ba90c8a78fa0f27b6d4246.jpg" 
              alt="خريطة إفريقيا" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/20 flex items-end p-3 text-white font-bold">
              توزيع الدول الكبرى في القارة
            </div>
          </div>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-3 text-blue-600">توزيع السكان</h2>
          <p className="mb-4 text-slate-700">يتوزع السكان في إفريقيا بشكل غير منتظم بناءً على العوامل الطبيعية:</p>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-3">
              <p className="p-3 border-r-4 border-green-500 bg-green-50 rounded-l-lg">مناطق مرتفعة: السهول الفيضية (نهر النيل).</p>
              <p className="p-3 border-r-4 border-yellow-500 bg-yellow-50 rounded-l-lg">مناطق متوسطة: سواحل البحر المتوسط.</p>
              <p className="p-3 border-r-4 border-red-500 bg-red-50 rounded-l-lg">مناطق منخفضة: الصحراء الكبرى والغابات الاستوائية.</p>
            </div>
            {/* الصورة الثالثة: البيئة الطبيعية */}
            <div className="w-full md:w-1/3">
              <img 
                src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=400" 
                alt="نهر النيل والبيئة" 
                className="rounded-lg shadow-sm border border-slate-200"
              />
            </div>
          </div>
        </article>
      </section>

      <div className="mt-12 flex justify-between items-center border-t pt-6">
        <a href="/unit" className="text-slate-500 hover:text-blue-600 transition flex items-center">
          <span className="ml-2">🔙</span> العودة للقائمة
        </a>
        <a href="/unit/quizzeone" className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition shadow-lg shadow-orange-100">
          انتقل للاختبار ✍️
        </a>
      </div>
    </div>
  );
}