document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.querySelector('.hamburger-menu');
    const sideMenu = document.getElementById('sideMenu');
    const overlay = document.getElementById('menuOverlay');
    const links = document.querySelectorAll('.side-link');

    function openMenu() {
        sideMenu.classList.add('open');
        overlay.classList.add('active');
        sideMenu.setAttribute('aria-hidden', 'false');
    }

    function closeMenu() {
        sideMenu.classList.remove('open');
        overlay.classList.remove('active');
        sideMenu.setAttribute('aria-hidden', 'true');
    }

    menuBtn.addEventListener('click', () => {
        if (sideMenu.classList.contains('open')) closeMenu();
        else openMenu();
    });

    overlay.addEventListener('click', closeMenu);

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            closeMenu();
            if (target) {
                setTimeout(() => {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 250);
            }
        });
    });

    /* Back to top button behavior */
    const backBtn = document.getElementById('backToTop');
    function toggleBackBtn() {
        if (!backBtn) return;
        if (window.scrollY > 300) backBtn.classList.add('show');
        else backBtn.classList.remove('show');
    }
    window.addEventListener('scroll', toggleBackBtn);
    // initialize
    toggleBackBtn();

    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        backBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                backBtn.click();
            }
        });
    }

    /* Bounty poster modal behavior (generic for clickable avatars) */
    const imageModal = document.getElementById('imageModal');
    const imageModalImg = document.getElementById('imageModalImg');
    const imageModalClose = document.getElementById('imageModalClose');

    function openImageModal(src, alt = '') {
        if (!imageModal || !imageModalImg) return;
        imageModalImg.src = src || '';
        imageModalImg.alt = alt;
        imageModal.classList.add('active');
        imageModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeImageModal() {
        if (!imageModal) return;
        imageModal.classList.remove('active');
        imageModal.setAttribute('aria-hidden', 'true');
        if (imageModalImg) imageModalImg.src = '';
        // remove any scale-* classes when closing
        const imageModalContent = document.querySelector('.image-modal-content');
        if (imageModalContent) {
            imageModalContent.classList.forEach(cls => {
                if (cls.startsWith('scale-')) imageModalContent.classList.remove(cls);
            });
        }
        document.body.style.overflow = '';
    }

    // Attach behavior to any avatar with .avatar-clickable and data-bounty
    const imageModalContent = document.querySelector('.image-modal-content');
    const clickableAvatars = document.querySelectorAll('.avatar-clickable');
    clickableAvatars.forEach(av => {
        av.addEventListener('click', () => {
            const src = av.getAttribute('data-bounty');
            const scale = av.getAttribute('data-bounty-scale');
            // clear previous scale classes
            if (imageModalContent) {
                imageModalContent.classList.forEach(cls => {
                    if (cls.startsWith('scale-')) imageModalContent.classList.remove(cls);
                });
            }
            if (scale && imageModalContent && parseFloat(scale) !== 1) {
                const cls = 'scale-' + Math.round(parseFloat(scale) * 100);
                imageModalContent.classList.add(cls);
            }
            openImageModal(src, av.alt || '');
        });
        av.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                av.click();
            }
        });
    });

    if (imageModal) {
        imageModal.addEventListener('click', (e) => {
            if (e.target === imageModal) closeImageModal();
        });
    }
    if (imageModalClose) imageModalClose.addEventListener('click', closeImageModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeImageModal();
    });
});
