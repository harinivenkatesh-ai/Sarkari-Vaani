import { X, Menu, Sun, Moon, Settings, BadgeCheck } from "lucide-react";
import type { NavItem } from "../../constants/navigation";
import type { Screen } from "../../types/index";

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
  darkMode: boolean;
  onDarkModeToggle: () => void;
  NAV_ITEMS: NavItem[];
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export default function Sidebar({open, onToggle, darkMode, onDarkModeToggle, NAV_ITEMS, currentScreen, onNavigate}: SidebarProps) {
  return (
    <aside className={`hidden md:flex flex-col flex-shrink-0 h-full transition-all duration-300 ${open?"w-60":"w-16"}`}
      style={{background:`linear-gradient(160deg,${darkMode?"#052e16":"#1b5e20"} 0%,${darkMode?"#14532d":"#2E7D32"} 50%,${darkMode?"#166534":"#388e3c"} 100%)`,boxShadow:"4px 0 24px rgba(0,0,0,0.15)"}}>

      {/* Logo */}
      <div className="flex items-center gap-3 px-3 py-4 border-b border-white/10 flex-shrink-0">
        <button onClick={onToggle}
          className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors">
          {open ? <X size={16}/> : <Menu size={16}/>}
        </button>
        {open && (
          <div className="overflow-hidden">
            <div className="text-white font-bold text-sm whitespace-nowrap" style={{fontFamily:"'Poppins',sans-serif"}}>Saarthi AI</div>
            <div className="text-green-200 text-[10px] whitespace-nowrap">Your Government Assistant</div>
          </div>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto hide-scroll py-3 px-2 space-y-0.5">
        {NAV_ITEMS.slice(0,7).map(({icon:Icon, label, badge, screen}) => (
          <button key={label}
            onClick={() => { if (screen) onNavigate(screen); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all nav-pill
              ${screen && screen===currentScreen?"bg-white text-[#2E7D32] shadow-md active-nav":"text-green-100 hover:bg-white/10 hover:text-white"}`}>
            <div className="relative flex-shrink-0">
              <Icon size={18}/>
              {badge && <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold">{badge}</span>}
            </div>
            {open && <span className="whitespace-nowrap text-sm">{label}</span>}
          </button>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="flex-shrink-0 border-t border-white/10">
        {/* Dark mode toggle */}
        <div className={`px-2 pt-3 ${open?"":"flex justify-center"}`}>
          {open ? (
            <button onClick={onDarkModeToggle}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
              <div className="flex items-center gap-2.5">
                {darkMode ? <Sun size={15} className="text-yellow-300"/> : <Moon size={15} className="text-blue-200"/>}
                <span className="text-green-100 text-sm">{darkMode?"Light Mode":"Dark Mode"}</span>
              </div>
              <div className={`w-9 h-5 rounded-full transition-colors relative ${darkMode?"bg-yellow-400":"bg-white/20"}`}>
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${darkMode?"translate-x-4":"translate-x-0.5"}`}/>
              </div>
            </button>
          ) : (
            <button onClick={onDarkModeToggle} className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors">
              {darkMode ? <Sun size={16}/> : <Moon size={16}/>}
            </button>
          )}
        </div>

        {/* Settings / Help / Logout */}
        <div className="px-2 py-2 space-y-0.5">
          {NAV_ITEMS.slice(7).map(({icon:Icon, label}) => (
            <button key={label} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-green-100 hover:bg-white/10 transition-all">
              <Icon size={16} className="flex-shrink-0"/>
              {open && <span className="whitespace-nowrap text-sm">{label}</span>}
            </button>
          ))}
        </div>

        {/* Profile card */}
        {open ? (
          <div className="px-3 pb-4">
            <div className="bg-white/10 rounded-2xl p-3 border border-white/10">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#2E7D32] font-bold text-sm flex-shrink-0">R</div>
                <div className="min-w-0">
                  <div className="text-white font-semibold text-xs whitespace-nowrap">Ramesh Kumar</div>
                  <div className="flex items-center gap-1"><BadgeCheck size={10} className="text-blue-300 flex-shrink-0"/><span className="text-blue-200 text-[10px]">Verified Citizen</span></div>
                </div>
                <button className="ml-auto flex-shrink-0 w-6 h-6 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"><Settings size={11} className="text-white"/></button>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-green-200 mb-1"><span>Profile Complete</span><span className="font-semibold">72%</span></div>
                <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{width:"72%",background:"linear-gradient(90deg,#86efac,#4ade80)"}}/>
                </div>
                <p className="text-[9px] text-green-300 mt-1">Add bank details to reach 100%</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="px-2 pb-4 flex justify-center">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#2E7D32] font-bold text-sm">R</div>
          </div>
        )}
      </div>
    </aside>
  );
}
