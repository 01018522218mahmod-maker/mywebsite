export default function page() {
  const teacherInfo = {
    name: "محمد ايمن أبراهيم الفخراني",
    specialization: "معلم حاسب آلي",
    department: "تكنولوجيا التعليم",
    subject: "الدراسات الاجتماعية",
    bio: "متخصص في دمج التقنيات الحديثة في العملية التعليمية، أعمل على تحويل المناهج التقليدية إلى تجارب تفاعلية رقمية تهدف إلى تبسيط المعلومة للطالب ورفع كفاءة التحصيل الدراسي."
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black text-slate-800 mb-4">بطاقة تعريفية</h1>
        <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* Profile Image & Quick Info */}
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 text-center">
          <div className="w-32 h-32 bg-blue-100 rounded-full mx-auto mb-6 flex items-center justify-center text-5xl border-4 border-white shadow-inner">
            👨‍🏫
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-1">{teacherInfo.name}</h2>
          <p className="text-blue-600 font-medium mb-6">{teacherInfo.specialization}</p>
          
          <div className="space-y-3 text-right">
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl text-sm">
              <span className="text-slate-500">القسم</span>
              <span className="font-bold text-slate-700">{teacherInfo.department}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl text-sm">
              <span className="text-slate-500">المادة</span>
              <span className="font-bold text-slate-700">{teacherInfo.subject}</span>
            </div>
          </div>
        </div>

        {/* Detailed Info */}
        <div className="md:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-50">
            <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
              <span className="ml-3 text-blue-600">🎯</span> الرؤية التعليمية
            </h3>
            <p className="text-slate-600 leading-loose text-lg">
              {teacherInfo.bio}
            </p>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl text-white">
              <div className="text-3xl mb-3">💻</div>
              <h4 className="font-bold mb-1">تكنولوجيا التعليم</h4>
              <p className="text-blue-100 text-sm">توظيف الأدوات الرقمية في شرح الجغرافيا والتاريخ.</p>
            </div>
            
            <div className="p-6 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl text-white">
              <div className="text-3xl mb-3">🌍</div>
              <h4 className="font-bold mb-1">الدراسات الاجتماعية</h4>
              <p className="text-slate-200 text-sm">تقديم محتوى تعليمي تفاعلي لقارة إفريقيا والعالم.</p>
            </div>
          </section>

          {/* Contact / Footer within About */}
          <div className="bg-blue-50 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center">
            <p className="font-bold text-blue-800 mb-4 sm:mb-0">هل لديك استفسار حول المنهج؟</p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition shadow-md font-medium">
              تواصل معي
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}