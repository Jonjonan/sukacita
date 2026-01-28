const CONFIG = {
    // Package: 'aisyah' or 'humairah'
    package: 'humairah',

    // Theme: 'sukacita'
    theme: 'sukacita',

    // General Info
    bride: {
        nickname: 'Salsabila',
        fullName: 'Salsabila Putri Utama',
        father: 'Bpk. Ahmad Fauzi',
        mother: 'Ibu Siti Aminah',
        instagram: 'salsabila_putri',
        image: '/assets/images/mempelai-wanita.png'
    },
    groom: {
        nickname: 'Arif',
        fullName: 'Arif Rahman Hakim',
        father: 'Bpk. Bambang Setiawan',
        mother: 'Ibu Rahayu Lestari',
        instagram: 'arif_rhakim',
        image: '/assets/images/mempelai-pria.png'
    },
    weddingDate: '2025-12-25T08:00:00', // ISO format
    musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder music

    // Sections & Features
    sections: {
        cover: {
            floatingImages: [
                '/assets/images/bodo.png',
                '/assets/images/bugis.png',
                '/assets/images/resepsi.png',
                '/assets/images/akad.png',
                '/assets/images/couple-asia.png'
            ]
        },
        hero: {
            show: true,
            title: 'The Wedding of',
            subtitle: 'Salsabila & Arif',
            dateText: 'Thursday, 25 December 2025',
            backgroundImage: '/assets/images/couple-asia.png'
        },
        greeting: {
            show: true,
            quote: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.',
            source: 'QS. Ar-Rum: 21'
        },
        events: {
            show: true,
            items: [
                {
                    title: 'Akad Nikah',
                    date: 'Kamis, 25 Desember 2025',
                    time: '08:00 - 10:00 WIB',
                    location: 'Masjid Agung Al-Azhar',
                    address: 'Jl. Sisingamangaraja, Jakarta Selatan',
                    mapUrl: 'https://maps.app.goo.gl/...'
                },
                {
                    title: 'Resepsi',
                    date: 'Kamis, 25 Desember 2025',
                    time: '11:00 - 13:00 WIB',
                    location: 'Grand Ballroom Hotel Mulia',
                    address: 'Jl. Asia Afrika, Senayan, Jakarta',
                    mapUrl: 'https://maps.app.goo.gl/...'
                }
            ]
        },
        story: {
            show: true, // Will be forced to false if package is 'aisyah'
            items: [
                {
                    year: '2022',
                    title: 'First Meeting',
                    description: 'Pertama kali kami bertemu di sebuah konferensi teknologi.',
                    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=500&auto=format&fit=crop'
                },
                {
                    year: '2023',
                    title: 'Becoming Closer',
                    description: 'Mulai menjalin komunikasi yang intens dan berbagi visi hidup.',
                    image: 'https://images.unsplash.com/photo-1522673607200-1648832cee33?q=80&w=500&auto=format&fit=crop'
                },
                {
                    year: '2024',
                    title: 'The Engagement',
                    description: 'Memutuskan untuk melangkah ke jenjang yang lebih serius.',
                    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=500&auto=format&fit=crop'
                }
            ]
        },
        gallery: {
            show: true,
            video: 'https://www.w3schools.com/html/mov_bbb.mp4', // Dummy video
            images: [
                'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=500&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=500&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1465495910484-23b0500f4448?q=80&w=500&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=500&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=500&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=500&auto=format&fit=crop'
            ],
            maxAisyah: 5 // Max images for Aisyah package
        },
        rsvp: {
            show: true,
            scriptUrl: 'https://script.google.com/macros/s/AKfycbxmOZiFZAj-_LyDOlcLIdUW_-iwTa5gK9R8bcU0cPC-WCA9lmK45P-toe_sRSPNLH5KRg/exec'
        },
        gift: {
            show: true,
            accounts: [
                {
                    bank: 'BCA',
                    number: '1234567890',
                    owner: 'Salsabila Putri Utama'
                },
                {
                    bank: 'Mandiri',
                    number: '0987654321',
                    owner: 'Arif Rahman Hakim'
                }
            ]
        },
        invitees: {
            show: true, // Will be forced to false if package is 'aisyah'
            list: ['Keluarga Besar Bpk. Ahmad', 'Keluarga Besar Bpk. Bambang', 'Teman-teman Kantor']
        }
    }
};

// Logic to override based on package
if (CONFIG.package === 'aisyah') {
    CONFIG.sections.story.show = false;
    CONFIG.sections.invitees.show = false;
    CONFIG.sections.gallery.images = CONFIG.sections.gallery.images.slice(0, CONFIG.sections.gallery.maxAisyah);
}

export default CONFIG;
