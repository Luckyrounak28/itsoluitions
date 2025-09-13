// Portfolio filtering and animations

document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    // Initialize portfolio filtering
    function initPortfolioFiltering() {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filterValue = this.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => {
                    btn.classList.remove('active', 'bg-primary', 'text-white');
                    btn.classList.add('bg-gray-200', 'text-gray-700');
                });
                
                this.classList.remove('bg-gray-200', 'text-gray-700');
                this.classList.add('active', 'bg-primary', 'text-white');

                // Filter portfolio items
                filterPortfolioItems(filterValue);
            });
        });
    }

    function filterPortfolioItems(filterValue) {
        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.classList.contains(filterValue)) {
                item.style.display = 'block';
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                
                // Animate in
                setTimeout(() => {
                    item.style.transition = 'all 0.3s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 100);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    }

    // Portfolio item hover effects
    function initPortfolioHoverEffects() {
        portfolioItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            });

            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            });
        });
    }

    // Load more functionality
    function initLoadMore() {
        const loadMoreBtn = document.querySelector('.load-more-btn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', function() {
                // Simulate loading more projects
                this.innerHTML = '<span class="loading"></span> Loading...';
                this.disabled = true;

                setTimeout(() => {
                    // Add more portfolio items here
                    this.innerHTML = 'Load More Projects';
                    this.disabled = false;
                    
                    // If no more items to load, hide the button
                    // this.style.display = 'none';
                }, 2000);
            });
        }
    }

    // Portfolio modal functionality
    function initPortfolioModal() {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 hidden';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-4xl max-h-full overflow-y-auto m-4">
                <div class="p-8">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="text-2xl font-bold" id="modal-title"></h3>
                        <button class="text-gray-500 hover:text-gray-700 text-2xl" onclick="closePortfolioModal()">×</button>
                    </div>
                    <div id="modal-content"></div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Add click handlers to "View Details" buttons
        document.querySelectorAll('.portfolio-item button').forEach(button => {
            button.addEventListener('click', function() {
                const portfolioItem = this.closest('.portfolio-item');
                const title = portfolioItem.querySelector('h3').textContent;
                const description = portfolioItem.querySelector('p').textContent;
                const tags = Array.from(portfolioItem.querySelectorAll('.px-3')).map(tag => tag.textContent);

                openPortfolioModal(title, description, tags);
            });
        });
    }

    function openPortfolioModal(title, description, tags) {
        const modal = document.querySelector('.fixed.inset-0');
        const modalTitle = document.getElementById('modal-title');
        const modalContent = document.getElementById('modal-content');

        modalTitle.textContent = title;
        modalContent.innerHTML = `
            <div class="mb-6">
                <div class="h-64 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                    <span class="text-gray-500">Project Screenshots</span>
                </div>
            </div>
            <div class="mb-6">
                <h4 class="text-lg font-semibold mb-3">Project Description</h4>
                <p class="text-gray-600 leading-relaxed">${description}</p>
            </div>
            <div class="mb-6">
                <h4 class="text-lg font-semibold mb-3">Technologies Used</h4>
                <div class="flex flex-wrap gap-2">
                    ${tags.map(tag => `<span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="mb-6">
                <h4 class="text-lg font-semibold mb-3">Project Features</h4>
                <ul class="list-disc list-inside text-gray-600 space-y-1">
                    <li>Responsive design across all devices</li>
                    <li>Modern user interface and experience</li>
                    <li>Optimized performance and loading speed</li>
                    <li>SEO-friendly architecture</li>
                    <li>Secure coding practices</li>
                </ul>
            </div>
            <div class="flex space-x-4">
                <button class="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    View Live Site
                </button>
                <button class="border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-white transition-colors">
                    View Source Code
                </button>
            </div>
        `;

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    window.closePortfolioModal = function() {
        const modal = document.querySelector('.fixed.inset-0');
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    };

    // Portfolio search functionality
    function initPortfolioSearch() {
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Search projects...';
        searchInput.className = 'w-full max-w-md mx-auto px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent';
        
        // Insert search input before filters
        const filtersSection = document.getElementById('portfolio-filters');
        if (filtersSection) {
            const searchContainer = document.createElement('div');
            searchContainer.className = 'text-center mb-8';
            searchContainer.appendChild(searchInput);
            filtersSection.parentNode.insertBefore(searchContainer, filtersSection);

            // Add search functionality
            searchInput.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase();
                portfolioItems.forEach(item => {
                    const title = item.querySelector('h3').textContent.toLowerCase();
                    const description = item.querySelector('p').textContent.toLowerCase();
                    const tags = Array.from(item.querySelectorAll('.px-3')).map(tag => tag.textContent.toLowerCase());
                    
                    const matches = title.includes(searchTerm) || 
                                  description.includes(searchTerm) || 
                                  tags.some(tag => tag.includes(searchTerm));

                    if (matches) {
                        item.style.display = 'block';
                        item.style.opacity = '1';
                    } else {
                        item.style.display = 'none';
                        item.style.opacity = '0';
                    }
                });
            });
        }
    }

    // Portfolio statistics counter
    function initPortfolioStats() {
        const statsCounters = document.querySelectorAll('.text-4xl, .text-5xl');
        
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px 0px -50px 0px'
        };

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    animateCounter(entry.target);
                }
            });
        }, observerOptions);

        statsCounters.forEach(counter => {
            statsObserver.observe(counter);
        });
    }

    function animateCounter(element) {
        const text = element.textContent;
        const number = parseInt(text);
        const suffix = text.replace(number.toString(), '');
        
        if (isNaN(number)) return;

        let currentNumber = 0;
        const increment = number / 50;
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= number) {
                element.textContent = number + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(currentNumber) + suffix;
            }
        }, 30);
    }

    // Initialize all portfolio functionality
    initPortfolioFiltering();
    initPortfolioHoverEffects();
    initLoadMore();
    initPortfolioModal();
    initPortfolioSearch();
    initPortfolioStats();

    // Lazy loading for portfolio images
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('.portfolio-item img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });

    // Portfolio sharing functionality
    function initPortfolioSharing() {
        portfolioItems.forEach(item => {
            const shareButton = document.createElement('button');
            shareButton.innerHTML = '📤';
            shareButton.className = 'absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100';
            shareButton.onclick = function() {
                const title = item.querySelector('h3').textContent;
                const url = window.location.href;
                
                if (navigator.share) {
                    navigator.share({
                        title: title,
                        text: `Check out this project: ${title}`,
                        url: url
                    });
                } else {
                    // Fallback for browsers that don't support Web Share API
                    navigator.clipboard.writeText(url).then(() => {
                        alert('Project link copied to clipboard!');
                    });
                }
            };
            
            item.style.position = 'relative';
            item.classList.add('group');
            item.appendChild(shareButton);
        });
    }

    initPortfolioSharing();
});