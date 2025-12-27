/**
 * songs.js
 * Database of Tamil songs for the application.
 */

const songs = [
    {
        id: 1,
        title: "Hukum - Thalaivar Alappara",
        movie: "Jailer",
        artist: "Anirudh Ravichander",
        director: "Anirudh",
        actor: "Rajinikanth",
        mood: "Mass",
        src: "assets/audio/hukum.mp3",
        cover: "https://picsum.photos/seed/jailer/300/300"
    },
    {
        id: 2,
        title: "Naa Ready",
        movie: "Leo",
        artist: "Anirudh Ravichander, Vijay",
        director: "Anirudh",
        actor: "Vijay",
        mood: "Mass",
        src: "assets/audio/naaready.mp3",
        cover: "https://picsum.photos/seed/leo/300/300"
    },
    {
        id: 3,
        title: "Mallipoo",
        movie: "Vendhu Thanindhathu Kaadu",
        artist: "A.R. Rahman",
        director: "ARR",
        actor: "Simbu",
        mood: "Melody",
        src: "assets/audio/mallipoo.mp3",
        cover: "https://picsum.photos/seed/vtk/300/300"
    },
    {
        id: 4,
        title: "Hayyoda",
        movie: "Jawan",
        artist: "Anirudh Ravichander",
        director: "Anirudh",
        actor: "Shah Rukh Khan, Nayanthara",
        mood: "Love",
        src: "assets/audio/hayyoda.mp3",
        cover: "https://picsum.photos/seed/jawan/300/300"
    },
    {
        id: 5,
        title: "Aalaporan Thamizhan",
        movie: "Mersal",
        artist: "A.R. Rahman",
        director: "ARR",
        actor: "Vijay",
        mood: "Mass",
        src: "assets/audio/aalaporan.mp3",
        cover: "https://picsum.photos/seed/mersal/300/300"
    },
    {
        id: 6,
        title: "Kadhaippoma",
        movie: "Oh My Kadavule",
        artist: "Leon James",
        director: "Leon James",
        actor: "Ashok Selvan",
        mood: "Love",
        src: "assets/audio/kadhaippoma.mp3",
        cover: "https://picsum.photos/seed/omk/300/300"
    },
    {
        id: 7,
        title: "Thenmozhi",
        movie: "Thiruchitrambalam",
        artist: "Anirudh Ravichander",
        director: "Anirudh",
        actor: "Dhanush",
        mood: "Melody",
        src: "assets/audio/thenmozhi.mp3",
        cover: "https://picsum.photos/seed/thiruchitrambalam/300/300"
    },
    {
        id: 8,
        title: "Kanave Kanave",
        movie: "David",
        artist: "Anirudh Ravichander",
        director: "Anirudh",
        actor: "Vikram",
        mood: "Sad",
        src: "assets/audio/kanave.mp3",
        cover: "https://picsum.photos/seed/david/300/300"
    },
    {
        id: 9,
        title: "Jimikki Ponnu",
        movie: "Varisu",
        artist: "Thaman S",
        director: "Thaman S",
        actor: "Vijay",
        mood: "Melody",
        src: "assets/audio/jimikki.mp3",
        cover: "https://picsum.photos/seed/varisu/300/300"
    },
    {
        id: 10,
        title: "Valaiyapatti",
        movie: "Kolaveri (Mock)",
        artist: "Ilaiyaraaja",
        director: "Ilaiyaraaja",
        actor: "Dhanush",
        mood: "Mass",
        src: "assets/audio/valaiyapatti.mp3",
        cover: "https://picsum.photos/seed/valaiyapatti/300/300"
    }
];

// Helper to get unique values for filtering
function getUniqueValues(key) {
    return [...new Set(songs.map(song => song[key]))];
}
