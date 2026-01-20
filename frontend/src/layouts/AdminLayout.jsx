import { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Users, 
  LayoutDashboard, 
  LogOut, 
  Menu, 
  X,
  Gavel,
  Scale,
  Settings
} from "lucide-react";
import { Button } from "../components/ui/button";
import { AuthService } from "../services/auth.service";

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await AuthService.logout();
    navigate("/login");
  };

  const navItems = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard
    },
    {
      title: "Avocats",
      href: "/dashboard/avocats",
      icon: Gavel
    },
    {
      title: "Huissiers",
      href: "/dashboard/huissiers",
      icon: Scale
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 lg:hidden z-40 backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}


      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-white transition-transform duration-300 ease-in-out shadow-2xl
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:relative lg:translate-x-0
        `}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                 <Scale className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold tracking-wider">ISTICHARA</h1>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-1 hover:bg-slate-800 rounded-md transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="p-4 flex-1 overflow-y-auto">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
              Menu
            </div>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const isActive = item.href === "/dashboard" 
                    ? location.pathname === item.href
                    : location.pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`
                      flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200
                      ${isActive 
                        ? "bg-blue-600/10 text-blue-400 shadow-sm border border-blue-600/20" 
                        : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                      }
                    `}
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <item.icon className={`h-5 w-5 ${isActive ? "text-blue-400" : "text-slate-500"}`} />
                    {item.title}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="p-4 border-t border-slate-800">
            <Button 
              variant="destructive" 
              className="w-full justify-start gap-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 hover:border-red-500/30"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>


      <main className="flex-1 min-w-0 overflow-y-auto h-screen">
        <header className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm backdrop-blur-md bg-white/80">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex items-center gap-4 ml-auto">
             <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900">Admin User</p>
                <p className="text-xs text-gray-500">Administrator</p>
             </div>
             <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white">
               A
             </div>
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
