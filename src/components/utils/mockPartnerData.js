export const partnerMetrics = [
    {
        id: 'revenue',
        label: "Today's Revenue",
        value: '₹45,230',
        trend: '+12%',
        trendIsPositive: true,
    },
    {
        id: 'orders',
        label: 'Total Orders',
        value: '84',
        trend: '+5%',
        trendIsPositive: true,
    },
    {
        id: 'occupancy',
        label: 'Table Occupancy',
        value: '75%',
        trend: '-2%',
        trendIsPositive: false,
    },
    {
        id: 'rating',
        label: 'Avg Rating Today',
        value: '4.8',
        trend: '+0.2',
        trendIsPositive: true,
    }
];

export const liveOrders = [
    {
        id: '#ORD-9843',
        customer: 'Rahul M.',
        items: '2x Margherita Pizza, 1x Garlic Bread',
        amount: '₹850',
        time: '2 mins ago',
        status: 'preparing' // new, preparing, ready
    },
    {
        id: '#ORD-9842',
        customer: 'Sneha P.',
        items: '1x Veg Burger Combo, 1x Coke',
        amount: '₹450',
        time: '8 mins ago',
        status: 'ready'
    },
    {
        id: '#ORD-9844',
        customer: 'Arun K.',
        items: '1x Chicken Biryani, 1x Raita',
        amount: '₹320',
        time: 'Just now',
        status: 'new'
    }
];

export const upcomingReservations = [
    {
        id: 'RES-01',
        customer: 'Vikas Jain',
        guests: 4,
        time: '19:00',
        table: 'T-12',
        status: 'confirmed'
    },
    {
        id: 'RES-02',
        customer: 'Anita Desai',
        guests: 2,
        time: '19:30',
        table: 'T-04',
        status: 'seated'
    },
    {
        id: 'RES-03',
        customer: 'Priya Sharma',
        guests: 6,
        time: '20:15',
        table: 'pending',
        status: 'waitlist'
    }
];
