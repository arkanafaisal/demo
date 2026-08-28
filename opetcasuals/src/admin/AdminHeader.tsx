interface AdminHeaderProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (val: boolean) => void;
}

export function AdminHeader({ isSidebarOpen, setIsSidebarOpen }: AdminHeaderProps) {
  return (
    <div className="md:hidden flex-none h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4! z-20 shadow-md">
      <h1 className="text-xl font-bold text-white ml-2">
        OpetCasuals CMS
      </h1>
      <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-slate-300 p-2! focus:outline-none">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  );
}
