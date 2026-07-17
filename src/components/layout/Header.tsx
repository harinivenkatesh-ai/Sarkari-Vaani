import { AnimatePresence, motion } from "motion/react";
import { Bell, Mic, Globe, ChevronDown, Search, BadgeCheck, User, Shield, Settings, HelpCircle, LogOut, AlertCircle, CheckCircle2 } from "lucide-react";
import type { ElementType } from "react";
import type { Screen } from "../../types/index";

interface Notif {
  icon: ElementType;
  color: string;
  bg: string;
  title: string;
  desc: string;
  time: string;
  unread: boolean;
}

interface HeaderProps {
  darkMode: boolean;
  screen: Screen;
  micActive: boolean;
  greeting: {text: string; emoji: string};
  searchFocused: boolean;
  setSearchFocused: (v: boolean) => void;
  notifOpen: boolean;
  setNotifOpen: (v: boolean) => void;
  profileOpen: boolean;
  setProfileOpen: (v: boolean) => void;
  NOTIFS: Notif[];
  onMicClick: () => void;
  onNavigate: (screen: Screen) => void;
}

export default function Header({
  darkMode, screen, micActive, greeting,
  searchFocused, setSearchFocused,
  notifOpen, setNotifOpen,
  profileOpen, setProfileOpen,
  NOTIFS,
  onMicClick,
}: HeaderProps) {
  return (
    <header className="hidden md:flex flex-shrink-0 items-center gap-4 px-6 py-3.5 border-b"
      style={{background:darkMode?"#1e293b":"#fff", borderColor:darkMode?"rgba(255,255,255,0.08)":"#f0f2f5", boxShadow:"0 1px 8px rgba(0,0,0,0.05)"}}>
      {/* Greeting */}
      <div className="flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="text-base">{greeting.emoji}</span>
          <div>
            <div className="text-xs text-gray-400 font-medium leading-none">{greeting.text}</div>
            <div className="text-sm font-bold leading-tight" style={{color:darkMode?"#f1f5f9":"#1a2332",fontFamily:"'Poppins',sans-serif"}}>Ramesh Kumar</div>
          </div>
        </div>
      </div>

      {/* Search bar */}
      <div className={`flex-1 max-w-md relative transition-all ${searchFocused?"max-w-lg":""}`}>
        <div className="absolute left-3 top-1/2 -translate-y-1/2"><Search size={14} className="text-gray-400"/></div>
        <input
          placeholder="Search schemes, documents, applications…"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="w-full pl-9 pr-4 py-2 rounded-xl text-sm transition-all outline-none"
          style={{background:darkMode?"#0f172a":"#F8FAFC", border:`1.5px solid ${searchFocused?"#2E7D32":"#e5e7eb"}`, color:darkMode?"#f1f5f9":"#1a2332"}}
        />
        {searchFocused && <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded font-mono">⌘K</div>}
      </div>

      <div className="flex items-center gap-2 ml-auto flex-shrink-0">
        {/* Language */}
        <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-medium hover:bg-gray-50 transition-colors"
          style={{background:darkMode?"#0f172a":"#fff", borderColor:darkMode?"rgba(255,255,255,0.1)":"#e5e7eb", color:darkMode?"#94a3b8":"#6b7a8d"}}>
          <Globe size={13}/><span>EN</span><ChevronDown size={11}/>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => {setNotifOpen(!notifOpen); setProfileOpen(false);}}
            className="relative w-9 h-9 flex items-center justify-center rounded-xl border hover:bg-gray-50 transition-colors"
            style={{background:darkMode?"#0f172a":"#fff", borderColor:darkMode?"rgba(255,255,255,0.1)":"#e5e7eb"}}>
            <Bell size={16} className={darkMode?"text-gray-400":"text-gray-500"}/>
            <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center w-4 h-4">3</span>
          </button>
          <AnimatePresence>
            {notifOpen && (
              <motion.div className="absolute right-0 top-11 w-80 rounded-2xl border shadow-2xl z-50 overflow-hidden"
                style={{background:darkMode?"#1e293b":"#fff", borderColor:darkMode?"rgba(255,255,255,0.1)":"#e5e7eb"}}
                initial={{opacity:0,y:-8,scale:.95}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-8,scale:.95}} transition={{duration:.18}}>
                <div className="px-4 py-3 border-b flex items-center justify-between" style={{borderColor:darkMode?"rgba(255,255,255,0.08)":"#f0f2f5"}}>
                  <span className="text-sm font-semibold" style={{color:darkMode?"#f1f5f9":"#1a2332"}}>Notifications</span>
                  <span className="text-xs text-[#2E7D32] font-medium cursor-pointer hover:underline">Mark all read</span>
                </div>
                <div className="divide-y" style={{divideColor:darkMode?"rgba(255,255,255,0.05)":"#f5f5f5"}}>
                  {NOTIFS.map((n,i) => (
                    <div key={i} className={`flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-gray-50 ${n.unread?"":"opacity-60"}`}>
                      <div className={`w-8 h-8 rounded-xl ${n.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}><n.icon size={14} className={n.color}/></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#1a2332] truncate">{n.title}</p>
                          {n.unread && <div className="w-2 h-2 rounded-full bg-[#2E7D32] flex-shrink-0"/>}
                        </div>
                        <p className="text-[11px] text-gray-500 mt-0.5">{n.desc}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2.5 text-center border-t" style={{borderColor:darkMode?"rgba(255,255,255,0.08)":"#f0f2f5"}}>
                  <button className="text-xs text-[#2E7D32] font-medium hover:underline">View all notifications</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mic toggle */}
        <button onClick={onMicClick}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all btn-primary"
          style={{background:micActive?"#dc2626":"#2E7D32", color:"#fff", boxShadow:micActive?"0 4px 12px rgba(220,38,38,0.3)":"0 4px 12px rgba(46,125,50,0.25)", animation:micActive?"micRipple 1.5s ease-out infinite":"none"}}>
          <Mic size={14}/><span>{micActive?"Listening":"Speak"}</span>
        </button>

        {/* Profile */}
        <div className="relative">
          <button onClick={() => {setProfileOpen(!profileOpen); setNotifOpen(false);}}
            className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-xl border hover:bg-gray-50 transition-colors"
            style={{background:darkMode?"#0f172a":"#fff", borderColor:darkMode?"rgba(255,255,255,0.1)":"#e5e7eb"}}>
            <div className="w-7 h-7 rounded-full bg-[#2E7D32] flex items-center justify-center text-white text-xs font-bold">R</div>
            <div className="text-left hidden lg:block">
              <div className="text-xs font-semibold leading-none" style={{color:darkMode?"#f1f5f9":"#1a2332"}}>Ramesh</div>
              <div className="flex items-center gap-1 mt-0.5"><BadgeCheck size={9} className="text-blue-500"/><span className="text-[9px] text-blue-500 font-medium">Verified</span></div>
            </div>
            <ChevronDown size={12} className="text-gray-400"/>
          </button>
          <AnimatePresence>
            {profileOpen && (
              <motion.div className="absolute right-0 top-11 w-56 rounded-2xl border shadow-2xl z-50 overflow-hidden"
                style={{background:darkMode?"#1e293b":"#fff", borderColor:darkMode?"rgba(255,255,255,0.1)":"#e5e7eb"}}
                initial={{opacity:0,y:-8,scale:.95}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-8,scale:.95}} transition={{duration:.18}}>
                <div className="px-4 py-4 border-b" style={{borderColor:darkMode?"rgba(255,255,255,0.08)":"#f0f2f5"}}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#2E7D32] flex items-center justify-center text-white font-bold">R</div>
                    <div>
                      <p className="text-sm font-semibold text-[#1a2332]">Ramesh Kumar</p>
                      <div className="flex items-center gap-1"><BadgeCheck size={10} className="text-blue-500"/><span className="text-[10px] text-blue-500 font-medium">Verified Citizen</span></div>
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="flex justify-between text-[10px] text-gray-400 mb-1"><span>Profile Complete</span><span className="font-bold text-[#2E7D32]">72%</span></div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-[#2E7D32] rounded-full" style={{width:"72%"}}/></div>
                  </div>
                </div>
                {[{icon:User,label:"My Profile"},{icon:Shield,label:"Security"},{icon:Settings,label:"Settings"},{icon:HelpCircle,label:"Help"},{icon:LogOut,label:"Sign Out"}].map(({icon:Icon,label}) => (
                  <button key={label} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                    <Icon size={14}/>{label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
