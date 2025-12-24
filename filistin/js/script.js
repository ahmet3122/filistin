document.addEventListener('DOMContentLoaded', () => {
    // Reveal Elements on Scroll
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.85)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Smooth Scroll for Anchors (Standard browser behavior is usually enough, but just in case)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Music Player Logic
    const playBtn = document.getElementById('play-btn');
    const musicStatus = document.querySelector('.music-status');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;

    // Simulate functionality since we don't have a real mp3 file often
    // We add a silent play or just toggle UI state for demo
    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
            musicStatus.textContent = "Paused";
            isPlaying = false;
        } else {
            // Ideally we play, but handle promise for autoplay policies
            const playPromise = bgMusic.play();
            if (playPromise !== undefined) {
                playPromise.then(_ => {
                    // Playback started
                })
                    .catch(error => {
                        // Auto-play was prevented
                        console.log("Audio file missing or blocked");
                    });
            }
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
            musicStatus.textContent = "Playing...";
            isPlaying = true;
        }
    });

    // Contact Form Animation (Simple Submit Echo)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = "Gönderildi!";
            btn.style.backgroundColor = "var(--color-green)";
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = "";
                contactForm.reset();
            }, 3000);
        });
    }
});

// Lightbox Logic (Global functions to be accessible from HTML onclick)
function openLightbox(imgElement) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const caption = document.getElementById('caption');

    lightbox.style.display = "block";
    lightboxImg.src = imgElement.src;
    caption.innerHTML = imgElement.alt;
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = "none";
}

// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navLinks.classList.remove('active');
    }));
}
