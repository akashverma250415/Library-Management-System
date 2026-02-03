// Dashboard Logic for Akash Jewellers

document.addEventListener('DOMContentLoaded', () => {
    // Access mock data
    const { dashboardData, orders } = window.mockData;

    // --- Charts Initialization ---

    // 1. Sales by Region (Donut/Pie Chart)
    const ctxRegion = document.getElementById('regionChart').getContext('2d');
    new Chart(ctxRegion, {
        type: 'doughnut',
        data: {
            labels: dashboardData.salesByRegion.labels,
            datasets: [{
                data: dashboardData.salesByRegion.data,
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' },
                title: { display: true, text: 'Total Sales by Region' }
            }
        }
    });

    // 2. Top Selling Products (Bar/Histogram)
    const ctxProducts = document.getElementById('productsChart').getContext('2d');
    new Chart(ctxProducts, {
        type: 'bar',
        data: {
            labels: dashboardData.topProducts.labels,
            datasets: [{
                label: 'Units Sold',
                data: dashboardData.topProducts.data,
                backgroundColor: '#d4af37' // Gold color
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Top Buying Products' }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    // 3. Sales Trend (Line Chart)
    const ctxTrend = document.getElementById('trendChart').getContext('2d');
    new Chart(ctxTrend, {
        type: 'line',
        data: {
            labels: dashboardData.salesTrend.labels,
            datasets: [{
                label: 'Monthly Sales (₹)',
                data: dashboardData.salesTrend.data,
                borderColor: '#4BC0C0',
                tension: 0.1,
                fill: false
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Sales Trendline' }
            }
        }
    });

    // --- Order Tracking Table ---
    const orderTableBody = document.getElementById('order-table-body');
    const statusFilter = document.getElementById('status-filter');

    const renderOrders = (filterStatus = 'All') => {
        orderTableBody.innerHTML = '';
        orders.forEach(order => {
            if (filterStatus !== 'All' && order.status !== filterStatus) return;

            const row = document.createElement('tr');
            row.className = "hover:bg-gray-50 border-b";

            // GPS Visual Indicator
            let gpsColor = 'text-gray-400';
            if(order.status === 'Delivered') gpsColor = 'text-green-500';
            else if(order.status === 'Shipped') gpsColor = 'text-blue-500';
            else if(order.status === 'Processing') gpsColor = 'text-yellow-500';

            row.innerHTML = `
                <td class="py-3 px-4 font-medium text-gray-900">${order.order_id}</td>
                <td class="py-3 px-4 text-gray-600">${order.customer}</td>
                <td class="py-3 px-4 text-gray-600">${order.items}</td>
                <td class="py-3 px-4 text-gray-900 font-semibold">₹${order.amount.toLocaleString()}</td>
                <td class="py-3 px-4">
                    <span class="px-2 py-1 rounded text-xs font-semibold
                        ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}">
                        ${order.status}
                    </span>
                </td>
                <td class="py-3 px-4 text-gray-600">
                    <i class="fas fa-map-marker-alt ${gpsColor} mr-1"></i> ${order.gps}
                </td>
                <td class="py-3 px-4 text-gray-500 text-sm">${order.date}</td>
            `;
            orderTableBody.appendChild(row);
        });
    };

    renderOrders();

    if(statusFilter) {
        statusFilter.addEventListener('change', (e) => {
            renderOrders(e.target.value);
        });
    }
});
