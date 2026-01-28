import CONFIG from './config.js';

let currentIndex = 0;
let previousIndex = -1;
let slides = [];
let profilesTyped = false;

const SECTION_LABELS = {
    'hero': 'Beranda',
    'greeting': 'Sapa',
    'mempelai': 'Mempelai',
    'events': 'Acara',
    'story': 'Cerita',
    'gallery': 'Galeri',
    'rsvp': 'RSVP',
    'gift': 'Hadiah',
    'invitees': 'Mengundang',
    'thank-you': 'Penutup',
    'footer-slide': 'Salsabila'
};

document.addEventListener('DOMContentLoaded', () => {
    init();
});

function init() {
    handleLoader();
    handlePackageGating();
    renderContent();
    handleGuestName();
    setupNavigation();
    setupProgressIndicator();
    startCountdown();
    setupRsvp();
}

function handlePackageGating() {
    // Remove sections from DOM if they are disabled in CONFIG
    if (CONFIG.sections.story && !CONFIG.sections.story.show) {
        document.getElementById('story')?.remove();
    }
    if (CONFIG.sections.invitees && !CONFIG.sections.invitees.show) {
        document.getElementById('invitees')?.remove();
    }
    // Add more gating logic here if needed for other sections
}

function handleLoader() {
    const loader = document.getElementById('loader');
    const progressBar = document.getElementById('progress-bar');
    const initialsEl = document.getElementById('loader-initials');

    const bInitial = CONFIG.bride.nickname.charAt(0);
    const gInitial = CONFIG.groom.nickname.charAt(0);
    initialsEl.textContent = `${bInitial}${gInitial}`;

    setTimeout(() => { progressBar.style.width = '100%'; }, 100);
    setTimeout(() => { loader.classList.add('fade-out'); }, 3000);
}

