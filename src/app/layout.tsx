import Sidebar from "./features/home/components/Sidebar";
import Topbar from "./features/home/components/Topbar";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <main className="min-h-screen bg-[#F6F8FC]">
          <div className="flex flex-col lg:flex-row">
            <Sidebar />

            <section className="flex-1 flex flex-col w-full pt-16 lg:pt-0">
              <Topbar />

              <div className="p-4 sm:p-6 lg:p-10">
                {children}
              </div>
            </section>
          </div>
        </main>
      </body>
    </html>
  );
}