/**
 * auth.js
 * Handles User Login, Signup, and Guest Mode.
 */

const STORAGE_KEY_USERS = 'isai_users';
const STORAGE_KEY_CURRENT = 'isai_current_user';

const auth = {
    // Initialize storage if empty
    init() {
        if (!localStorage.getItem(STORAGE_KEY_USERS)) {
            localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify([]));
        }
    },

    // Sign up a new user
    signup(email, password, name) {
        const users = JSON.parse(localStorage.getItem(STORAGE_KEY_USERS));

        // Check if exists
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'User already exists!' };
        }

        const newUser = {
            id: Date.now(),
            name: name || email.split('@')[0],
            email,
            password,
            favorites: [],
            history: [] // Recently played
        };

        users.push(newUser);
        localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
        this.login(email, password); // Auto login
        return { success: true, message: 'Account created successfully!' };
    },

    // Login user
    login(email, password) {
        const users = JSON.parse(localStorage.getItem(STORAGE_KEY_USERS));
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem(STORAGE_KEY_CURRENT, JSON.stringify(user));
            return { success: true, message: 'Login successful!', user };
        }
        return { success: false, message: 'Invalid email or password.' };
    },

    // Guest Login
    loginAsGuest() {
        const guestUser = {
            id: 'guest',
            name: 'Guest User',
            email: 'guest@isai.com',
            isGuest: true,
            favorites: [],
            history: []
        };
        localStorage.setItem(STORAGE_KEY_CURRENT, JSON.stringify(guestUser));
        return { success: true, user: guestUser };
    },

    // Logout
    logout() {
        localStorage.removeItem(STORAGE_KEY_CURRENT);
        window.location.reload(); // Simple reload to reset state/view
    },

    // Get Current User
    getCurrentUser() {
        return JSON.parse(localStorage.getItem(STORAGE_KEY_CURRENT));
    },

    // Update User Data (e.g., adding favorites)
    updateUser(updatedUser) {
        if (updatedUser.isGuest) return; // Don't save guest data permanently

        localStorage.setItem(STORAGE_KEY_CURRENT, JSON.stringify(updatedUser));

        // Update in main Users array
        const users = JSON.parse(localStorage.getItem(STORAGE_KEY_USERS));
        const index = users.findIndex(u => u.id === updatedUser.id);
        if (index !== -1) {
            users[index] = updatedUser;
            localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
        }
    }
};

auth.init();
