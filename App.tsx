
import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import ProjectCard from './components/ProjectCard';
import { MOCK_PROJECTS, MAJORS } from './constants';
import { Project, ModalType, User } from './types';
import { suggestProject, generateImageForProject } from './services/geminiService';

const UI = {
  home: "Ana Sayfa",
  categories: "Kategoriler",
  suggestions: "Öneriler",
  read: "Okunanlar",
  searchPlaceholder: "Proje ara...",
  settings: "Ayarlar",
  appearance: "Görünüm",
  darkMode: "Koyu Tema",
  version: "ProjeKeşfet v2.0 - 2024",
  welcome: "Hoş Geldin",
  discovery: "Geleceği Keşfedin",
  getGuide: "Özel Proje Rehberi Al",
  analyzing: "Analiz Ediliyor...",
  readNow: "Şimdi Oku",
  back: "Geri Dön",
  reading: "Okuyorsunuz",
  guide: "Rehber",
  summary: "Proje Özeti",
  howTo: "Nasıl Yapılır?",
  major: "Branş",
  year: "Yıl",
  logout: "Oturumu Kapat",
  login: "Giriş Yap",
  signup: "Kayıt Ol",
  username: "Kullanıcı Adı",
  password: "Şifre",
  fillAll: "Lütfen tüm alanları doldurunuz.",
  userNotFound: "Hatalı bilgi: Kullanıcı bulunamadı.",
  wrongPass: "Hatalı bilgi: Girdiğiniz şifre yanlış.",
  authDesc: "Uygulamayı kullanmak için giriş yapın.",
  noAccount: "Henüz hesabınız yok mu?",
  hasAccount: "Zaten bir hesabınız var mı?",
  registerNow: "Hemen Kayıt Ol",
  readCount: "Okunan",
  favCount: "Favori",
  profile: "Profil"
};