function renderContent() {
    // Basic Info
    document.getElementById('cover-names').textContent = `${CONFIG.bride.nickname} & ${CONFIG.groom.nickname}`;
    
    const sidebarNames = document.getElementById('sidebar-names');
    if (sidebarNames) {
        sidebarNames.textContent = `${CONFIG.bride.nickname} & ${CONFIG.groom.nickname}`;
        const sidebarBg = document.querySelector('.sidebar-img-bg');
        if (sidebarBg) sidebarBg.style.backgroundImage = `url(${CONFIG.sections.hero.backgroundImage})`;
    }

    document.getElementById('hero-title').textContent = CONFIG.sections.hero.title;
    document.getElementById('hero-subtitle').textContent = CONFIG.sections.hero.subtitle;
    document.getElementById('hero-date').textContent = CONFIG.sections.hero.dateText;
    document.getElementById('hero-bg').style.backgroundImage = `url(${CONFIG.sections.hero.backgroundImage})`;

    // Music
    const audio = document.getElementById('bg-music');
    audio.querySelector('source').src = CONFIG.musicUrl;
    audio.load();

    // Cover floating images
    const floatingContainer = document.getElementById('floating-images');
    CONFIG.sections.cover.floatingImages.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.className = 'floating-img';
        floatingContainer.appendChild(img);
    });

    // Content
    document.getElementById('greeting-quote').textContent = CONFIG.sections.greeting.quote;
    document.getElementById('greeting-source').textContent = CONFIG.sections.greeting.source;

    // Profiles
    document.getElementById('bride-img').src = CONFIG.bride.image;
    document.getElementById('bride-nickname').textContent = CONFIG.bride.nickname;
    document.getElementById('bride-fullname').textContent = CONFIG.bride.fullName;
    document.getElementById('bride-father').textContent = CONFIG.bride.father;
    document.getElementById('bride-mother').textContent = CONFIG.bride.mother;
    document.getElementById('bride-ig').textContent = `@${CONFIG.bride.instagram}`;
    document.getElementById('bride-ig').href = `https://instagram.com/${CONFIG.bride.instagram}`;

    document.getElementById('groom-img').src = CONFIG.groom.image;
    document.getElementById('groom-nickname').textContent = CONFIG.groom.nickname;
    document.getElementById('groom-fullname').textContent = CONFIG.groom.fullName;
    document.getElementById('groom-father').textContent = CONFIG.groom.father;
    document.getElementById('groom-mother').textContent = CONFIG.groom.mother;
    document.getElementById('groom-ig').textContent = `@${CONFIG.groom.instagram}`;
    document.getElementById('groom-ig').href = `https://instagram.com/${CONFIG.groom.instagram}`;

    // Events
    const eventsContainer = document.getElementById('events-container');
    if (eventsContainer) {
        CONFIG.sections.events.items.forEach(event => {
            const eventEl = document.createElement('div');
            eventEl.className = 'event-card';
            eventEl.innerHTML = `
                <h3>${event.title}</h3>
                <p><strong>${event.date}</strong></p>
                <p>${event.time}</p>
                <p>${event.location}</p>
                <a href="${event.mapUrl}" target="_blank" class="btn-sm">Google Maps</a>
            `;
            eventsContainer.appendChild(eventEl);
        });
    }

    // Gallery
    const galleryContainer = document.getElementById('gallery-container');
    if (galleryContainer) {
        const video = document.getElementById('gallery-video');
        video.querySelector('source').src = CONFIG.sections.gallery.video;
        video.load();

        CONFIG.sections.gallery.images.forEach(img => {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.innerHTML = `<img src="${img}" alt="Gallery">`;
            galleryContainer.appendChild(div);
        });
    }

    // Gift
    const giftContainer = document.getElementById('gift-container');
    if (giftContainer) {
        CONFIG.sections.gift.accounts.forEach(acc => {
            const div = document.createElement('div');
            div.className = 'gift-card text-center';
            div.innerHTML = `
                <p><strong>${acc.bank}</strong></p>
                <p>${acc.number}</p>
                <p>${acc.owner}</p>
                <button class="btn-copy" data-copy="${acc.number}">Salin</button>
            `;
            giftContainer.appendChild(div);
        });
    }

    // Copy listener
    document.querySelectorAll('.btn-copy').forEach(btn => {
        btn.addEventListener('click', () => {
            navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(() => {
                btn.textContent = 'Copied!';
                setTimeout(() => btn.textContent = 'Salin', 2000);
            });
        });
    });

    // Invitees
    const inviteesList = document.getElementById('invitees-list');
    if (inviteesList) {
        CONFIG.sections.invitees.list.forEach(name => {
            const li = document.createElement('li');
            li.textContent = name;
            inviteesList.appendChild(li);
        });
    }
}

function handleGuestName() {
    const name = new URLSearchParams(window.location.search).get('to');
    if (name) document.getElementById('guest-name').textContent = name;
}

function setupNavigation() {
    const btnOpen = document.getElementById('btn-open-invitation');
    const cover = document.getElementById('cover');
    const slideContainer = document.getElementById('main-content');
    const audio = document.getElementById('bg-music');
    
    slides = Array.from(document.querySelectorAll('.slide'));

    btnOpen.addEventListener('click', () => {
        audio.play().catch(() => {});
        cover.classList.add('hide');
        slideContainer.classList.add('show');
        document.getElementById('slide-nav').classList.add('show');
        document.getElementById('music-toggle').classList.add('show');
        document.getElementById('progress-indicator').classList.add('show');
        updateSlides();
    });

    document.getElementById('btn-next').addEventListener('click', () => {
        if (currentIndex < slides.length - 1) {
            previousIndex = currentIndex;
            currentIndex++;
            updateSlides();
        }
    });

    document.getElementById('btn-prev').addEventListener('click', () => {
        if (currentIndex > 0) {
            previousIndex = currentIndex;
            currentIndex--;
            updateSlides();
        }
    });

    document.getElementById('nav-logo').addEventListener('click', () => {
        if (currentIndex !== 0) {
            previousIndex = currentIndex;
            currentIndex = 0;
            updateSlides();
        }
    });

    const musicToggle = document.getElementById('music-toggle');
    musicToggle.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            musicToggle.classList.remove('paused');
        } else {
            audio.pause();
            musicToggle.classList.add('paused');
        }
    });
}

