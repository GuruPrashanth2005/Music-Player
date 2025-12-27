/**
 * player.js
 * Controls audio playback and player UI updates.
 */

const player = {
    audio: document.getElementById('audio-player'),
    isPlaying: false,
    currentSong: null,
    queue: [], // List of songs currently active
    currentIndex: 0,
    audioContext: null,
    analyser: null,
    source: null,
    canvas: null,
    ctx: null,

    init(songList) {
        this.queue = songList;
        // Event Listeners for Audio Element
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => this.next());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('play', () => this.initComponentVisualizer());


        // Progress Bar Click
        document.getElementById('progress-container').addEventListener('click', (e) => this.seek(e));

        // Volume Change
        document.getElementById('volume-slider').addEventListener('input', (e) => this.setVolume(e.target.value));

        // Initial setup - default first song but don't play
        if (this.queue.length > 0) {
            this.loadSong(this.queue[0], false);
        }
    },

    loadSong(song, autoPlay = true) {
        this.currentSong = song;
        // Check for placeholder logic or real path
        this.audio.src = song.src;

        // Update UI
        document.getElementById('player-title').innerText = song.title;
        document.getElementById('player-artist').innerText = song.artist;
        document.getElementById('player-img').src = song.cover;

        // Update Active State in UI (visual highlight) if any list is rendered
        ui.highlightActiveSong(song.id);
        ui.updateLikeButton(song.id);

        if (autoPlay) {
            this.play();
        } else {
            // Update duration immediately (might not be accurate until metadata loads, but helper)
            this.isPlaying = false;
            this.updatePlayBtn();
        }

        // Add to history
        this.addToHistory(song);
    },

    play() {
        // Handle error if file doesn't exist
        const playPromise = this.audio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.isPlaying = true;
                this.updatePlayBtn();
            }).catch(error => {
                console.error("Playback failed (likely file missing):", error);

                // Demo fallback notice
                if (error.name === 'NotSupportedError' || error.name === 'NotAllowedError') {
                    // Could notify user via toast, but keeping it simple
                    // console.log("Please ensure audio files are in assets/audio/");
                }
            });
        }
    },

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.updatePlayBtn();
    },

    togglePlay() {
        if (this.isPlaying) this.pause();
        else this.play();
    },

    next() {
        if (this.currentIndex < this.queue.length - 1) {
            this.currentIndex++;
        } else {
            this.currentIndex = 0; // Loop back to start
        }
        this.loadSong(this.queue[this.currentIndex]);
    },

    prev() {
        if (this.audio.currentTime > 3) {
            this.audio.currentTime = 0;
            return;
        }

        if (this.currentIndex > 0) {
            this.currentIndex--;
        } else {
            this.currentIndex = this.queue.length - 1; // Loop to end
        }
        this.loadSong(this.queue[this.currentIndex]);
    },

    seek(e) {
        const container = document.getElementById('progress-container');
        const width = container.clientWidth;
        const clickX = e.offsetX;
        const duration = this.audio.duration;

        this.audio.currentTime = (clickX / width) * duration;
    },

    setVolume(value) {
        this.audio.volume = value;
    },

    updateProgress() {
        if (!this.audio.duration) return;

        const current = this.audio.currentTime;
        const duration = this.audio.duration;
        const percent = (current / duration) * 100;

        document.getElementById('progress-bar').style.width = `${percent}%`;
        document.getElementById('current-time').innerText = this.formatTime(current);
    },

    updateDuration() {
        document.getElementById('total-duration').innerText = this.formatTime(this.audio.duration);
    },

    formatTime(seconds) {
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min}:${sec < 10 ? '0' + sec : sec}`;
    },

    updatePlayBtn() {
        const btn = document.getElementById('play-pause-btn');
        btn.innerHTML = this.isPlaying
            ? '<ion-icon name="pause" class="text-xl"></ion-icon>'
            : '<ion-icon name="play" class="text-xl pl-0.5"></ion-icon>';
    },

    playSongById(id) {
        const index = this.queue.findIndex(s => s.id === id);
        if (index !== -1) {
            this.currentIndex = index;
            this.loadSong(this.queue[index]);
        }
    },

    // Save to User History
    addToHistory(song) {
        const user = auth.getCurrentUser();
        // If guest, maybe store in temp specific memory or just ignore persistence if strict
        // But prompt says guest can manipulate but not save favorites. History is less "save-y" but let's persist for session nicely.

        if (!user) return;

        // Add to front, remove duplicate
        let history = user.history || [];
        history = history.filter(s => s.id !== song.id); // remove existing
        history.unshift(song);
        if (history.length > 20) history = history.slice(0, 20); // Limit

        user.history = history;
        auth.updateUser(user);
    },

    toggleLike() {
        if (!this.currentSong) return;

        const user = auth.getCurrentUser();
        if (!user || user.isGuest) {
            alert("Please login to save favorites!");
            return;
        }

        let favorites = user.favorites || [];
        const index = favorites.findIndex(s => s.id === this.currentSong.id);

        if (index === -1) {
            favorites.push(this.currentSong);
            // Visual feedback could be added here
        } else {
            favorites.splice(index, 1);
        }

        user.favorites = favorites;
        auth.updateUser(user);
        this.updateLikeButton(this.currentSong.id); // Update UI

        // If we are in "Favorites" view, refresh it?
        // Basic check:
        const activeNav = document.querySelector('.nav-item.active').id;
        if (activeNav === 'nav-favorites') {
            ui.renderSongs(favorites, "Your Favorites");
        }
    },

    updateLikeButton(songId) {
        const user = auth.getCurrentUser();
        const btn = document.getElementById('like-btn');
        const icon = btn.querySelector('ion-icon');

        if (user && user.favorites && user.favorites.find(s => s.id === songId)) {
            icon.name = 'heart';
            btn.classList.add('text-brand-accent');
            btn.classList.remove('text-brand-secondary');
        } else {
            icon.name = 'heart-outline';
            btn.classList.remove('text-brand-accent');
            btn.classList.add('text-brand-secondary');
        }
    },

    initComponentVisualizer() {
        if (this.audioContext) return; // Already setup

        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
            this.analyser = this.audioContext.createAnalyser();
            this.source = this.audioContext.createMediaElementSource(this.audio);

            this.source.connect(this.analyser);
            this.analyser.connect(this.audioContext.destination);

            this.analyser.fftSize = 64; // Low res for bars
            this.canvas = document.getElementById('visualizer');
            if (this.canvas) {
                this.ctx = this.canvas.getContext('2d');
                // Ensure canvas size matches visual size or set meaningful default
                this.canvas.width = 100;
                this.canvas.height = 40;
                this.drawVisualizer();
            }
        } catch (e) {
            console.log("Visualizer init failed (CORS or other issue):", e);
        }
    },

    drawVisualizer() {
        if (!this.isPlaying) {
            requestAnimationFrame(() => this.drawVisualizer());
            return;
        }

        const bufferLength = this.analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const draw = () => {
            // Basic Check if we're still playing, else just exit loop or pause
            // Since we have a re-entry in requestAnimationFrame above if !isPlaying, this internal loop logic needs to be careful.
            // Actually, the outer check handles restart. Internal loop should just run once per frame.
            // Let's refactor to standard loop pattern.
        };

        // Simpler Loop
        const animate = () => {
            if (!this.isPlaying) {
                // Clear canvas or keep last frame? Clear is cleaner.
                // this.ctx.clearRect(0,0, this.canvas.width, this.canvas.height);
                // We will restart loop from 'play' event or check in external loop.
                // Actually, let's just make this a recursive RAF loop controlled by isPlaying.
                return;
            }
            requestedFrame = requestAnimationFrame(animate);

            this.analyser.getByteFrequencyData(dataArray);

            const width = this.canvas.width;
            const height = this.canvas.height;
            this.ctx.clearRect(0, 0, width, height);

            const barWidth = (width / bufferLength) * 2.5;
            let barHeight;
            let x = 0;

            for (let i = 0; i < bufferLength; i++) {
                barHeight = (dataArray[i] / 255) * height; // Scale relative to height

                this.ctx.fillStyle = `rgb(${dataArray[i] + 50}, 200, 100)`; // Dynamic Green-ish
                this.ctx.fillRect(x, height - barHeight, barWidth, barHeight);

                x += barWidth + 1;
            }
        };

        animate();
    }
};