const App: React.FC = () => {
  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [authForm, setAuthForm] = useState({ password: '', username: '' });
  const [authErrors, setAuthErrors] = useState<{password?: boolean, username?: boolean}>({});
  const [showPassword, setShowPassword] = useState(false);

  // App State
  const [view, setView] = useState<'home' | 'categories' | 'read' | 'suggestions' | 'major_projects'>('home');
  const [selectedMajor, setSelectedMajor] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  
  const [toasts, setToasts] = useState<{ id: number, message: string, type?: 'error' | 'success' }[]>([]);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [readingProject, setReadingProject] = useState<Project | null>(null);

  // Force Dark Mode on mount
  useEffect(() => {
    document.documentElement.classList.add('dark');
    
    const savedUser = localStorage.getItem('activeUser');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setCurrentUser(userData);
      syncProjectsForUser(userData);
    }
  }, []);

  const syncProjectsForUser = (user: User) => {
    setProjects(prev => prev.map(p => ({
      ...p,
      isBookmarked: user.bookmarks.includes(p.id),
      status: user.readProjectIds.includes(p.id) ? 'Completed' : 'Unread'
    })));
  };

  const saveUserData = (user: User) => {
    localStorage.setItem('activeUser', JSON.stringify(user));
    const allUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const updatedUsers = allUsers.filter((u: any) => u.username !== user.username);
    updatedUsers.push(user);
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
    setCurrentUser(user);
  };

  const addToast = (message: string, type: 'error' | 'success' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    setAuthErrors({});

    if (authMode === 'signup') {
      if (!authForm.password || !authForm.username) {
        setAuthErrors({
          password: !authForm.password,
          username: !authForm.username
        });
        addToast(UI.fillAll, "error");
        return;
      }
      
      const existing = registeredUsers.find((u: any) => u.username.toLowerCase() === authForm.username.toLowerCase());
      if (existing) {
        addToast("Bu kullanıcı adı zaten alınmış.", "error");
        setAuthErrors({ username: true });
        return;
      }

      const newUser: User = {
        id: Date.now().toString(),
        email: '',
        password: authForm.password,
        username: authForm.username,
        readProjectIds: [],
        bookmarks: []
      };
      saveUserData(newUser);
      addToast("Hesap başarıyla oluşturuldu!", "success");
    } else {
      const userByName = registeredUsers.find((u: any) => u.username.toLowerCase() === authForm.username.toLowerCase());
      
      if (!userByName) {
        addToast(UI.userNotFound, "error");
        setAuthErrors({ username: true });
        return;
      }

      if (userByName.password !== authForm.password) {
        addToast(UI.wrongPass, "error");
        setAuthErrors({ password: true });
        return;
      }

      saveUserData(userByName);
      syncProjectsForUser(userByName);
      addToast("Başarıyla giriş yapıldı.", "success");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('activeUser');
    setCurrentUser(null);
    setReadingProject(null);
    setView('home');
    setAuthForm({ password: '', username: '' });
    setShowPassword(false);
    addToast("Oturum kapatıldı.");
  };

  const readProjects = useMemo(() => {
    return projects.filter(p => currentUser?.readProjectIds.includes(p.id));
  }, [projects, currentUser]);

  const aiRecommendedProjects = useMemo(() => {
    return projects.filter(p => p.isAiRecommended);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    let result = projects;
    if (view === 'read') result = readProjects;
    else if (view === 'suggestions') result = aiRecommendedProjects;
    else if (view === 'major_projects' && selectedMajor) result = result.filter(p => p.major === selectedMajor);

    if (searchQuery) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return result;
  }, [selectedMajor, searchQuery, projects, view, readProjects, aiRecommendedProjects]);

  const handleSuggest = async () => {
    if (!currentUser) return;
    setIsSuggesting(true);
    try {
      const suggestion = await suggestProject(readProjects);
      const aiImage = await generateImageForProject(suggestion.title || '', suggestion.description || '');
      
      const newSuggested: Project = {
        id: `suggest-${Date.now()}`,
        title: suggestion.title || 'Yeni Bir Başlangıç',
        description: suggestion.description || 'Okuma geçmişinize dayalı özel bir öneri.',
        category: 'AI Recommendation',
        imageUrl: aiImage,
        readTime: suggestion.readTime || '5 min',
        rating: suggestion.rating || 4.9,
        major: suggestion.major || 'General Tech',
        isAiRecommended: true,
        howToMake: suggestion.howToMake,
        status: 'Unread'
      };
      
      setProjects(prev => [newSuggested, ...prev]);
      addToast("Size özel yeni bir rehber hazırlandı!");
    } catch (err) {
      addToast("Öneri oluşturulurken bir hata oluştu.", "error");
    } finally {
      setIsSuggesting(false);
    }
  };

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentUser) return;
    const isNowBookmarked = !currentUser.bookmarks.includes(id);
    const updatedBookmarks = isNowBookmarked ? [...currentUser.bookmarks, id] : currentUser.bookmarks.filter(bid => bid !== id);
    const updatedUser = { ...currentUser, bookmarks: updatedBookmarks };
    saveUserData(updatedUser);
    syncProjectsForUser(updatedUser);
    addToast(isNowBookmarked ? "Favorilere eklendi" : "Favorilerden çıkarıldı");
  };

  const selectMajor = (majorName: string) => {
    setSelectedMajor(majorName);
    setView('major_projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startReading = (project: Project) => {
    setReadingProject(project);
    setActiveModal(null);
    
    if (currentUser && !currentUser.readProjectIds.includes(project.id)) {
      const updatedUser = {
        ...currentUser,
        readProjectIds: [...currentUser.readProjectIds, project.id]
      };
      saveUserData(updatedUser);
      syncProjectsForUser(updatedUser);
    }
  };

  return (
    <div className={`min-h-screen bg-slate-950 text-white font-body flex flex-col relative overflow-x-hidden transition-colors duration-300 dark`}>
      
      {/* AUTH OVERLAY */}
      {!currentUser && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-2xl">
          <div className="w-full max-w-md bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-800 animate-in zoom-in-95 duration-300 transition-colors">
            <div className="p-8 text-center bg-primary text-white">
              <div className="size-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-lg">
                <span className="material-symbols-outlined text-4xl">lock</span>
              </div>
              <h1 className="text-3xl font-black font-display">ProjeKeşfet</h1>
              <p className="text-white/80 mt-2">{UI.authDesc}</p>
            </div>
            
            <div className="p-8">
              <form onSubmit={handleAuth} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{UI.username}</label>
                  <input 
                    type="text" 
                    placeholder={UI.username.toLowerCase()}
                    autoComplete="username"
                    className={`w-full bg-slate-800 border ${authErrors.username ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-white`}
                    value={authForm.username}
                    onChange={e => setAuthForm({...authForm, username: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{UI.password}</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      autoComplete="current-password"
                      className={`w-full bg-slate-800 border ${authErrors.password ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 pr-12 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-white`}
                      value={authForm.password}
                      onChange={e => setAuthForm({...authForm, password: e.target.value})}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all transform active:scale-95 mt-4"
                >
                  {authMode === 'login' ? UI.login : UI.signup}
                </button>
              </form>
              
              <div className="mt-8 pt-6 border-t border-slate-800 text-center">
                <p className="text-slate-500 text-sm">
                  {authMode === 'login' ? UI.noAccount : UI.hasAccount}
                  <button 
                    onClick={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); setAuthErrors({}); }}
                    className="ml-2 text-primary font-bold hover:underline"
                  >
                    {authMode === 'login' ? UI.registerNow : UI.login}
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main App Content */}
      <div className={`${!currentUser ? 'blur-3xl grayscale pointer-events-none opacity-40' : 'opacity-100'} transition-all duration-700`}>
        {readingProject ? (
          <div className="min-h-screen bg-slate-950 text-white font-body flex flex-col transition-colors">
            <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-800 bg-slate-900/95 backdrop-blur-md px-6 py-4 shadow-sm transition-colors">
              <button onClick={() => setReadingProject(null)} className="flex items-center gap-2 text-primary font-bold hover:bg-primary/5 px-4 py-2 rounded-xl transition-all">
                <span className="material-symbols-outlined">arrow_back</span> {UI.back}
              </button>
              <div className="hidden sm:block text-slate-400 font-medium text-sm">
                {readingProject.isAiRecommended ? UI.guide : UI.reading}: {readingProject.title}
              </div>
              <div className="flex gap-4">
                <button className="size-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-primary transition-all">
                  <span className="material-symbols-outlined">text_increase</span>
                </button>
              </div>
            </header>
            <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 md:py-20 animate-in fade-in duration-500">
              <div className="space-y-12">
                <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-2xl">
                  <img src={readingProject.imageUrl} className="w-full h-full object-cover" alt={readingProject.title} />
                </div>
                <div className="space-y-6">
                  <h1 className="text-4xl md:text-5xl font-black font-display leading-tight">{readingProject.title}</h1>
                  <div className={`grid ${readingProject.isAiRecommended ? 'grid-cols-1' : 'grid-cols-2'} gap-4 py-8 border-y border-slate-800`}>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{UI.major}</p>
                      <p className="text-lg font-bold text-white">{readingProject.major}</p>
                    </div>
                    {!readingProject.isAiRecommended && (
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{UI.year}</p>
                        <p className="text-lg font-bold text-white">{readingProject.year}</p>
                      </div>
                    )}
                  </div>
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold font-display flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">description</span> {UI.summary}
                    </h2>
                    <p className="text-xl text-slate-400 leading-relaxed font-light">{readingProject.description}</p>
                  </div>
                  {readingProject.isAiRecommended && readingProject.howToMake && (
                    <div className="mt-12 p-8 bg-blue-900/10 rounded-3xl border border-blue-900/30 space-y-8">
                      <h2 className="text-3xl font-black font-display flex items-center gap-3 text-primary">
                        <span className="material-symbols-outlined text-3xl">construction</span>
                        {UI.howTo}
                      </h2>
                      <div className="prose prose-invert max-w-none text-lg text-slate-300 leading-relaxed whitespace-pre-wrap">
                        {readingProject.howToMake}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </main>
          </div>
        ) : (
          <>
            <Header 
              onNavClick={(v) => { setView(v as any); setSelectedMajor(null); }} 
              currentView={view} 
              onSearch={setSearchQuery}
              onIconClick={(type) => setActiveModal(type)}
              labels={{
                home: UI.home,
                categories: UI.categories,
                suggestions: UI.suggestions,
                read: UI.read,
                searchPlaceholder: UI.searchPlaceholder
              }}
            />

            <main className="flex-1 flex flex-col items-center w-full px-4 md:px-10 pb-20">
              <div className="w-full max-w-[1200px] flex flex-col gap-10">
                <section className="pt-8">
                  <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl shadow-black/50 p-8 md:p-16 text-center transition-colors">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest mb-6 mx-auto">
                      <span className="material-symbols-outlined text-sm animate-pulse">account_circle</span>
                      {UI.welcome}, {currentUser?.username}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black font-display leading-tight mb-6">
                      {view === 'categories' ? UI.categories : view === 'major_projects' ? selectedMajor : view === 'suggestions' ? UI.suggestions : UI.discovery}
                    </h1>
                    {view === 'home' && (
                      <button onClick={handleSuggest} disabled={isSuggesting} className="bg-primary text-white h-14 px-10 rounded-xl font-bold shadow-xl shadow-primary/30 flex items-center gap-2 mx-auto transition-all hover:scale-105 active:scale-95">
                        {isSuggesting ? (
                          <span className="flex items-center gap-2">
                            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            {UI.analyzing}
                          </span>
                        ) : (
                          <>{UI.getGuide} <span className="material-symbols-outlined">auto_awesome</span></>
                        )}
                      </button>
                    )}
                  </div>
                </section>

                {view === 'categories' ? (
                  <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MAJORS.map(major => (
                      <div 
                        key={major.name}
                        onClick={() => selectMajor(major.name)}
                        className="group bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-primary transition-all cursor-pointer shadow-sm hover:shadow-xl transition-colors duration-300"
                      >
                        <div className={`size-16 ${major.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                          <span className="material-symbols-outlined text-3xl">{major.icon}</span>
                        </div>
                        <h3 className="text-2xl font-bold font-display mb-2">{major.name}</h3>
                        <p className="text-slate-400 text-sm">{UI.discovery}</p>
                      </div>
                    ))}
                  </section>
                ) : (
                  <section className="flex flex-col gap-8">
                    <h2 className="text-2xl font-bold font-display tracking-tight">
                      {view === 'major_projects' ? `${selectedMajor} Projeleri` : view === 'read' ? UI.read : UI.discovery}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {filteredProjects.map(project => (
                        <ProjectCard 
                          key={project.id} 
                          project={project} 
                          onBookmark={toggleBookmark}
                          onDetail={(p) => { setSelectedProject(p); setActiveModal('project'); }}
                        />
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </main>
          </>
        )}
      </div>

      {/* MODALS & TOASTS */}
      <div className="fixed bottom-6 right-6 z-[250] flex flex-col gap-2 pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className={`animate-in slide-in-from-right-full ${toast.type === 'error' ? 'bg-red-600' : 'bg-slate-800'} text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 pointer-events-auto border border-slate-700`}>
            <span className="material-symbols-outlined text-sm">{toast.type === 'error' ? 'error' : 'check_circle'}</span>
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        ))}
      </div>

      {activeModal && (
        <div className="fixed inset-0 z-[300] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActiveModal(null)}>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 transition-colors" onClick={e => e.stopPropagation()}>
            {activeModal === 'project' && selectedProject && (
              <div className="flex flex-col">
                <div className="h-64 relative overflow-hidden">
                  <img src={selectedProject.imageUrl} className="w-full h-full object-cover" />
                  <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 size-10 bg-black/40 backdrop-blur-lg text-white rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">{selectedProject.major}</span>
                  </div>
                  <h2 className="text-3xl font-black font-display">{selectedProject.title}</h2>
                  <p className="text-slate-400 text-lg line-clamp-4">{selectedProject.description}</p>
                  <button onClick={() => startReading(selectedProject)} className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02]">
                    {UI.readNow}
                  </button>
                </div>
              </div>
            )}
            
            {activeModal === 'profile' && (
              <div className="p-10 text-center space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-black font-display">{UI.profile}</h2>
                  <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="size-24 rounded-full border-4 border-slate-800 bg-slate-800 flex items-center justify-center mx-auto overflow-hidden shadow-xl">
                    <span className="material-symbols-outlined text-4xl text-slate-500">account_circle</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-black font-display">{currentUser?.username}</h2>
                    <p className="text-slate-500 italic">Kayıtlı kullanıcı</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800 p-4 rounded-2xl transition-colors border border-slate-700">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{UI.readCount}</p>
                      <p className="text-2xl font-black text-primary">{currentUser?.readProjectIds.length}</p>
                    </div>
                    <div className="bg-slate-800 p-4 rounded-2xl transition-colors border border-slate-700">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{UI.favCount}</p>
                      <p className="text-2xl font-black text-primary">{currentUser?.bookmarks.length}</p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleLogout}
                  className="w-full bg-red-900/10 text-red-400 py-4 rounded-xl font-bold hover:bg-red-900/20 transition-all flex items-center justify-center gap-2 border border-red-900/30"
                >
                  <span className="material-symbols-outlined">logout</span> {UI.logout}
                </button>
                <p className="text-center text-xs text-slate-600 pt-4 border-t border-slate-800">{UI.version}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
