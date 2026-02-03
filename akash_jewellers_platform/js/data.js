// Mock Data for Akash Jewellers Platform

const products = [
    {
        id: 1,
        inventory_id: "GLD001",
        name: "Traditional Gold Necklace",
        category: "Gold",
        weight: "20g",
        purity: "22K",
        making_charges: 5000,
        base_price: 120000,
        gst_percent: 3,
        total_price: 128750,
        image: "https://via.placeholder.com/300?text=Gold+Necklace",
        trending: true,
        stock: 5
    },
    {
        id: 2,
        inventory_id: "SLV001",
        name: "Silver Anklets",
        category: "Silver",
        weight: "50g",
        purity: "925",
        making_charges: 1000,
        base_price: 3500,
        gst_percent: 3,
        total_price: 4635,
        image: "https://via.placeholder.com/300?text=Silver+Anklets",
        trending: false,
        stock: 20
    },
    {
        id: 3,
        inventory_id: "PLT001",
        name: "Platinum Couple Rings",
        category: "Platinum",
        weight: "12g",
        purity: "950",
        making_charges: 8000,
        base_price: 60000,
        gst_percent: 3,
        total_price: 70040,
        image: "https://via.placeholder.com/300?text=Platinum+Rings",
        trending: true,
        stock: 8
    },
    {
        id: 4,
        inventory_id: "ART001",
        name: "Designer Artificial Earring",
        category: "Artificial",
        weight: "15g",
        purity: "N/A",
        making_charges: 200,
        base_price: 800,
        gst_percent: 3,
        total_price: 1030,
        image: "https://via.placeholder.com/300?text=Artificial+Earrings",
        trending: true,
        stock: 50
    },
    {
        id: 5,
        inventory_id: "GLD002",
        name: "Lightweight Gold Chain",
        category: "Gold",
        weight: "8g",
        purity: "18K",
        making_charges: 2000,
        base_price: 40000,
        gst_percent: 3,
        total_price: 43260,
        image: "https://via.placeholder.com/300?text=Gold+Chain",
        trending: true,
        stock: 12
    },
    {
        id: 6,
        inventory_id: "GLD003",
        name: "Heavy Bridal Set",
        category: "Gold",
        weight: "100g",
        purity: "22K",
        making_charges: 25000,
        base_price: 600000,
        gst_percent: 3,
        total_price: 643750,
        image: "https://via.placeholder.com/300?text=Bridal+Set",
        trending: false,
        stock: 2
    }
];

const users = [
    {
        id: 1,
        name: "Rahul Kumar",
        email: "rahul@gmail.com",
        role: "user"
    },
    {
        id: 2,
        name: "Admin",
        email: "admin@akashjewellers.com",
        role: "admin"
    }
];

const orders = [
    {
        order_id: "ORD-1001",
        customer: "Rahul Kumar",
        items: "Gold Necklace",
        amount: 128750,
        status: "Shipped",
        gps: "Lucknow Hub",
        date: "2023-10-25"
    },
    {
        order_id: "ORD-1002",
        customer: "Priya Singh",
        items: "Silver Anklets",
        amount: 4635,
        status: "Delivered",
        gps: "Renukoot, Delivered",
        date: "2023-10-20"
    },
    {
        order_id: "ORD-1003",
        customer: "Amit Sharma",
        items: "Platinum Rings",
        amount: 70040,
        status: "Processing",
        gps: "Warehouse",
        date: "2023-10-26"
    }
];

const dashboardData = {
    salesByRegion: {
        labels: ['North', 'South', 'East', 'West', 'Central'],
        data: [450000, 200000, 150000, 300000, 100000]
    },
    topProducts: {
        labels: ['Gold Necklace', 'Platinum Ring', 'Silver Anklet', 'Gold Chain'],
        data: [50, 35, 80, 45] // Units sold
    },
    salesTrend: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        data: [120000, 190000, 300000, 500000, 200000, 450000]
    }
};

// Exporting mock data to global scope for simplicity in this frontend-only demo
window.mockData = {
    products,
    users,
    orders,
    dashboardData
};
