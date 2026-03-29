import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './ThemeContext';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Kanban, 
  Users, 
  Link2, 
  Megaphone, 
  GitBranch, 
  UserCircle, 
  Settings, 
  ShieldCheck,
  Moon,
  Sun,
  LogOut,
  Upload,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarItemProps {
  icon: any;
  label: string;
  active?: boolean;
  onClick?: () => void;
  key?: string | number;
}

const SidebarItem = ({ icon: Icon, label, active = false, onClick }: SidebarItemProps) => {
  const { settings } = useTheme();
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-all rounded-lg mx-2 group ${
        active ? 'text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-black'
      }`}
      style={active ? { backgroundColor: settings.secondaryColor } : {}}
    >
      <Icon size={20} className={active ? 'text-white' : 'text-gray-400 group-hover:text-primary'} style={!active ? { color: 'var(--primary-color)' } : {}} />
      <span className="text-sm font-semibold">{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" style={{ backgroundColor: settings.primaryColor }} />}
    </div>
  );
};

const Logo = ({ dark = false }: { dark?: boolean }) => {
  const { settings } = useTheme();
  return (
    <div className="flex items-center gap-2">
      <div 
        className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black shrink-0" 
        style={{ backgroundColor: settings.primaryColor }}
      >
        {settings.systemName.charAt(0)}
      </div>
      <span className={`text-xl font-black tracking-tighter uppercase ${dark ? 'text-white' : 'text-black'}`}>
        {settings.systemName}
      </span>
    </div>
  );
};

const SettingsPanel = () => {
  const { settings, updateSettings } = useTheme();
  const [activeTab, setActiveTab] = useState('personalization');

  const colorPresets = [
    '#22c55e', '#16a34a', '#15803d', '#000000', '#1a1a1a', '#333333', '#ffffff', '#f3f4f6',
    '#0ea5e9', '#6366f1', '#8b5cf6', '#d946ef', '#ec4899', '#f43f5e', '#ef4444', '#f97316'
  ];

  return (
    <div className="p-4 md:p-10 max-w-5xl mx-auto">
      <header className="mb-6 md:mb-10">
        <h1 className="text-2xl md:text-3xl font-black tracking-tighter text-black uppercase">Configurações</h1>
        <div className="h-1 w-12 bg-primary mt-2" style={{ backgroundColor: settings.primaryColor }} />
      </header>

      <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
        <div className="flex bg-gray-50/50 px-2 md:px-4 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setActiveTab('personalization')}
            className={`px-4 md:px-6 py-4 md:py-5 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all border-b-2 shrink-0 ${
              activeTab === 'personalization' 
                ? 'border-black text-black' 
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            Personalização
          </button>
          <button className="px-4 md:px-6 py-4 md:py-5 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-300 cursor-not-allowed shrink-0">Geral</button>
          <button className="px-4 md:px-6 py-4 md:py-5 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-300 cursor-not-allowed shrink-0">Segurança</button>
        </div>

        <div className="p-6 md:p-10 space-y-12 md:space-y-16">
          {/* Colors Section */}
          <section>
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6 md:mb-8">Paleta de Cores</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
              <div>
                <label className="block text-sm font-bold text-black mb-4">Cor de Destaque (Primária)</label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 mb-6">
                  {colorPresets.map(color => (
                    <button
                      key={color}
                      onClick={() => updateSettings({ primaryColor: color })}
                      className={`w-full aspect-square rounded-full transition-all hover:scale-110 border border-gray-100 ${settings.primaryColor === color ? 'ring-2 ring-black ring-offset-2' : ''}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-xl border border-gray-100">
                  <input 
                    type="text" 
                    value={settings.primaryColor}
                    onChange={(e) => updateSettings({ primaryColor: e.target.value })}
                    className="flex-1 px-3 py-2 bg-transparent text-sm font-mono font-bold focus:outline-none min-w-0"
                  />
                  <div className="w-10 h-10 rounded-lg shadow-sm shrink-0" style={{ backgroundColor: settings.primaryColor }} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-black mb-4">Cor de Interface (Secundária)</label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 mb-6">
                  {colorPresets.map(color => (
                    <button
                      key={color}
                      onClick={() => updateSettings({ secondaryColor: color })}
                      className={`w-full aspect-square rounded-full transition-all hover:scale-110 border border-gray-100 ${settings.secondaryColor === color ? 'ring-2 ring-black ring-offset-2' : ''}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-xl border border-gray-100">
                  <input 
                    type="text" 
                    value={settings.secondaryColor}
                    onChange={(e) => updateSettings({ secondaryColor: e.target.value })}
                    className="flex-1 px-3 py-2 bg-transparent text-sm font-mono font-bold focus:outline-none min-w-0"
                  />
                  <div className="w-10 h-10 rounded-lg shadow-sm shrink-0" style={{ backgroundColor: settings.secondaryColor }} />
                </div>
              </div>
            </div>
          </section>

          {/* Logos Section */}
          <section>
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">Visualização da Marca</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="block text-sm font-bold text-black">Visualização (Modo Claro)</label>
                <div className="p-8 bg-white border-2 border-gray-100 rounded-2xl flex items-center justify-center">
                  <Logo />
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-bold text-black">Visualização (Modo Escuro)</label>
                <div className="p-8 bg-black border-2 border-black rounded-2xl flex items-center justify-center">
                  <Logo dark />
                </div>
              </div>
            </div>
          </section>

          {/* System Name */}
          <section className="pt-10 border-t border-gray-100">
            <div className="max-w-md">
              <label className="block text-sm font-bold text-black mb-4">Nome da Plataforma</label>
              <input 
                type="text" 
                value={settings.systemName}
                onChange={(e) => updateSettings({ systemName: e.target.value })}
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </section>
        </div>

        <div className="bg-gray-50/50 px-6 md:px-10 py-6 flex flex-col sm:flex-row justify-end gap-4">
          <button className="px-6 py-2 text-[10px] font-bold text-gray-400 hover:text-gray-600 uppercase tracking-widest order-2 sm:order-1">Descartar</button>
          <button 
            className="px-8 py-3 text-[10px] font-black text-white rounded-xl shadow-lg hover:scale-105 transition-all uppercase tracking-widest order-1 sm:order-2"
            style={{ backgroundColor: settings.secondaryColor }}
          >
            Salvar Alterações
          </button>
        </div>
      </div>
    </div>
  );
};

const DashboardContent = () => {
  const { settings } = useTheme();
  return (
    <div className="p-4 md:p-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mb-6 md:mb-10">
        {[
          { label: 'CONVERSAS', value: '128', color: settings.primaryColor },
          { label: 'CONTATOS', value: '42', color: settings.secondaryColor },
          { label: 'PERFORMANCE', value: '94%', color: '#10b981' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 md:p-8 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.02)] border border-gray-100 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: stat.color }} />
            <p className="text-[10px] font-black text-gray-400 mb-2 tracking-[0.2em]">{stat.label}</p>
            <p className="text-3xl md:text-4xl font-black tracking-tighter text-black">{stat.value}</p>
          </div>
        ))}
      </div>
      
      <div className="bg-black rounded-2xl md:rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-primary/10 rounded-full blur-3xl -mr-24 md:-mr-32 -mt-24 md:-mt-32" style={{ backgroundColor: settings.primaryColor + '20' }} />
        <div className="relative z-10">
          <div className="w-16 md:w-20 h-16 md:h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center rotate-3" style={{ backgroundColor: settings.primaryColor }}>
            <LayoutDashboard size={32} className="text-white md:hidden" />
            <LayoutDashboard size={40} className="text-white hidden md:block" />
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4 tracking-tight">Bem-vindo ao {settings.systemName}</h2>
          <p className="text-sm md:text-base text-gray-400 max-w-lg mx-auto font-medium leading-relaxed">
            Sua central de inteligência artificial está pronta. Personalize cada detalhe para alinhar com sua marca.
          </p>
        </div>
      </div>
    </div>
  );
};

