import './globals.css';

export const metadata = {
  title: 'منصة سكان إفريقيا التعليمية',
  description: 'تعلم عن سكان قارة إفريقيا بطريقة تفاعلية',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <nav className="bg-blue-600 text-white p-4 shadow-lg">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">إفريقيا التعليمية</h1>
            <div className="flex justify-between w-[150px]">
              <a href="/" className="hover:underline">الرئيسية</a>
              <a href="/unit" className="hover:underline">الوحدة</a>
              <a href="/unit/about" className="hover:underline">من نحن</a>
            </div>
          </div>
        </nav>
        <main className="container mx-auto py-8 px-4">
          {children}
        </main>
      </body>
    </html>
  );
}