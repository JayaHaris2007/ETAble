import React, { useState, useEffect } from 'react';
import { Utensils, Home, Calendar, User, Search, Bell, MapPin, ChevronRight, Star, Clock, Filter, ChevronDown, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import supabase from '../components/utils/supabase';
import { foodCategories, mockRestaurants, promotionalBanners } from '../components/utils/mockData';

export default function DinerDashboard() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('delivery'); // 'delivery' or 'dining'
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Fetch current session
        const fetchUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                // Determine display name (check metadata first, then fallback to email)
                const metaName = session.user.user_metadata?.full_name;
                const emailName = session.user.email ? session.user.email.split('@')[0] : 'User';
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
                const emailName = session.user.email ? session.user.email.split('@')[0] : 'User';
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

    return (
        <div className="min-h-screen bg-gray-50 flex font-inter text-gray-800">

            {/* Sidebar (Desktop) */}
            <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-100 p-6 h-screen sticky top-0 left-0 shadow-sm z-30">
                <Link to="/" className="flex items-center gap-2 font-outfit text-2xl font-extrabold tracking-tight mb-12">
                    <Utensils className="text-brand-orange" size={28} />
                    E<span className="text-brand-orange">Table</span>
                </Link>

                <nav className="flex-1 flex flex-col gap-2">
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl bg-brand-orange/10 text-brand-orange font-semibold transition-all">
                        <Home size={20} /> Home
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-all font-medium">
                        <Calendar size={20} /> Orders & Bookings
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-all font-medium">
                        <User size={20} /> Profile
                    </button>
                </nav>

                <div className="mt-auto border-t border-gray-100 pt-6">
                    <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl w-full hover:bg-red-50 text-gray-600 hover:text-red-500 transition-colors font-medium">
                        <LogOut size={20} /> Log Out
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-h-screen max-w-7xl mx-auto w-full pb-20 md:pb-8">

                {/* Top Navigation Bar */}
                <header className="bg-white sticky top-0 z-40 border-b border-gray-100 shadow-sm">
                    <div className="px-4 md:px-8 py-3 lg:py-4 flex items-center justify-between gap-4">

                        {/* Mobile Logo */}
                        <Link to="/" className="md:hidden flex items-center gap-1.5 font-outfit text-xl font-extrabold tracking-tight shrink-0">
                            <Utensils className="text-brand-orange" size={24} />
                        </Link>

                        {/* Location Selector */}
                        <div className="flex items-center gap-2 max-w-[150px] sm:max-w-xs cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors overflow-hidden">
                            <MapPin className="text-brand-orange shrink-0" size={20} />
                            <div className="flex flex-col truncate">
                                <div className="flex items-center gap-1 shrink-0">
                                    <span className="font-bold text-sm truncate">Home</span>
                                    <ChevronDown size={14} className="text-gray-500 shrink-0" />
                                </div>
                                <span className="text-xs text-gray-500 truncate">123 Culinary Ave, Food Dist...</span>
                            </div>
                        </div>

                        {/* Global Search Bar (Hidden on Mobile, prominent on Desktop) */}
                        <div className="hidden md:flex flex-1 max-w-2xl mx-6">
                            <div className="relative w-full group">
                                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-orange transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Search for restaurant, cuisine or a dish..."
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all shadow-sm font-medium"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 border-l border-gray-200 pl-3">
                                    <button className="text-gray-500 hover:text-brand-orange font-bold text-sm flex items-center gap-1 transition-colors">
                                        <Filter size={16} /> Filters
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* User Actions */}
                        <div className="flex items-center gap-3 shrink-0">
                            {user ? (
                                <>
                                    <button className="w-10 h-10 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center hover:bg-brand-orange/10 hover:text-brand-orange transition-colors relative cursor-pointer shadow-sm border border-gray-100 hidden sm:flex">
                                        <Bell size={18} />
                                        <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-brand-orange border-2 border-white"></span>
                                    </button>
                                    <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-1 pr-3 rounded-full transition-colors border border-transparent hover:border-gray-200">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-orange to-red-500 text-white flex items-center justify-center font-bold font-outfit shadow-md overflow-hidden ring-2 ring-white select-none">
                                            {user.initials}
                                        </div>
                                        <span className="font-semibold text-sm hidden lg:block max-w-[100px] truncate text-gray-700">{user.name}</span>
                                        <ChevronDown size={16} className="text-gray-400 hidden lg:block" />
                                    </div>
                                </>
                            ) : (
                                <Link to="/login" className="px-5 py-2.5 rounded-full bg-brand-orange text-white font-bold text-sm shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 whitespace-nowrap">
                                    Sign In
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Mobile Search Bar (Visible only on mobile) */}
                    <div className="md:hidden px-4 pb-4">
                        <div className="relative w-full">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Restaurant, item or more"
                                className="w-full pl-11 pr-4 py-3 bg-gray-100 border-none rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-orange/20 text-sm font-medium"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </header>

                {/* Dashboard Scrollable View */}
                <div className="flex-1 overflow-y-auto w-full">

                    {/* View Toggle (Delivery vs Dining Out) */}
                    <div className="bg-white border-b border-gray-100 sticky top-0 z-30 mb-2 sm:mb-6 shadow-sm">
                        <div className="flex gap-8 px-4 md:px-8 max-w-5xl mx-auto items-center overflow-x-auto hide-scrollbar">
                            <button
                                onClick={() => setActiveTab('delivery')}
                                className={`flex items-center gap-2 py-4 font-bold text-sm sm:text-base border-b-2 transition-colors whitespace-nowrap ${activeTab === 'delivery' ? 'border-brand-orange text-brand-orange' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
                            >
                                <div className={`p-2 rounded-full hidden sm:block ${activeTab === 'delivery' ? 'bg-brand-orange/10' : 'bg-gray-50'}`}>
                                    <Utensils size={18} />
                                </div>
                                Book Order
                            </button>
                            <button
                                onClick={() => setActiveTab('dining')}
                                className={`flex items-center gap-2 py-4 font-bold text-sm sm:text-base border-b-2 transition-colors whitespace-nowrap ${activeTab === 'dining' ? 'border-brand-orange text-brand-orange' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
                            >
                                <div className={`p-2 rounded-full hidden sm:block ${activeTab === 'dining' ? 'bg-brand-orange/10' : 'bg-gray-50'}`}>
                                    <MapPin size={18} />
                                </div>
                                Book Table
                            </button>
                        </div>
                    </div>

                    <div className="px-4 md:px-8 space-y-8 max-w-7xl pb-10">
                        {/* Promotional Banners */}
                        <section className="relative w-full group">
                            <div
                                className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-2"
                                onScroll={(e) => {
                                    const scrollLeft = e.target.scrollLeft;
                                    const width = e.target.clientWidth;
                                    const index = Math.round(scrollLeft / width);

                                    // Make sure dots exist on the element (custom property for active indicator)
                                    const section = e.target.closest('section');
                                    if (section) {
                                        const dots = section.querySelectorAll('.banner-dot');
                                        dots.forEach((dot, i) => {
                                            if (i === index) {
                                                dot.classList.add('w-6', 'bg-brand-orange');
                                                dot.classList.remove('w-2', 'bg-gray-300');
                                            } else {
                                                dot.classList.add('w-2', 'bg-gray-300');
                                                dot.classList.remove('w-6', 'bg-brand-orange');
                                            }
                                        });
                                    }
                                }}
                            >
                                {promotionalBanners.map(banner => (
                                    <div key={banner.id} className={`relative w-full sm:min-w-[400px] shrink-0 h-48 sm:h-56 md:h-64 rounded-2xl md:rounded-3xl overflow-hidden snap-start flex items-center px-6 md:px-12 bg-gradient-to-r ${banner.color}`}>
                                        <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
                                            <img src={banner.bgImage} alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="relative z-10 max-w-sm text-white space-y-2 lg:space-y-4">
                                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-outfit drop-shadow-md">{banner.title}</h2>
                                            <p className="text-base sm:text-lg font-medium opacity-90 drop-shadow-sm">{banner.subtitle}</p>
                                            <button className="mt-2 bg-white text-gray-900 px-6 py-2.5 rounded-full font-bold text-sm shadow-md hover:scale-105 transition-transform active:scale-95">
                                                Order Now
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Dot Indicators */}
                            <div className="flex justify-center gap-2 mt-4">
                                {promotionalBanners.map((_, index) => (
                                    <div
                                        key={index}
                                        className={`banner-dot h-1.5 rounded-full transition-all duration-300 ${index === 0 ? 'w-6 bg-brand-orange' : 'w-2 bg-gray-300'}`}
                                    />
                                ))}
                            </div>
                        </section>

                        {/* What's on your mind? (Categories) */}
                        <section>
                            <div className="flex items-center justify-between mb-4 md:mb-6">
                                <h3 className="text-xl md:text-2xl font-extrabold font-outfit text-gray-900">What's on your mind?</h3>
                            </div>
                            <div className="flex gap-4 sm:gap-6 overflow-x-auto hide-scrollbar pb-4 snap-x snap-mandatory">
                                {foodCategories.map((cat) => (
                                    <button key={cat.id} className="flex flex-col items-center gap-3 shrink-0 snap-start group transition-transform w-[72px] sm:w-[96px] md:w-[120px]">
                                        <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full overflow-hidden shadow-sm bg-gray-100 group-hover:shadow-md transition-shadow group-hover:ring-4 group-hover:ring-brand-orange/20 relative">
                                            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                                            <img
                                                src={cat.image}
                                                alt={cat.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                                            />
                                        </div>
                                        <span className="font-semibold text-xs sm:text-sm text-gray-700 group-hover:text-brand-orange transition-colors">{cat.name}</span>
                                    </button>
                                ))}
                            </div>
                        </section>

                        <hr className="border-gray-100 my-4 md:my-8" />

                        {/* Top Brands / Best Food List */}
                        <section>
                            <h3 className="text-xl md:text-2xl font-extrabold font-outfit text-gray-900 mb-6">Top restaurants matching your search</h3>

                            {/* Filter Chips */}
                            <div className="flex gap-3 mb-6 overflow-x-auto hide-scrollbar pb-2">
                                <button className="px-4 py-1.5 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-gray-300 hover:shadow-sm transition-all whitespace-nowrap flex items-center gap-1.5">
                                    <Filter size={14} /> Filters
                                </button>
                                <button className="px-4 py-1.5 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-gray-300 hover:shadow-sm transition-all whitespace-nowrap">
                                    Rating 4.0+
                                </button>
                                <button className="px-4 py-1.5 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-gray-300 hover:shadow-sm transition-all whitespace-nowrap">
                                    Offers
                                </button>
                                <button className="px-4 py-1.5 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-gray-300 hover:shadow-sm transition-all whitespace-nowrap">
                                    Instant Booking
                                </button>
                                <button className="px-4 py-1.5 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-gray-300 hover:shadow-sm transition-all whitespace-nowrap">
                                    Pure Veg
                                </button>
                            </div>

                            {/* Restaurant Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-x-8 sm:gap-y-10">
                                {mockRestaurants.map((restaurant) => (
                                    <Link to={`/restaurant/${restaurant.id}`} key={restaurant.id} className="group block focus:outline-none focus:ring-4 focus:ring-brand-orange/20 rounded-2xl cursor-pointer">
                                        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl mb-3 sm:mb-4 bg-gray-100 aspect-[4/3] xs:aspect-[16/9] sm:aspect-[4/3] shadow-sm transform transition duration-300 group-hover:shadow-md group-hover:-translate-y-1">
                                            <img
                                                src={restaurant.image}
                                                alt={restaurant.name}
                                                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                                            />
                                            {/* Gradient Overlay for bottom text readability */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                                            {/* Offer Tag */}
                                            {restaurant.offer && (
                                                <div className="absolute bottom-3 left-4 right-4">
                                                    <span className="text-white font-black text-lg xs:text-xl md:text-2xl drop-shadow-md truncate block uppercase font-outfit">{restaurant.offer}</span>
                                                </div>
                                            )}

                                            {/* Promoted Tag */}
                                            {restaurant.isPromoted && (
                                                <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm border border-white/10 uppercase tracking-wide">
                                                    Promoted
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex items-start justify-between gap-2 px-1">
                                            <div className="overflow-hidden">
                                                <h4 className="text-lg font-bold text-gray-900 truncate">{restaurant.name}</h4>
                                                <div className="flex items-center gap-1.5 text-sm text-gray-600 truncate mt-0.5">
                                                    <Star size={14} className="text-brand-orange fill-brand-orange shrink-0" />
                                                    <span className="font-bold text-gray-800">{restaurant.rating}</span>
                                                    <span className="text-gray-400 font-bold mx-0.5">·</span>
                                                    <Clock size={14} className="shrink-0" />
                                                    <span className="font-medium">Est. {restaurant.deliveryTime} mins</span>
                                                </div>
                                                <p className="text-sm text-gray-500 mt-1 truncate">{restaurant.tags.join(', ')}</p>
                                                <p className="text-sm text-gray-500 truncate">{restaurant.location}</p>
                                            </div>
                                            <div className="shrink-0 text-right">
                                                <span className="text-sm font-medium text-gray-500 block">{restaurant.priceForTwo} for two</span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>

                    </div>
                </div>
            </main>

            {/* Mobile Bottom Navigation (Visible only on small screens) */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 rounded-t-2xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50 px-6 py-3 flex justify-between items-center pb-safe">
                <button className="flex flex-col items-center gap-1 text-brand-orange group transition-transform active:scale-95">
                    <div className="p-1 rounded-xl bg-brand-orange/10 group-hover:bg-brand-orange/20 transition-colors">
                        <Home size={22} className="stroke-2" />
                    </div>
                    <span className="text-[10px] font-bold">Orders</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-900 group transition-transform active:scale-95">
                    <div className="p-1 rounded-xl group-hover:bg-gray-100 transition-colors">
                        <MapPin size={22} className="stroke-2" />
                    </div>
                    <span className="text-[10px] font-semibold">Tables</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-900 group transition-transform active:scale-95">
                    <div className="p-1 rounded-xl group-hover:bg-gray-100 transition-colors">
                        <Calendar size={22} className="stroke-2" />
                    </div>
                    <span className="text-[10px] font-semibold">History</span>
                </button>
                <button onClick={handleLogout} className="flex flex-col items-center gap-1 text-gray-400 hover:text-red-500 group transition-transform active:scale-95">
                    <div className="p-1 rounded-xl group-hover:bg-red-50 transition-colors">
                        <LogOut size={22} className="stroke-2" />
                    </div>
                    <span className="text-[10px] font-semibold">Logout</span>
                </button>
            </nav>

        </div>
    );
}
