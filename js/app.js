/**
 * app.js
 * Main entry point.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize UI (which handles Auth check)
    ui.init();

    // Visualizer Setup (Optional enhancement)
    // We defer this until user interaction usually, but we can set up the canvas reference
    const canvas = document.getElementById('visualizer');
    if (canvas && player.audio) {
        setupVisualizer(player.audio, canvas);
    }
});

function setupVisualizer(audioElement, canvas) {
    // Note: Web Audio API requires user interaction to resume audio context
    // This will be handled inside a click event or lazy loaded in the player.js logic
    // For now, we stub it or integrating it into player.js is better.
    // We will leave this hook here for future expansion if not handled in player.js directly.
}
