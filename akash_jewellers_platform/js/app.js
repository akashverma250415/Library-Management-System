// Main Logic for Akash Jewellers

document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('product-grid');
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const priceSort = document.getElementById('price-sort');
    const cartCount = document.getElementById('cart-count');
    const chatWidget = document.getElementById('chat-widget');
    const chatToggle = document.getElementById('chat-toggle');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const fileUpload = document.getElementById('file-upload');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    let allProducts = window.mockData.products;

    // Update Cart Count
    const updateCartCount = () => {
        if(cartCount) cartCount.innerText = cart.length;
    };
    updateCartCount();

    // Render Products
    const renderProducts = (products) => {
        if (!productGrid) return;
        productGrid.innerHTML = '';
        if (products.length === 0) {
            productGrid.innerHTML = '<p class="col-span-full text-center text-gray-500">No products found.</p>';
            return;
        }

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300';
            card.innerHTML = `
                <div class="relative">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
                    ${product.trending ? '<span class="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">Trending</span>' : ''}
                    <button class="wishlist-btn absolute top-2 right-2 text-gray-400 hover:text-red-500" data-id="${product.id}">
                        <i class="fas fa-heart ${wishlist.includes(product.id) ? 'text-red-500' : ''}"></i>
                    </button>
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-semibold text-gray-800">${product.name}</h3>
                    <div class="flex justify-between items-center mt-2">
                        <span class="text-gray-600 text-sm">${product.weight} | ${product.purity}</span>
                        <span class="text-purple-600 font-bold">₹${product.total_price.toLocaleString()}</span>
                    </div>
                    <p class="text-xs text-gray-500 mt-1">Includes Making Charges + GST</p>
                    <div class="mt-4 flex gap-2">
                        <button class="add-cart-btn flex-1 bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600 transition" data-id="${product.id}" ${product.stock === 0 ? 'disabled class="bg-gray-400 cursor-not-allowed"' : ''}>
                            ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });

        // Attach Event Listeners
        document.querySelectorAll('.add-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                addToCart(id);
            });
        });

        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.closest('button').dataset.id);
                toggleWishlist(id);
                renderProducts(products); // Re-render to update heart icon
            });
        });
    };

    // Add to Cart
    const addToCart = (id) => {
        if (cart.length >= 5) {
            alert('You can only add a maximum of 5 items to the cart.');
            return;
        }
        const product = allProducts.find(p => p.id === id);
        if (product) {
            cart.push(product);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            alert(`${product.name} added to cart!`);
        }
    };

    // Toggle Wishlist
    const toggleWishlist = (id) => {
        if (wishlist.includes(id)) {
            wishlist = wishlist.filter(item => item !== id);
        } else {
            wishlist.push(id);
        }
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    };

    // Filters & Sort
    const applyFilters = () => {
        let filtered = [...allProducts];
        const term = searchInput ? searchInput.value.toLowerCase() : '';
        const category = categoryFilter ? categoryFilter.value : 'all';
        const sort = priceSort ? priceSort.value : 'default';

        if (term) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(term));
        }

        if (category !== 'all') {
            filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
        }

        if (sort === 'low-high') {
            filtered.sort((a, b) => a.total_price - b.total_price);
        } else if (sort === 'high-low') {
            filtered.sort((a, b) => b.total_price - a.total_price);
        }

        renderProducts(filtered);
    };

    if(searchInput) searchInput.addEventListener('input', applyFilters);
    if(categoryFilter) categoryFilter.addEventListener('change', applyFilters);
    if(priceSort) priceSort.addEventListener('change', applyFilters);

    // Initial Render
    renderProducts(allProducts);

    // Chat Widget Logic
    if (chatToggle) {
        chatToggle.addEventListener('click', () => {
            chatWidget.classList.toggle('hidden');
        });
    }

    const addMessage = (text, sender, isFile = false) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `p-2 rounded my-1 text-sm max-w-[80%] ${sender === 'user' ? 'bg-blue-100 self-end ml-auto' : 'bg-gray-100 self-start'}`;

        if (isFile) {
             msgDiv.innerHTML = `File uploaded: <strong>${text}</strong>`;
        } else {
            msgDiv.innerText = text;
        }

        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const handleChat = () => {
        const text = chatInput.value.trim();
        const file = fileUpload.files[0];

        if (!text && !file) return;

        if (text) {
            addMessage(text, 'user');
            chatInput.value = '';

            // AI Response Simulation
            setTimeout(() => {
                let response = "Thank you for contacting Akash Jewellers! Our AI agent is analyzing your query.";
                if (text.toLowerCase().includes('price')) response = "Our prices are transparent: Base Price + Making Charges + 3% GST.";
                if (text.toLowerCase().includes('gold')) response = "We have the latest 22K and 24K gold designs. Check out our 'Trending' section!";
                if (text.toLowerCase().includes('warranty')) response = "All our jewellery comes with a 100% Product Warranty.";
                addMessage(response, 'ai');
            }, 1000);
        }

        if (file) {
            addMessage(file.name, 'user', true);
            fileUpload.value = ''; // Reset file input
            setTimeout(() => {
                addMessage("I've received your file. Our design team will review it shortly.", 'ai');
            }, 1200);
        }
    };

    if(sendBtn) sendBtn.addEventListener('click', handleChat);
    if(chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleChat();
        });
    }

    // Endless Scroll Simulation (Simple append duplicate data)
    window.addEventListener('scroll', () => {
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
            // In a real app, this would fetch page 2, 3...
            // console.log("End reached - load more logic would go here");
        }
    });
});
