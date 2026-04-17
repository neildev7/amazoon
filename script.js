// Aguarda o HTML carregar completamente antes de rodar os scripts
document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. MENU LATERAL (OFF-CANVAS)
    ========================================== */
    const hamburgerBtn = document.getElementById('nav-hamburger-menu');
    const closeMenuBtn = document.getElementById('hmenu-close-btn');
    const hmenuBackground = document.getElementById('hmenu-background');
    const body = document.body;

    // Função para abrir o menu
    const openSidebar = (e) => {
        e.preventDefault(); // Evita que a página pule para o topo se for uma tag <a>
        body.classList.add('hmenu-active');
        // Impede o scroll da página de fundo quando o menu está aberto
        body.style.overflow = 'hidden'; 
    };

    // Função para fechar o menu
    const closeSidebar = () => {
        body.classList.remove('hmenu-active');
        // Restaura o scroll
        body.style.overflow = 'auto';
    };

    // Event Listeners do Menu
    if (hamburgerBtn) hamburgerBtn.addEventListener('click', openSidebar);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeSidebar);
    if (hmenuBackground) hmenuBackground.addEventListener('click', closeSidebar);


    /* ==========================================
       2. BARRA DE PESQUISA DINÂMICA
    ========================================== */
    const searchDropdown = document.getElementById('searchDropdownBox');
    const searchLabel = document.querySelector('.nav-search-label');

    if (searchDropdown && searchLabel) {
        searchDropdown.addEventListener('change', function() {
            // Pega o texto da opção selecionada no <select> invisível
            const selectedText = this.options[this.selectedIndex].text;
            
            // Atualiza o texto da "fachada" (facade)
            searchLabel.textContent = selectedText;
            
            // Reajusta o tamanho se necessário (comportamento nativo da Amazon)
            if (selectedText.length > 15) {
                searchLabel.style.maxWidth = '100px';
                searchLabel.style.overflow = 'hidden';
                searchLabel.style.textOverflow = 'ellipsis';
                searchLabel.style.whiteSpace = 'nowrap';
            } else {
                searchLabel.style.maxWidth = 'none';
            }
        });
    }


    /* ==========================================
       3. BOTÃO "VOLTAR AO INÍCIO"
    ========================================== */
    const backToTopBtn = document.getElementById('navBackToTop');
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Rola suavemente até o topo
            });
        });
    }


    /* ==========================================
       4. SIMULAÇÃO DO CARRINHO DE COMPRAS
    ========================================== */
    const cartCountElement = document.getElementById('nav-cart-count');
    // Pega todas as imagens de produtos para simular a adição ao carrinho ao clicar
    const productImages = document.querySelectorAll('.card-image-container img, .quad-item img, .carousel-item img');
    
    let currentCartCount = 0;

    productImages.forEach(img => {
        img.addEventListener('click', (e) => {
            e.preventDefault();
            currentCartCount++;
            
            if (cartCountElement) {
                cartCountElement.textContent = currentCartCount;
                
                // Pequena animação de destaque (Pop effect) no carrinho
                cartCountElement.style.transform = 'scale(1.4)';
                cartCountElement.style.transition = 'transform 0.1s ease-in-out';
                
                setTimeout(() => {
                    cartCountElement.style.transform = 'scale(1)';
                }, 150);
            }
        });
    });


    /* ==========================================
       5. SIMULAÇÃO DO CARROSSEL HERO (Opcional)
    ========================================== */
    const heroImage = document.querySelector('.hero-image');
    const heroLeftBtn = document.querySelector('.hero-chevron.left');
    const heroRightBtn = document.querySelector('.hero-chevron.right');
    
    // Arrays de imagens para o banner principal simular a troca
    const heroImages = [
        'https://m.media-amazon.com/images/I/71YvNMAMk-L._SX3000_.jpg',
        'https://m.media-amazon.com/images/I/61NIs86K+iL._SX3000_.jpg',
        'https://m.media-amazon.com/images/I/61MvT7K8mRL._SX3000_.jpg' // Imagem adaptada para exemplo
    ];
    let currentHeroIndex = 0;

    const updateHeroImage = () => {
        if (heroImage) {
            // Efeito de fade simples
            heroImage.style.opacity = 0.8;
            setTimeout(() => {
                heroImage.src = heroImages[currentHeroIndex];
                heroImage.style.opacity = 1;
            }, 150);
        }
    };

    if (heroLeftBtn && heroRightBtn) {
        heroLeftBtn.addEventListener('click', () => {
            currentHeroIndex = (currentHeroIndex > 0) ? currentHeroIndex - 1 : heroImages.length - 1;
            updateHeroImage();
        });

        heroRightBtn.addEventListener('click', () => {
            currentHeroIndex = (currentHeroIndex < heroImages.length - 1) ? currentHeroIndex + 1 : 0;
            updateHeroImage();
        });
    }
});