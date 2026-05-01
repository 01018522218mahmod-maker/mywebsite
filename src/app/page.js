export default function HomePage() {
  return (
<div className="flex flex-col items-center justify-center min-h-[60vh] text-center">

  <h1 className="text-4xl font-extrabold text-blue-700 mb-6">
    مرحباً بك في رحلة استكشاف قارة إفريقيا
  </h1>

  <p className="text-lg text-gray-600 mb-8 max-w-2xl">
    منصة تفاعلية تهدف إلى تبسيط مفاهيم جغرافيا السكان في قارة إفريقيا لطلابنا الأعزاء.
  </p>

  {/* 🖼️ الصورة */}
  <img
    src="/images/58ea5301202cc4c8ff8d7e12304077fd.jpg"
    alt="خريطة قارة إفريقيا"
    className="w-full max-w-4xl h-64 object-cover rounded-2xl shadow-lg mb-8"
  />

  <a
    href="/unit"
    className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition"
  >
    ابدأ التعلم الآن
  </a>

</div>
  );
}