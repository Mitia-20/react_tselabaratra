function Footer() {
    return ( 
        
        <footer className="relative overflow-hidden bg-[#00180d] text-white">
            <div className="absolute inset-0 -z-10">
                <img
                src="image_tselabaratra/logo.svg"
                alt=""
                className="h-full w-full object-cover opacity-25"
                />
                <div className="absolute inset-0 bg-[#00180d]/75"></div>
            </div>
            <div className="mx-auto max-w-350 px-6 py-12 md:px-10 lg:px-14 lg:py-16">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
                <div>
                    <img
                        src="/src/assets/logo.svg"
                        alt="Tselabaratra"
                        className="mb-5 w-auto h-auto"
                    />
                    <span className="uppercase font-Bold tracking-[10%]">Tselabaratra</span>

                    <p className="max-w-65 text-sm text-white/75">
                    Le pouvoir des plantes médicinales de Madagascar chez vous.
                    </p>
                    <div className="mt-7 flex items-center gap-3">
                        <img src="/src/assets/mdi_instagram.png" alt=""/>
                        <img src="/src/assets/prime_twitter.png" alt=""/>
                        <img src="/src/assetssrcmdi_linkedin.png" alt=""/>
                        <img src="/src/assets/ic_baseline-facebook.png" alt=""/>
                    </div>
                </div>
                <div>
                    <h3 className="mb-5 text-lg font-semibold">
                    Liens rapides
                    </h3>

                    <ul className="space-y-3 text-sm text-white/60">

                    <li>
                        <a href="#acceuil" className="hover:text-green-400">
                        Accueil
                        </a>
                    </li>

                    <li>
                        <a href="#propos" className="hover:text-green-400">
                        À propos
                        </a>
                    </li>

                    <li>
                        <a href="#faq" className="hover:text-green-400">
                        FAQ
                        </a>
                    </li>

                    <li>
                        <a href="#boutique" className="hover:text-green-400">
                        Boutique
                        </a>
                    </li>

                    <li>
                        <a href="#" className="hover:text-green-400">
                        Contact
                        </a>
                    </li>

                    </ul>
                </div>

                <div>
                    <h3 className="mb-5 text-lg font-semibold">
                    Contact
                    </h3>

                    <ul className="space-y-4 text-sm text-white/65">

                    <li className="flex items-center gap-3">
                        +261 32 77 545 71
                    </li>

                    <li className="flex items-center gap-3">
                        <a href="#"
                        className="hover:text-green-400">
                        contact@tselabaratra.mg
                        </a>
                    </li>

                    <li className="flex items-center gap-3">
                        <span className="">Itaosy, Ambanilalana</span>
                    </li>

                    </ul>
                </div>
                <div>
                    <h3 className="mb-5 text-lg font-semibold">
                    Restez informé !
                    </h3>

                    <p className="mb-6 text-sm leading-relaxed text-white/65">
                    Recevez nos nouveautés, conseils santé et offres exclusives.
                    </p>

                    <form action className="flex w-full items-center rounded-full bg-white p-1">

                    <input
                        type="email"
                        name=""
                        placeholder="Adresse e-mail"
                        required
                        className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-gray-800 placeholder:text-gray-500"
                    />

                    <button
                        type="submit"
                        className="rounded-full bg-[#18834d] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#116b3d]"
                    >
                        Subscribe
                    </button>

                    </form>
                </div>

                </div>
                <div className="my-9 border-t border-white/50"></div>
                <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-white/65 md:flex-row md:text-left">
                <p>
                    © 2025 Tselabaratra, Tous droits réservés 
                </p>
                <p>
                    Powered by
                    <a href="#" className="font-medium text-white transition hover:text-green-400">
                    Aureando
                    </a>
                </p>
                </div>
            </div>
            </footer>
     );
}

export default Footer;