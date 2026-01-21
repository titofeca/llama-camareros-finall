
import React, { useState } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useAppStore } from './services/store';
import WaiterList from './components/WaiterList';
import ServiceDetail from './pages/ServiceDetail';
import ReportsPage from './pages/ReportsPage';
import AnalysisPage from './pages/AnalysisPage';
import WeeklyView from './components/WeeklyView';
import { Users, Calendar, BarChart3, Plus, X, ArrowRight, BrainCircuit, PieChart, Home, ChevronLeft, ChevronRight, Menu, LogOut, LayoutList, LayoutGrid, Clock } from './components/Icons';
import { ServiceCategory } from './types';

const SALONS = ['Victoria', 'Galería', 'Miramar', 'Bar', 'Novo', 'Mindanao', 'Isla', 'Finisterre'];
const SERVICE_TYPES: ServiceCategory[] = ['Coctel', 'Coffee', 'Almuerzo/Cena', 'Montaje', 'Otro'];

const BottomNav = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const navItems = [
        { id: '/', label: 'Agenda', icon: Calendar },
        { id: '/waiters', label: 'Equipo', icon: Users },
        { id: '/reports', label: 'Caja', icon: BarChart3 },
        { id: '/analysis', label: 'IA Audit', icon: BrainCircuit },
    ];
    if (location.pathname.includes('/service/')) return null;
    return (
        <div className="bg-white border-t border-stone-200 p-2 pb-6 grid grid-cols-4 gap-1 z-40 shadow-lg sticky bottom-0">
            {navItems.map(item => (
                <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`flex flex-col items-center p-2 rounded-lg transition-all ${location.pathname === item.id ? 'text-[#960041] bg-[#960041]/5' : 'text-stone-400'}`}
                >
                    <item.icon size={22} strokeWidth={location.pathname === item.id ? 2.5 : 2} />
                    <span className="text-[9px] font-bold mt-1 uppercase tracking-widest">{item.label}</span>
                </button>
            ))}
        </div>
    );
};

const Layout = ({ children }: { children?: React.ReactNode }) => (
    <div className="bg-[#f5f5f4] min-h-screen font-sans text-stone-900 max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-stone-200 flex flex-col">
        <div className="flex-1 overflow-y-auto relative no-scrollbar">{children}</div>
        <BottomNav />
    </div>
);