function typeWriter(element, text, speed = 150) {
    if (!element) return;
    let i = 0;
    element.textContent = '';
    const interval = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(interval);
            element.classList.add('done');
        }
    }, speed);
}

function updateSlides() {
    const activeSlide = slides[currentIndex]; // Ambil slide yang sedang aktif
    const progressIndicator = document.getElementById('progress-indicator');

    // LOGIKA BARU: Sembunyikan jika ID slide adalah 'hero'
    if (activeSlide && activeSlide.id === 'hero') {
        progressIndicator.style.opacity = '0';
    } else {
        progressIndicator.style.opacity = '1';
        progressIndicator.style.pointerEvents = 'auto';
    }

    // Trigger profile typing animation once
    if (activeSlide && activeSlide.id === 'mempelai' && !profilesTyped) {
        profilesTyped = true;
        setTimeout(() => {
            typeWriter(document.getElementById('bride-label'), 'Bride');
        }, 800);
        setTimeout(() => {
            typeWriter(document.getElementById('groom-label'), 'Groom');
        }, 2000);
    }

    slides.forEach((slide, index) => {
        // Clear all transition classes
        slide.classList.remove('active', 'next-right', 'next-left', 'prev', 'exit-left', 'exit-right', 'prev-peek-left', 'prev-peek-right');
        
        if (index === currentIndex) {
            slide.classList.add('active');
        } else if (index === currentIndex + 1) {
            // ONLY the immediate next slide peeks
            if (index % 2 === 1) {
                slide.classList.add('next-left');
            } else {
                slide.classList.add('next-right');
            }
        } else if (index === currentIndex - 1 && currentIndex > previousIndex && previousIndex !== -1) {
            // The slide we just came from zooms forward and exits
            if (currentIndex % 2 === 1) {
                slide.classList.add('exit-right');
            } else {
                slide.classList.add('exit-left');
            }
        } else if (index < currentIndex) {
            // All other passed slides stay hidden in the background
            slide.classList.add('prev');
        }
    });

    // Update Progress Indicator
    const indicatorItems = document.querySelectorAll('.indicator-item');
    indicatorItems.forEach((item, index) => {
        if (index === currentIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Update Nav visibility
    document.getElementById('btn-prev').style.visibility = currentIndex === 0 ? 'hidden' : 'visible';
    document.getElementById('btn-next').style.visibility = currentIndex === slides.length - 1 ? 'hidden' : 'visible';
}

function setupProgressIndicator() {
    const indicatorContainer = document.getElementById('progress-indicator');
    indicatorContainer.innerHTML = '';
    
    slides.forEach(slide => {
        const id = slide.id;
        const label = SECTION_LABELS[id] || 'Undangan';
        
        const item = document.createElement('div');
        item.className = 'indicator-item';
        item.innerHTML = `
            <div class="indicator-group">
                <span class="indicator-label">${label}</span>
                <span class="indicator-dot"></span>
            </div>
        `;
        indicatorContainer.appendChild(item);
    });
}

function startCountdown() {
    const target = new Date(CONFIG.weddingDate).getTime();
    setInterval(() => {
        const dist = target - new Date().getTime();
        if (dist < 0) return;
        document.getElementById('days').textContent = String(Math.floor(dist / 86400000)).padStart(2, '0');
        document.getElementById('hours').textContent = String(Math.floor((dist % 86400000) / 3600000)).padStart(2, '0');
        document.getElementById('minutes').textContent = String(Math.floor((dist % 3600000) / 60000)).padStart(2, '0');
        document.getElementById('seconds').textContent = String(Math.floor((dist % 60000) / 1000)).padStart(2, '0');
    }, 1000);
}

function setupRsvp() {
    const form = document.getElementById('rsvp-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        btn.disabled = true;
        btn.textContent = 'Mengirim...';

        const formData = new FormData(form);
        const params = new URLSearchParams(formData);

        fetch(CONFIG.sections.rsvp.scriptUrl, {
            method: 'POST',
            mode: 'no-cors',
            body: params
        }).then(() => {
    showModal(
        'RSVP Terkirim',
        'Terima kasih 🙏 Ucapan dan konfirmasi kehadiran Anda telah kami terima.'
    );
    form.reset();
    setTimeout(loadGuestbook, 2500);

            form.reset();
            // Reload guestbook after a delay to allow the spreadsheet to update
            setTimeout(loadGuestbook, 3000);
        }).catch(err => {
    console.error('RSVP Error:', err);
    showModal(
        'Gagal Mengirim',
        'Maaf, terjadi kendala saat mengirim RSVP. Silakan coba kembali.'
    );

        }).finally(() => {
            btn.disabled = false;
            btn.textContent = 'Kirim Ucapan';
        });
    });

    const attendanceSelect = form.querySelector('select[name="kehadiran"]');
const guestInput = form.querySelector('input[name="jumlah_tamu"]');

attendanceSelect.addEventListener('change', () => {
    if (attendanceSelect.value === 'Tidak Hadir') {
        guestInput.value = '';
        guestInput.disabled = true;
        guestInput.classList.add('disabled');
    } else {
        guestInput.disabled = false;
        guestInput.classList.remove('disabled');
    }
});


    loadGuestbook();
}

async function loadGuestbook() {
    const list = document.getElementById('message-list');
    if (!list) return;
    
    list.innerHTML = '<p class="text-center">Memuat ucapan...</p>';

    try {
        // Try fetching data. We add a timestamp to avoid caching.
        const response = await fetch(CONFIG.sections.rsvp.scriptUrl + '?action=read&t=' + Date.now());
        const data = await response.json();
        
        if (data && Array.isArray(data)) {
            renderGuestbook(data);
        } else {
            throw new Error('Invalid data format');
        }
    } catch (e) {
        console.warn('Guestbook fetch failed, using fallback:', e);
        // Dummy data fallback
        const dummy = [
            { nama: 'Budi & Susi', pesan: 'Selamat menempuh hidup baru!', kehadiran: 'Hadir' },
            { nama: 'Arif', pesan: 'Semoga menjadi keluarga sakinah mawaddah warahmah.', kehadiran: 'Hadir' },
            { nama: 'Salsabila', pesan: 'Lancar-lancar sampai hari H ya!', kehadiran: 'Hadir' }
        ];
        renderGuestbook(dummy);
    }
}

function formatTimeAgo(time) {
    const now = new Date();
    const date = new Date(time);
    const diff = Math.floor((now - date) / 1000);

    if (diff < 60) return 'Baru saja';
    if (diff < 3600) return `${Math.floor(diff / 60)} menit lalu`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} jam lalu`;

    return date.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}


function renderGuestbook(data) {
    const list = document.getElementById('message-list');
    list.innerHTML = '';

    const sortedData = [...data].reverse();

    sortedData.forEach(item => {
        const time = item.timestamp || item.waktu || Date.now();
        const timeLabel = formatTimeAgo(time);

        const div = document.createElement('div');
        div.className = 'guestbook-item';
        div.innerHTML = `
            <div class="guestbook-header">
                <strong>${item.nama}</strong>
                <small class="guestbook-time">${timeLabel}</small>
            </div>
            <small class="guestbook-status">(${item.kehadiran})</small>
            <p>${item.pesan}</p>
        `;
        list.appendChild(div);
    });
}



function showModal(title, message) {
    const modal = document.getElementById('rsvp-modal');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;

    modal.classList.add('show');

    document.getElementById('modal-close').onclick = () => {
        modal.classList.remove('show');
    };
}
