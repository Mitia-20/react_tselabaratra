function Navbar() {
    
    return (  
          <header>
            <div class="mx-auto flex items-center justify-between px-4 py-5 md:px-5 xl:px-21">
                <a href="#" class="flex items-center gap-2 text-sm xl:text-3xl font-bold text-[#2E8B57]">
                    <img src="/src/assets/logo.svg" alt="" class="h-9 w-auto"/>
                    Tselabaratra
                </a>

                <nav class="hidden md:block">
                    <ul class="flex gap-8 text-lg text-[#0D2618B2]">
                    <li><a href="#" class="">Accueil</a></li>
                    <li><a href="#apropos" class="">À-propos</a></li>
                    <li><a href="#faq" class="">FAQs</a></li>
                    <li><a href="#produits" class="">Boutique</a></li>
                    <li><a href="#contact" class="">Contact</a></li>
                    </ul>
                </nav>

                <div class="flex gap-3">
                    <img aria-label="Rechercher" src="/src/assets/iconoir_search.png" class="flex h-11 w-11 items-center justify-center rounded-full"></img>
                    <img aria-label="Panier" src="/src/assets/solar_cart-outline.png" class="flex h-11 w-11 items-center justify-center rounded-full"></img>
                </div>
            </div>
            </header>
    );
}

export default Navbar;