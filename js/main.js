// ===== MAIN.JS =====
// General interactions and utilities

document.addEventListener('DOMContentLoaded', () => {

    // --- Smooth scroll for nav links ---
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu if open
                const menu = document.getElementById('mobile-menu');
                const hamburger = document.getElementById('nav-hamburger');
                if (menu && menu.classList.contains('open')) {
                    menu.classList.remove('open');
                    hamburger.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
    });

    // --- Hamburger menu toggle ---
    const hamburger = document.getElementById('nav-hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
        });
    }

    // --- Custom cursor dot (subtle) ---
    const cursor = document.createElement('div');
    cursor.style.cssText = `
    position: fixed;
    width: 6px;
    height: 6px;
    background: var(--accent);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.15s, opacity 0.3s;
    mix-blend-mode: screen;
  `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 3 + 'px';
        cursor.style.top = e.clientY - 3 + 'px';
    });

    document.querySelectorAll('a, button, .btn').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(3)';
            cursor.style.opacity = '0.5';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.opacity = '1';
        });
    });

    // --- Project card image placeholder hover effect ---
    document.querySelectorAll('.project-card__img').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
            card.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.backgroundPosition = '';
        });
    });

    // --- Console easter egg ---
    console.log('%cquiiplle', 'font-size:32px;font-weight:bold;color:#7eb8f7;');
    console.log('%cCreative AI Engineer · Jakarta, ID', 'font-size:14px;color:#6b7280;');
    console.log('%cgithub.com/einzeinn', 'font-size:12px;color:#a78bfa;');

});