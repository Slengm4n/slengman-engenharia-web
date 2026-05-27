//Lógica do Menu Mobile e Inicialização de bibliotecas

        // Inicia as animações de scroll
        AOS.init({
            once: true, // A animação ocorre apenas uma vez ao descer
            offset: 50, // Distância em px do elemento para disparar
            duration: 800, // Duração elegante, sem exageros
            easing: 'ease-out-cubic',
        });

        // Lógica do Menu Mobile
        const btn = document.getElementById('mobile-menu-button');
        const menu = document.getElementById('mobile-menu');
        const icon = document.getElementById('menu-icon');
        const mobileLinks = document.querySelectorAll('.mobile-link');
        let isMenuOpen = false;

        function toggleMenu() {
            isMenuOpen = !isMenuOpen;
            if (isMenuOpen) {
                menu.classList.remove('translate-x-full');
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>'; // X icon
            } else {
                menu.classList.add('translate-x-full');
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>'; // Hamburger icon
            }
        }

        btn.addEventListener('click', toggleMenu);

        // Fecha o menu ao clicar em qualquer link
        mobileLinks.forEach(link => {
            link.addEventListener('click', toggleMenu);
        });