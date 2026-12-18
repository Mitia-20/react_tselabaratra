
function Hero() {
    return ( 
        <section className="mx-auto grid max-w-360 items-center gap-10 px-4 py-12 sm:py-16 md:px-8 lg:grid-cols-[3fr_2fr] lg:py-20 xl:px-21 overflow-hidden">

            <div className="w-full min-w-0">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#0A1F13]">
                    Depuis nos terres, l’héritage <span className="text-[#2E8B57]">qui soigne</span>
                </h1>

                <p className="mt-6 max-w-xl text-lg sm:text-xl md:text-2xl lg:text-[28px] tracking-[5%] text-[#143D26CC]">
                    Découvrez nos plantes médicinales malgaches sélectionnées avec soin pour votre bien-être naturel.
                    Préservez votre santé grâce aux traditions de nos ancêtres.
                </p>

                <div className="mt-8 sm:mt-10 flex flex-wrap gap-4">
                    <a href="#produits" className="rounded-full bg-[#2E8B57] px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-xl lg:text-[25px] font-semibold hover:bg-[#267449] border border-[#00321633] tracking-[5%] text-white">
                        Découvrir
                    </a>

                    <a href="#apropos" className="rounded-full border px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-xl lg:text-[25px] font-semibold border-[#00321633] hover:bg-[#2E8B57] tracking-[5%] hover:text-white">
                        Plus d’info
                    </a>
                </div>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-sm sm:max-w-md lg:max-w-none">

                <div className="hidden lg:block absolute left-70 top-70 aspect-square w-[140%] -translate-x-70 -translate-y-85 rounded-full bg-[#D9F2E4]"></div>

                <img
                    src="/src/assets/Fleur_1.png"
                    alt=""
                    className="relative h-full w-full scale-125 sm:scale-150 lg:scale-170 object-contain -translate-x-2 lg:-translate-x-6 -translate-y-1"
                />

            </div>
        </section>
    );
}

export default Hero;
