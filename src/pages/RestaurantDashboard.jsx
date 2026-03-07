import React, { useState, useEffect } from 'react';
import {
    Utensils, LayoutDashboard, ShoppingBag, CalendarDays,
    Menu as MenuIcon, BarChart3, Settings, Bell,
    Search, LogOut, TrendingUp, TrendingDown,
    CheckCircle2, Clock, ChefHat, User
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import supabase from '../components/utils/supabase';
import { partnerMetrics, liveOrders, upcomingReservations } from '../components/utils/mockPartnerData';

export default function RestaurantDashboard() {
    const navigate = useNavigate();
    const [isStoreOpen, setIsStoreOpen] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Fetch current session for partner
        const fetchUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                // Determine display name
                const metaName = session.user.user_metadata?.full_name;
                const emailName = session.user.email ? session.user.email.split('@')[0] : 'Partner';
                const displayName = metaName || emailName;

                // Get initials
                const initials = displayName
                    .split(' ')
                    .map(n => n[0])
                    .join('')
                    .substring(0, 2)
                    .toUpperCase();

                setUser({
                    id: session.user.id,
                    email: session.user.email,
                    name: displayName,
                    initials: initials
                });
            }
        };

        fetchUser();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                const metaName = session.user.user_metadata?.full_name;
                const emailName = session.user.email ? session.user.email.split('@')[0] : 'Partner';
                const displayName = metaName || emailName;

                setUser({
                    id: session.user.id,
                    email: session.user.email,
                    name: displayName,
                    initials: displayName.substring(0, 2).toUpperCase()
                });
            } else {
                setUser(null);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const handleLogout = async () => {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
            navigate('/');
        } catch (error) {
            console.error('Error logging out:', error.message);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'new': return 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
            case 'preparing': return 'bg-brand-yellow/20 text-brand-yellow border border-brand-yellow/30';
            case 'ready': return 'bg-green-500/20 text-green-400 border border-green-500/30';
            case 'confirmed': return 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
            case 'seated': return 'bg-green-500/20 text-green-400 border border-green-500/30';
            case 'waitlist': return 'bg-orange-500/20 text-orange-400 border border-orange-500/30';
            default: return 'bg-gray-500/20 text-gray-400 border border-gray-500/30';
        }
    };

    return (
        <div className="min-h-screen bg-brand-dark flex font-inter text-gray-200">

            {/* Sidebar (Desktop) */}
            <aside className="hidden md:flex flex-col w-64 bg-[#1A1A1A] border-r border-white/5 p-6 h-screen sticky top-0 left-0 z-30 shadow-2xl">
                <Link to="/" className="flex items-center gap-2 font-outfit text-2xl font-extrabold tracking-tight mb-2">
                    <Utensils className="text-brand-orange" size={28} />
                    E<span className="text-brand-orange">Table</span>
                </Link>
                <div className="text-[10px] font-bold tracking-widest uppercase text-brand-yellow mb-10 pl-9">Partner Hub</div>

                <nav className="flex-1 flex flex-col gap-2">
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl bg-brand-yellow/10 text-brand-yellow font-semibold transition-all border border-brand-yellow/20">
                        <LayoutDashboard size={20} /> Overview
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-all font-medium">
                        <ShoppingBag size={20} /> Live Orders
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-all font-medium">
                        <CalendarDays size={20} /> Reservations
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-all font-medium">
                        <MenuIcon size={20} /> Menu Mgmt
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-all font-medium">
                        <BarChart3 size={20} /> Analytics
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-all font-medium">
                        <Settings size={20} /> Settings
                    </button>
                </nav>

                <div className="mt-auto border-t border-white/5 pt-6">
                    <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl w-full hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors font-medium">
                        <LogOut size={20} /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-h-screen w-full pb-20 md:pb-8">

                {/* Top Navigation Bar */}
                <header className="bg-[#1A1A1A] sticky top-0 z-20 border-b border-white/5 shadow-md">
                    <div className="px-4 md:px-8 py-3 lg:py-4 flex items-center justify-between gap-4">

                        {/* Mobile Logo */}
                        <Link to="/" className="md:hidden flex items-center gap-1.5 font-outfit text-xl font-extrabold tracking-tight shrink-0">
                            <Utensils className="text-brand-orange" size={24} />
                        </Link>

                        {/* Store Status Toggle */}
                        <div className="flex items-center gap-3 bg-[#222] p-1.5 rounded-full border border-white/5 mr-auto md:ml-0 md:mr-6">
                            <div className="text-xs font-bold uppercase tracking-wider pl-3 text-gray-400">Status</div>
                            <button
                                onClick={() => setIsStoreOpen(!isStoreOpen)}
                                className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${isStoreOpen ? 'bg-green-500' : 'bg-red-500'}`}
                            >
                                <div className={`absolute top-1 left-1 bg-white w-5 h-5 rounded-full transition-transform duration-300 shadow-sm ${isStoreOpen ? 'translate-x-7' : 'translate-x-0'}`}></div>
                            </button>
                            <span className={`text-xs font-bold pr-3 ${isStoreOpen ? 'text-green-400' : 'text-red-400'}`}>
                                {isStoreOpen ? 'OPEN' : 'CLOSED'}
                            </span>
                        </div>

                        {/* Search Bar */}
                        <div className="hidden lg:flex flex-1 max-w-md mx-6">
                            <div className="relative w-full group">
                                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-yellow transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Search orders, reservations..."
                                    className="w-full pl-11 pr-4 py-2.5 bg-[#222] border border-white/5 rounded-xl focus:bg-[#2A2A2A] focus:outline-none focus:ring-1 focus:ring-brand-yellow focus:border-brand-yellow transition-all text-sm placeholder:text-gray-600"
                                />
                            </div>
                        </div>

                        {/* User Actions */}
                        <div className="flex items-center gap-3 shrink-0">
                            <button className="w-10 h-10 rounded-full bg-[#222] text-gray-400 flex items-center justify-center hover:text-brand-yellow transition-colors relative shadow-sm border border-white/5">
                                <Bell size={18} />
                                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]"></span>
                            </button>

                            {user ? (
                                <div className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-1 pr-4 rounded-full transition-colors border border-transparent hover:border-white/10">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-yellow to-brand-orange text-brand-dark flex items-center justify-center font-bold font-outfit shadow-md overflow-hidden ring-2 ring-brand-dark select-none">
                                        {user.initials}
                                    </div>
                                    <div className="hidden lg:flex flex-col text-left">
                                        <span className="font-bold text-sm text-white leading-tight truncate max-w-[120px]">{user.name}</span>
                                        <span className="text-xs text-brand-yellow font-medium">Manager</span>
                                    </div>
                                </div>
                            ) : (
                                <Link to="/partner-login" className="px-5 py-2 rounded-full border border-brand-yellow text-brand-yellow font-bold text-sm hover:bg-brand-yellow hover:text-brand-dark transition-colors">
                                    Sign In
                                </Link>
                            )}
                        </div>
                    </div>
                </header>

                {/* Dashboard Scrollable View */}
                <div className="flex-1 overflow-y-auto px-4 sm:px-6 md:px-8 py-8 w-full">

                    <div className="max-w-7xl mx-auto space-y-8">
                        {/* Header Context */}
                        <div>
                            <h1 className="text-2xl md:text-3xl font-outfit font-bold text-white mb-2">Welcome back, {user ? user.name.split(' ')[0] : 'Partner'}</h1>
                            <p className="text-gray-400 text-sm">Here is what's happening at your restaurant today.</p>
                        </div>

                        {/* Top Metrics Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                            {partnerMetrics.map((metric) => (
                                <div key={metric.id} className="bg-[#1A1A1A] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors">
                                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <TrendingUp size={48} />
                                    </div>
                                    <h3 className="text-gray-400 text-sm font-medium mb-1">{metric.label}</h3>
                                    <div className="text-2xl md:text-3xl font-extrabold font-outfit text-white mb-3">{metric.value}</div>
                                    <div className={`flex items-center gap-1.5 text-sm font-bold ${metric.trendIsPositive ? 'text-green-400' : 'text-red-400'}`}>
                                        {metric.trendIsPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                                        <span>{metric.trend}</span>
                                        <span className="text-gray-500 font-normal ml-1 text-xs">vs. yesterday</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Main Columns */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6 xl:gap-8">

                            {/* Live Orders Column */}
                            <section className="bg-[#1A1A1A] border border-white/5 rounded-3xl overflow-hidden flex flex-col h-[600px] shadow-lg">
                                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-[#222]">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 bg-brand-yellow/10 rounded-xl text-brand-yellow">
                                            <ShoppingBag size={20} />
                                        </div>
                                        <h2 className="text-xl font-bold font-outfit text-white">Live Orders</h2>
                                    </div>
                                    <button className="text-sm font-bold text-brand-yellow hover:underline">View All</button>
                                </div>
                                <div className="p-4 flex-1 overflow-y-auto space-y-4 hide-scrollbar">
                                    {liveOrders.map((order) => (
                                        <div key={order.id} className="bg-[#222] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-colors">
                                            <div className="flex items-start justify-between mb-4">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="font-bold text-white text-lg">{order.id}</span>
                                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${getStatusColor(order.status)}`}>
                                                            {order.status}
                                                        </span>
                                                    </div>
                                                    <div className="text-sm text-gray-400 flex items-center gap-2">
                                                        <User size={14} /> {order.customer}
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="font-bold text-brand-yellow mb-1">{order.amount}</div>
                                                    <div className="text-xs text-gray-500 flex items-center gap-1 justify-end">
                                                        <Clock size={12} /> {order.time}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="bg-[#1A1A1A] rounded-xl p-3 text-sm text-gray-300 border border-white/5 mb-4">
                                                {order.items}
                                            </div>
                                            <div className="flex gap-3">
                                                {order.status === 'new' && (
                                                    <button className="flex-1 bg-brand-yellow text-brand-dark font-bold py-2.5 rounded-xl text-sm hover:bg-white transition-colors flex items-center justify-center gap-2">
                                                        <CheckCircle2 size={16} /> Accept Order
                                                    </button>
                                                )}
                                                {order.status === 'preparing' && (
                                                    <button className="flex-1 bg-green-500 text-white font-bold py-2.5 rounded-xl text-sm hover:bg-green-400 transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                                                        <ChefHat size={16} /> Mark Ready
                                                    </button>
                                                )}
                                                {order.status === 'ready' && (
                                                    <button className="w-full bg-[#1A1A1A] border border-white/10 text-gray-400 font-bold py-2.5 rounded-xl text-sm cursor-default">
                                                        Awaiting Pickup
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Table Reservations Column */}
                            <section className="bg-[#1A1A1A] border border-white/5 rounded-3xl overflow-hidden flex flex-col h-[600px] shadow-lg">
                                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-[#222]">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-400">
                                            <CalendarDays size={20} />
                                        </div>
                                        <h2 className="text-xl font-bold font-outfit text-white">Today's Bookings</h2>
                                    </div>
                                    <button className="text-sm font-bold text-blue-400 hover:underline">Manage Tables</button>
                                </div>
                                <div className="p-4 flex-1 overflow-y-auto space-y-4 hide-scrollbar">
                                    {upcomingReservations.map((res) => (
                                        <div key={res.id} className="bg-[#222] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-colors">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <div className="font-bold text-white text-lg mb-1">{res.customer}</div>
                                                    <div className="text-sm text-gray-400 flex items-center gap-3">
                                                        <span className="flex items-center gap-1.5"><User size={14} /> {res.guests} Guests</span>
                                                        <span className="flex items-center gap-1.5"><Clock size={14} /> {res.time}</span>
                                                    </div>
                                                </div>
                                                <div className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider text-center min-w-[80px] ${getStatusColor(res.status)}`}>
                                                    {res.status}
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                                                <div className="flex items-center gap-2">
                                                    <div className="text-xs text-gray-500 font-medium uppercase">Table</div>
                                                    <div className="px-2.5 py-1 bg-[#1A1A1A] border border-white/10 rounded-md font-bold text-white text-sm">
                                                        {res.table.toUpperCase()}
                                                    </div>
                                                </div>
                                                {res.status === 'confirmed' ? (
                                                    <button className="text-sm font-bold text-brand-yellow hover:text-white transition-colors bg-brand-yellow/10 hover:bg-white/10 px-4 py-1.5 rounded-lg border border-brand-yellow/20">
                                                        Mark Seated
                                                    </button>
                                                ) : res.status === 'waitlist' ? (
                                                    <button className="text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors bg-orange-500/10 hover:bg-orange-500/20 px-4 py-1.5 rounded-lg border border-orange-500/20">
                                                        Assign Table
                                                    </button>
                                                ) : (
                                                    <span className="text-sm font-bold text-green-500 px-4 py-1.5">Active</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                        </div>

                    </div>
                </div>
            </main>

            {/* Mobile Bottom Navigation (Visible only on small screens) */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#1A1A1A] border-t border-white/5 rounded-t-2xl shadow-[0_-10px_30px_rgba(0,0,0,0.5)] z-50 px-6 py-3 flex justify-between items-center pb-safe">
                <button className="flex flex-col items-center gap-1 text-brand-yellow group transition-transform active:scale-95">
                    <div className="p-1 rounded-xl bg-brand-yellow/10 group-hover:bg-brand-yellow/20 transition-colors">
                        <LayoutDashboard size={22} className="stroke-2" />
                    </div>
                    <span className="text-[10px] font-bold">Home</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-white group transition-transform active:scale-95">
                    <div className="p-1 rounded-xl group-hover:bg-white/10 transition-colors">
                        <ShoppingBag size={22} className="stroke-2" />
                    </div>
                    <span className="text-[10px] font-semibold">Orders</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-white group transition-transform active:scale-95">
                    <div className="p-1 rounded-xl group-hover:bg-white/10 transition-colors">
                        <CalendarDays size={22} className="stroke-2" />
                    </div>
                    <span className="text-[10px] font-semibold">Tables</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-white group transition-transform active:scale-95">
                    <div className="p-1 rounded-xl group-hover:bg-white/10 transition-colors">
                        <MenuIcon size={22} className="stroke-2" />
                    </div>
                    <span className="text-[10px] font-semibold">Menu</span>
                </button>
            </nav>

        </div>
    );
}
