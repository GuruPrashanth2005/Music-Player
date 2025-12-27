/**
 * ui.js
 * Handles view switching, DOM generation, and UI interactions.
 */

const ui = {
    authContainer: document.getElementById('auth-container'),
    appContainer: document.getElementById('app-container'),
    contentArea: document.getElementById('content-area'),
    playerBar: document.getElementById('player-bar'),

    init() {
        const user = auth.getCurrentUser();
        if (user) {
            this.showApp(user);
        } else {
            this.showAuth();
        }

        // Attach Global Event Listeners for Nav
        this.setupNavigation();
    },

    showAuth() {
        this.authContainer.classList.remove('hidden');
        this.appContainer.classList.remove('opacity-100', 'pointer-events-auto');
        this.appContainer.classList.add('opacity-0', 'pointer-events-none');

        // Reset transform on player bar
        this.playerBar.classList.add('translate-y-full');

        this.renderLogin();
    },

    showApp(user) {
        this.authContainer.classList.add('hidden');
        this.appContainer.classList.remove('opacity-0', 'pointer-events-none');
        this.appContainer.classList.add('opacity-100', 'pointer-events-auto');

        // Show player bar setup
        const playerBar = document.getElementById('player-bar');
        const trigger = document.getElementById('hover-trigger');

        // Initial intro animation
        setTimeout(() => {
            // By default kept hidden as per "cursor touches bottom it need to come up"
            // But we might want to show it briefly to let them know it exists?
            // user request: "if cursor touches bottom it need to come up". 
            // We'll trust the CSS hover-trigger logic, but we need JS to coordinate if strictly 'trigger' is touched.
            // Actually, CSS hover on #player-bar handles it IF the bar is reachable.
            // Strategy: Trigger zone brings it up.
        }, 500);

        // Interaction Logic
        trigger.addEventListener('mouseenter', () => {
            playerBar.classList.remove('translate-y-[120%]');
            playerBar.classList.add('translate-y-0');
        });

        playerBar.addEventListener('mouseleave', () => {
            // Delay hiding to allow interaction
            setTimeout(() => {
                if (!playerBar.matches(':hover') && !trigger.matches(':hover')) {
                    playerBar.classList.add('translate-y-[120%]');
                    playerBar.classList.remove('translate-y-0');
                }
            }, 1000);
        });

        // Also if we leave the trigger without entering the bar?
        trigger.addEventListener('mouseleave', () => {
            setTimeout(() => {
                if (!playerBar.matches(':hover')) {
                    playerBar.classList.add('translate-y-[120%]');
                    playerBar.classList.remove('translate-y-0');
                }
            }, 300);
        });


        // Update Sidebar User Info
        document.getElementById('username-display').innerText = user.name;

        // Load Home
        this.renderHome();

        // Init Player with global song list if not already set
        if (player.queue.length === 0) {
            player.init(songs);
        }
    },

    renderLogin() {
        this.authContainer.innerHTML = `
            <div class="bg-black/80 p-8 rounded-2xl w-full max-w-md border border-white/10 shadow-2xl backdrop-blur-xl animate-fade-in relative overflow-hidden">
                <div class="absolute inset-0 bg-auth-pattern z-0 pointer-events-none"></div>
                <div class="relative z-10 text-center">
                    <ion-icon name="musical-notes" class="text-5xl text-brand-accent mb-4"></ion-icon>
                    <h2 class="text-3xl font-bold mb-2">Welcome Back</h2>
                    <p class="text-gray-400 mb-8">Login to continue your vibe.</p>
                    
                    <form id="login-form" class="space-y-4 text-left">
                        <div>
                            <label class="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Email</label>
                            <input type="email" id="email" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white/10 transition" placeholder="name@example.com" required>
                        </div>
                        <div>
                            <label class="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Password</label>
                            <input type="password" id="password" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white/10 transition" placeholder="••••••••" required>
                        </div>
                        <button type="submit" class="w-full bg-brand-accent text-black font-bold py-3 rounded-full hover:scale-105 transition transform active:scale-95 shadow-[0_0_20px_rgba(29,185,84,0.3)]">
                            LOG IN
                        </button>
                    </form>

                    <div class="mt-6 flex flex-col gap-3">
                        <button id="guest-btn" class="text-sm text-gray-400 hover:text-white transition">Continue as Guest</button>
                        <p class="text-sm text-gray-500">Don't have an account? <a href="#" id="switch-signup" class="text-brand-accent hover:underline">Sign up</a></p>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.email.value;
            const password = e.target.password.value;
            const res = auth.login(email, password);
            if (res.success) {
                this.showApp(res.user);
            } else {
                alert(res.message);
            }
        });

        document.getElementById('switch-signup').addEventListener('click', (e) => {
            e.preventDefault();
            this.renderSignup();
        });

        document.getElementById('guest-btn').addEventListener('click', () => {
            const res = auth.loginAsGuest();
            this.showApp(res.user);
        });
    },

    renderSignup() {
        this.authContainer.innerHTML = `
            <div class="bg-black/80 p-8 rounded-2xl w-full max-w-md border border-white/10 shadow-2xl backdrop-blur-xl animate-fade-in relative overflow-hidden">
                <div class="absolute inset-0 bg-auth-pattern z-0 pointer-events-none"></div>
                <div class="relative z-10 text-center">
                    <h2 class="text-3xl font-bold mb-2">Create Account</h2>
                    <p class="text-gray-400 mb-8">Join the community.</p>
                    
                    <form id="signup-form" class="space-y-4 text-left">
                         <div>
                            <label class="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Name</label>
                            <input type="text" id="name" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white/10 transition" placeholder="Your Name" required>
                        </div>
                        <div>
                            <label class="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Email</label>
                            <input type="email" id="email" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white/10 transition" placeholder="name@example.com" required>
                        </div>
                        <div>
                            <label class="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Password</label>
                            <input type="password" id="password" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white/10 transition" placeholder="Create a password" required>
                        </div>
                        <button type="submit" class="w-full bg-brand-accent text-black font-bold py-3 rounded-full hover:scale-105 transition transform active:scale-95 shadow-[0_0_20px_rgba(29,185,84,0.3)]">
                            SIGN UP
                        </button>
                    </form>

                     <p class="mt-6 text-sm text-gray-500">Already have an account? <a href="#" id="switch-login" class="text-brand-accent hover:underline">Log in</a></p>
                </div>
            </div>
        `;

        document.getElementById('signup-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.email.value;
            const password = e.target.password.value;
            const name = e.target.name.value;
            const res = auth.signup(email, password, name);
            if (res.success) {
                const updatedUser = auth.login(email, password); // Auto login
                this.showApp(updatedUser.user);
            } else {
                alert(res.message);
            }
        });

        document.getElementById('switch-login').addEventListener('click', (e) => {
            e.preventDefault();
            this.renderLogin();
        });
    },

    renderHome() {
        // Hero Section (Featured)
        const featured = songs[0]; // Example: First song is featured

        let html = `
            <div class="bg-gradient-to-r from-purple-800/80 to-blue-900/80 rounded-xl p-8 mb-8 flex flex-col md:flex-row items-center gap-8 shadow-2xl transition hover:shadow-purple-500/20 group">
                <img src="${featured.cover}" class="w-48 h-48 shadow-lg rounded-md object-cover transform group-hover:scale-105 transition duration-500">
                <div class="flex-1 text-center md:text-left">
                    <span class="text-xs font-bold tracking-wider uppercase bg-white/20 px-2 py-1 rounded text-white mb-2 inline-block">Trending Now</span>
                    <h1 class="text-4xl md:text-6xl font-bold mb-4 leading-tight">${featured.title}</h1>
                    <p class="text-xl text-gray-200 mb-6">${featured.artist} • ${featured.movie}</p>
                    <button onclick="player.playSongById(${featured.id})" class="bg-brand-accent text-black font-bold px-8 py-3 rounded-full hover:scale-105 transition shadow-[0_0_20px_rgba(29,185,84,0.4)] flex items-center gap-2 mx-auto md:mx-0">
                        <ion-icon name="play-circle" class="text-2xl"></ion-icon> PLAY NOW
                    </button>
                </div>
            </div>
            
            <!-- Filters -->
            <div class="flex gap-4 mb-8 overflow-x-auto pb-4 scrollbar-hide">
                <button class="filter-chip bg-white text-black px-4 py-2 rounded-full text-sm font-semibold transition active" data-filter="all">All</button>
                <button class="filter-chip bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm font-semibold transition whitespace-nowrap" data-filter="mood" data-value="Melody">Melody</button>
                <button class="filter-chip bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm font-semibold transition whitespace-nowrap" data-filter="mood" data-value="Mass">Mass</button>
                <button class="filter-chip bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm font-semibold transition whitespace-nowrap" data-filter="mood" data-value="Love">Love</button>
                <button class="filter-chip bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm font-semibold transition whitespace-nowrap" data-filter="director" data-value="Anirudh">Anirudh</button>
                <button class="filter-chip bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm font-semibold transition whitespace-nowrap" data-filter="director" data-value="ARR">A.R. Rahman</button>
            </div>

            <!-- Song Grid -->
            <h3 class="text-2xl font-bold mb-6">Top Hits</h3>
            <div id="songs-grid" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                <!-- Songs injected here -->
            </div>
        `;

        this.contentArea.innerHTML = html;
        this.renderSongs(songs); // Initial render all
        this.attachFilterListeners();
    },

    renderSongs(songList, titleOverride = null) {
        const grid = document.getElementById('songs-grid');
        if (!grid) {
            if (titleOverride) {
                this.contentArea.innerHTML = `<h3 class="text-2xl font-bold mb-6">${titleOverride}</h3><div id="songs-grid" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"></div>`;
            }
        }

        const targetGrid = document.getElementById('songs-grid');
        targetGrid.innerHTML = '';

        if (songList.length === 0) {
            targetGrid.innerHTML = `<p class="text-gray-400 col-span-full text-center py-10">No songs found.</p>`;
            return;
        }

        songList.forEach(song => {
            const card = document.createElement('div');
            card.className = "bg-white/5 hover:bg-white/10 p-4 rounded-xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer relative hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-transparent hover:border-white/5";
            card.innerHTML = `
                <div class="relative mb-4 overflow-hidden rounded-lg shadow-lg">
                    <img src="${song.cover}" class="w-full aspect-square object-cover transform transition duration-500 group-hover:scale-110" loading="lazy">
                    <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center backdrop-blur-[2px]">
                         <button class="play-btn bg-brand-accent text-brand-dark rounded-full w-12 h-12 flex items-center justify-center transform translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300 shadow-[0_0_20px_rgba(29,185,84,0.6)] hover:scale-110 active:scale-95">
                            <ion-icon name="play" class="pl-1 text-2xl"></ion-icon>
                        </button>
                    </div>
                </div>
                <h4 class="font-bold truncate text-white mb-1" title="${song.title}">${song.title}</h4>
                <p class="text-xs text-gray-400 truncate font-medium group-hover:text-brand-secondary transition">${song.artist}</p>
                <p class="text-[10px] text-gray-600 truncate mt-1">${song.movie}</p>
            `;

            // Play Click
            card.querySelector('.play-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                player.queue = songList; // Update context
                player.playSongById(song.id);
            });

            // Card Click (also play)
            card.addEventListener('click', () => {
                player.queue = songList;
                player.playSongById(song.id);
            });

            targetGrid.appendChild(card);
        });
    },

    attachFilterListeners() {
        const chips = document.querySelectorAll('.filter-chip');
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                chips.forEach(c => {
                    c.classList.remove('bg-white', 'text-black', 'active');
                    c.classList.add('bg-white/10', 'hover:bg-white/20');
                });
                chip.classList.remove('bg-white/10', 'hover:bg-white/20');
                chip.classList.add('bg-white', 'text-black', 'active');

                const filterType = chip.dataset.filter;
                const value = chip.dataset.value;

                if (filterType === 'all') {
                    this.renderSongs(songs);
                } else {
                    const filtered = songs.filter(s => s[filterType] && s[filterType].includes(value));
                    this.renderSongs(filtered);
                }
            });
        });
    },

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navItems.forEach(n => n.classList.remove('active', 'bg-white/10', 'text-white'));
                item.classList.add('active', 'bg-white/10', 'text-white');
                item.classList.remove('text-brand-secondary');

                const id = item.id;
                if (id === 'nav-home') {
                    this.renderHome();
                } else if (id === 'nav-favorites') {
                    const user = auth.getCurrentUser();
                    if (!user || user.isGuest) {
                        this.contentArea.innerHTML = `<div class="flex flex-col items-center justify-center h-64 text-center">
                            <ion-icon name="heart-dislike-outline" class="text-6xl text-gray-600 mb-4"></ion-icon>
                            <h2 class="text-2xl font-bold mb-2">Login Required</h2>
                            <p class="text-gray-400">Please login to view your favorites.</p>
                        </div>`;
                    } else {
                        const favs = user.favorites || [];
                        this.renderSongs(favs, "Your Favorites");
                    }
                } else if (id === 'nav-search') {
                    this.renderSearch();
                }
            });
        });

        document.getElementById('logout-btn').addEventListener('click', () => auth.logout());

        document.getElementById('play-pause-btn').addEventListener('click', () => player.togglePlay());
        document.getElementById('next-btn').addEventListener('click', () => player.next());
        document.getElementById('prev-btn').addEventListener('click', () => player.prev());

        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        mobileMenuBtn.addEventListener('click', () => {
            const sidebar = document.querySelector('aside');
            sidebar.classList.toggle('hidden');
            sidebar.classList.toggle('absolute');
            sidebar.classList.toggle('z-50');
            sidebar.classList.toggle('h-full');
        });

        document.getElementById('like-btn').addEventListener('click', () => player.toggleLike());
    },

    renderSearch() {
        this.contentArea.innerHTML = `
            <div class="max-w-xl mx-auto mb-10">
                <div class="relative">
                    <ion-icon name="search-outline" class="absolute left-4 top-3.5 text-2xl text-gray-400"></ion-icon>
                    <input type="text" id="search-input" class="w-full bg-white/10 border border-white/10 rounded-full pl-12 pr-6 py-3 text-lg focus:outline-none focus:bg-white/20 transition placeholder-gray-400" placeholder="What do you want to listen to?" autofocus>
                </div>
            </div>
            <div id="search-results">
                <div class="text-center text-gray-500 mt-20">
                    <ion-icon name="musical-notes-outline" class="text-6xl mb-4 opacity-50"></ion-icon>
                    <p>Search for songs, artists, or movies</p>
                </div>
            </div>
        `;

        const input = document.getElementById('search-input');
        const resultsContainer = document.getElementById('search-results');

        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            if (!query) {
                resultsContainer.innerHTML = `
                <div class="text-center text-gray-500 mt-20">
                    <ion-icon name="musical-notes-outline" class="text-6xl mb-4 opacity-50"></ion-icon>
                    <p>Search for songs, artists, or movies</p>
                </div>`;
                return;
            }

            const results = songs.filter(s =>
                s.title.toLowerCase().includes(query) ||
                s.movie.toLowerCase().includes(query) ||
                s.artist.toLowerCase().includes(query)
            );

            if (results.length === 0) {
                resultsContainer.innerHTML = `<p class="text-center text-gray-400 mt-10">No matches found for "${query}"</p>`;
            } else {
                resultsContainer.innerHTML = `<div id="songs-grid" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"></div>`;
                this.renderSongs(results);
            }
        });
    },

    highlightActiveSong(id) {
        const titles = document.querySelectorAll('h4');
        titles.forEach(t => {
            t.classList.remove('text-brand-accent');
            t.classList.add('text-white');
        });
    }
};