const MainLayout = () => {
  const { settings } = useTheme();
  const [activeMenu, setActiveMenu] = useState('Configurações');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: MessageSquare, label: 'Conversas' },
    { icon: Kanban, label: 'Kanban' },
    { icon: Users, label: 'Contatos' },
    { icon: Link2, label: 'Conexões' },
    { icon: Megaphone, label: 'Campanhas' },
    { icon: GitBranch, label: 'Fluxos' },
    { icon: UserCircle, label: 'Usuários' },
    { icon: Settings, label: 'Configurações' },
    { icon: ShieldCheck, label: 'Painel Master' },
  ];

  const handleMenuClick = (label: string) => {
    setActiveMenu(label);
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden font-sans relative">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-72 bg-white border-r border-gray-100 flex flex-col z-50 transition-transform duration-300 transform lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-8 mb-6 flex items-center justify-between">
          <Logo />
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-gray-400 hover:text-black">
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 space-y-1 md:space-y-2 overflow-y-auto px-2">
          {menuItems.map((item) => (
            <SidebarItem 
              key={item.label}
              icon={item.icon} 
              label={item.label} 
              active={activeMenu === item.label} 
              onClick={() => handleMenuClick(item.label)}
            />
          ))}
        </nav>

        <div className="p-6 border-t border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-4 px-2">
            <div className="w-10 md:w-12 h-10 md:h-12 rounded-xl bg-black flex items-center justify-center text-white font-black shadow-lg shrink-0">
              D
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs md:text-sm font-black text-black truncate uppercase tracking-tight">Douglas</p>
              <p className="text-[9px] md:text-[10px] font-bold text-gray-400 truncate uppercase tracking-widest">Administrador</p>
            </div>
            <button className="p-2 text-gray-300 hover:text-black transition-colors shrink-0">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[#fafafa] min-w-0">
        {/* Topbar */}
        <header className="h-16 md:h-20 bg-white border-b border-gray-100 flex items-center justify-between px-4 md:px-10 shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-gray-400 hover:text-black transition-colors"
            >
              <LayoutDashboard size={24} />
            </button>
            <div className="hidden sm:block w-2 h-2 rounded-full bg-primary" style={{ backgroundColor: settings.primaryColor }} />
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-gray-400 truncate max-w-[150px] sm:max-w-none">
              {activeMenu}
            </span>
          </div>
          <div className="flex items-center gap-2 md:gap-6">
            <button className="p-2 text-gray-400 hover:text-black transition-colors">
              <Moon size={20} className="md:hidden" />
              <Moon size={22} className="hidden md:block" />
            </button>
            <div className="w-px h-6 md:h-8 bg-gray-100" />
            <div className="flex items-center gap-2 md:gap-3 cursor-pointer group">
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-gray-100 flex items-center justify-center text-[9px] md:text-[10px] font-black text-gray-500 group-hover:bg-black group-hover:text-white transition-all shrink-0">
                PT
              </div>
              <span className="hidden sm:inline text-[10px] md:text-xs font-bold text-gray-400 group-hover:text-black">PORTUGUÊS</span>
            </div>
          </div>
        </header>

        {/* Viewport */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMenu}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeMenu === 'Configurações' ? <SettingsPanel /> : <DashboardContent />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <MainLayout />
    </ThemeProvider>
  );
}