const CalendarView = ({ services, waiters, onOpenCreate }: { services: any[], waiters: any[], onOpenCreate: () => void }) => {
    const navigate = useNavigate();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [viewMode, setViewMode] = useState<'list' | 'week'>('list');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const filteredServices = services.filter(s => {
        const d = new Date(s.date);
        return d.getMonth() === currentDate.getMonth() && d.getFullYear() === currentDate.getFullYear();
    }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return (
        <div className="p-4 pb-24 space-y-5 bg-[#f5f5f4] relative">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <button onClick={() => setIsMenuOpen(true)} className="p-1 text-stone-600 hover:text-[#960041]"><Menu size={26} /></button>
                    <h1 className="text-lg font-light tracking-widest text-[#960041] uppercase">LlamaCamareros</h1>
                </div>
                <button onClick={onOpenCreate} className="bg-[#960041] text-white p-2.5 rounded-full shadow-lg active:scale-95 transition-all"><Plus size={20} /></button>
            </div>

            <div className="bg-white p-3 rounded-sm shadow-sm border border-stone-200">
                <div className="flex justify-between items-center mb-3 border-b pb-2">
                    <h2 className="text-xs font-bold text-[#960041] uppercase tracking-widest">
                        {viewMode === 'list'
                            ? currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
                            : `Semana ${currentDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}`
                        }
                    </h2>
                    <div className="flex bg-stone-100 p-0.5 rounded-sm">
                        <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-sm transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-[#960041]' : 'text-stone-400'}`}><LayoutList size={16} /></button>
                        <button onClick={() => setViewMode('week')} className={`p-1.5 rounded-sm transition-all ${viewMode === 'week' ? 'bg-white shadow-sm text-[#960041]' : 'text-stone-400'}`}><LayoutGrid size={16} /></button>
                    </div>
                </div>
                <div className="flex justify-between px-2">
                    <button onClick={() => { const d = new Date(currentDate); d.setDate(d.getDate() - (viewMode === 'list' ? 30 : 7)); setCurrentDate(d); }}><ChevronLeft size={20} /></button>
                    <span className="text-[10px] font-bold text-stone-300 uppercase tracking-widest self-center">Navegar Fecha</span>
                    <button onClick={() => { const d = new Date(currentDate); d.setDate(d.getDate() + (viewMode === 'list' ? 30 : 7)); setCurrentDate(d); }}><ChevronRight size={20} /></button>
                </div>
            </div>

            {viewMode === 'week' ? (
                <WeeklyView currentDate={currentDate} services={services} waiters={waiters} />
            ) : (
                <div className="space-y-4">
                    {filteredServices.map(service => {
                        const confirmed = service.assignments.filter((a: any) => a.status === 'confirmed' || a.status === 'attended');
                        return (
                            <div key={service.id} onClick={() => navigate(`/service/${service.id}`)} className="bg-white p-5 rounded-sm shadow-sm border-l-4 border-[#960041] hover:shadow-md transition-all cursor-pointer">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest">{new Date(service.date).toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })} • {service.startTime}</span>
                                        <h3 className="font-serif text-lg font-bold text-slate-800 leading-tight">{service.eventType}</h3>
                                        <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest mt-1">📍 {service.location}</p>
                                    </div>
                                    <div className="bg-stone-50 p-2 rounded text-center min-w-[50px]">
                                        <p className="text-xs font-bold text-[#960041]">{confirmed.length}/{service.requiredWaiters}</p>
                                        <p className="text-[8px] uppercase font-bold text-stone-300">PAX</p>
                                    </div>
                                </div>

                                {/* Summary of waiters below event in list */}
                                {confirmed.length > 0 && (
                                    <div className="mb-4 space-y-1">
                                        {confirmed.slice(0, 3).map((a: any, i: number) => {
                                            const w = waiters.find((x: any) => x.id === a.waiterId);
                                            return w ? (
                                                <div key={i} className="flex items-center gap-2">
                                                    <div className="w-1 h-1 rounded-full bg-emerald-500"></div>
                                                    <span className="text-[10px] text-stone-600 font-medium">{w.name} {a.role ? `(${a.role})` : ''}</span>
                                                </div>
                                            ) : null;
                                        })}
                                        {confirmed.length > 3 && <p className="text-[9px] text-stone-300 pl-3">+ {confirmed.length - 3} más...</p>}
                                    </div>
                                )}

                                <div className="w-full bg-stone-100 h-1 rounded-full overflow-hidden">
                                    <div className="bg-[#960041] h-full transition-all duration-700" style={{ width: `${(confirmed.length / Math.max(1, service.requiredWaiters)) * 100}%` }} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {isMenuOpen && (
                <div className="fixed inset-0 z-[60] bg-stone-900/40 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}>
                    <div className="absolute left-0 top-0 bottom-0 w-64 bg-white p-6 animate-slide-right" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between mb-10"><h2 className="text-2xl font-serif text-[#960041]">LlamaCamareros</h2><button onClick={() => setIsMenuOpen(false)}><X size={24} /></button></div>
                        <nav className="space-y-2">
                            {[{ path: '/', label: 'Agenda', icon: Calendar }, { path: '/waiters', label: 'Camareros', icon: Users }, { path: '/reports', label: 'Caja y Pagos', icon: BarChart3 }].map(item => (
                                <button key={item.path} onClick={() => { navigate(item.path); setIsMenuOpen(false); }} className="w-full flex items-center gap-3 p-3 text-stone-600 hover:text-[#960041] hover:bg-stone-50 rounded uppercase text-xs font-bold tracking-widest"><item.icon size={18} /> {item.label}</button>
                            ))}
                        </nav>
                    </div>
                </div>
            )}
        </div>
    );
};

const ServiceDetailWrapper = () => {
    const { services, waiters, templates, updateAssignment } = useAppStore();
    const navigate = useNavigate();
    const location = useLocation();
    const serviceId = location.pathname.split('/')[2];
    const service = services.find(s => s.id === serviceId);
    if (!service) return <div>Servicio no encontrado</div>;
    return <ServiceDetail service={service} allWaiters={waiters} templates={templates} onUpdateAssignment={updateAssignment} onBack={() => navigate('/')} />;
};

function App() {
    const { waiters, services, addService, addWaiters, loading, error, useSupabase } = useAppStore();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newService, setNewService] = useState({ eventType: '', serviceCategory: 'Almuerzo/Cena' as ServiceCategory, location: SALONS[0], date: new Date().toISOString().split('T')[0] });

    const handleCreateService = () => {
        if (!newService.eventType) return;
        addService({ id: Math.random().toString(36).substr(2, 9), ...newService, startTime: '20:00', endTime: '00:00', requiredWaiters: 2, assignments: [] });
        setShowCreateModal(false);
        setNewService({ eventType: '', serviceCategory: 'Almuerzo/Cena', location: SALONS[0], date: new Date().toISOString().split('T')[0] });
    };

    // Show loading screen
    if (loading) {
        return (
            <div className="bg-[#f5f5f4] min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-[#960041] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-stone-500 text-sm">Cargando datos...</p>
                </div>
            </div>
        );
    }

    // Show error
    if (error) {
        return (
            <div className="bg-[#f5f5f4] min-h-screen flex items-center justify-center p-4">
                <div className="bg-white p-6 rounded-sm shadow-lg max-w-sm text-center">
                    <div className="text-rose-500 text-4xl mb-4">⚠️</div>
                    <h2 className="text-lg font-bold text-stone-800 mb-2">Error de conexión</h2>
                    <p className="text-stone-500 text-sm mb-4">{error}</p>
                    <button onClick={() => window.location.reload()} className="bg-[#960041] text-white px-4 py-2 rounded-sm text-sm font-bold">
                        Reintentar
                    </button>
                </div>
            </div>
        );
    }


    return (
        <HashRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<CalendarView services={services} waiters={waiters} onOpenCreate={() => setShowCreateModal(true)} />} />
                    <Route path="/waiters" element={<WaiterList waiters={waiters} onAddWaiters={addWaiters} />} />
                    <Route path="/reports" element={<ReportsPage services={services} waiters={waiters} />} />
                    <Route path="/analysis" element={<AnalysisPage />} />
                    <Route path="/service/:id" element={<ServiceDetailWrapper />} />
                </Routes>

                {showCreateModal && (
                    <div className="absolute inset-0 bg-stone-900/60 z-50 flex items-end justify-center p-0 backdrop-blur-sm">
                        <div className="bg-white w-full rounded-t-2xl p-6 shadow-2xl animate-slide-up">
                            <div className="flex justify-between items-center mb-6 border-b pb-4"><h2 className="text-xl font-serif text-[#960041]">Nuevo Evento</h2><button onClick={() => setShowCreateModal(false)}><X size={20} /></button></div>
                            <div className="space-y-5">
                                <input type="text" placeholder="Nombre Evento (Ej: Boda Pérez)" className="w-full p-3 border-b-2 outline-none focus:border-[#960041]" value={newService.eventType} onChange={e => setNewService({ ...newService, eventType: e.target.value })} />
                                <div className="grid grid-cols-2 gap-4">
                                    <select className="p-3 border-b-2 outline-none" value={newService.serviceCategory} onChange={e => setNewService({ ...newService, serviceCategory: e.target.value as any })}>
                                        {SERVICE_TYPES.map(t => <option key={t}>{t}</option>)}
                                    </select>
                                    <input type="date" className="p-3 border-b-2 outline-none" value={newService.date} onChange={e => setNewService({ ...newService, date: e.target.value })} />
                                </div>
                                <button onClick={handleCreateService} className="w-full bg-[#960041] text-white py-4 rounded-sm font-bold uppercase text-xs tracking-widest shadow-lg">Crear Evento</button>
                            </div>
                        </div>
                    </div>
                )}
            </Layout>
        </HashRouter>
    );
}
export default App;
