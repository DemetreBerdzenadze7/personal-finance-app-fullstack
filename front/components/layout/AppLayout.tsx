import BottomNav from "./BottomNav";
import Sidebar from "./Sidebar";

interface AppLayoutProps {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export default function AppLayout({
  title,
  action,
  children,
}: AppLayoutProps) {
  return (
    <div className="wide:flex">
      <Sidebar />

      <main className="min-w-0 flex-1 px-s200 pt-s300 pb-19 tablet:px-s500 tablet:pt-s400 tablet:pb-26.5 wide:pb-s400">
        <div className="mx-auto flex max-w-content flex-col gap-s400">
          <div className="flex items-center justify-between gap-s200">
            <h1
              className={`text-preset-1 tablet:py-s100 ${title === "Overview" ? "" : "py-s100"}`}
            >
              {title}
            </h1>
            {action}
          </div>
          {children}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
