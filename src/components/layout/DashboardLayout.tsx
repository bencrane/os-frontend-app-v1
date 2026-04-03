import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-16">
        <Header />
        <main className="flex-1 mt-14 p-6 lg:p-8 max-w-[1600px] w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
