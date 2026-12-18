function About() {
    return ( 
        <section id="propos">
            <div class="md:w-full md:h-150 bg-[#D9F2E4] flex flex-col md:flex-row gap-50">
                <div class="hidden w-1/4 lg:flex lg:items-end lg:justify-center scale-165 -translate-y-48 translate-x-20">
                    <img src="/src/assets/Fleur_2.png" alt="" class=""/>
                </div>
                <div class="w-full lg:w-3/4 pt-16.25 pr-3 flex flex-col gap-7 m-4 lg:m-0 lg:pr-40">
                    <p className="lg:text-[18px] font-400 tracking-[5%] text-[#143D2699]">A-propos de nous</p>
                    <p className="lg:text-[40px] font-700 font-bold tracking-[5%]">Tselabaratra, un retour aux sources pour <span class="text-green-700">mieux se soigner</span></p>
                    <p className="lg:text-[25px] font-400 text-[#143D2699]">
                        Sur notre île, les plantes médicinales ont toujours été au cœur de la guérison. 
                    Tselabaratra valorise cet héritage précieux ensélectionnant des plants locales efficaces, testées et respectueuses de l’environnements.</p>
                    <button className="bg-[#2E8B57] rounded-full font-semibold hover:bg-white hover:text-black text-white pt-2.5 pr-7.5 pb-2.5 pl-7.5 w-fit text-[24px] tracking-[5%]">En savoir plus</button>
                </div>
            </div>
        </section>
     );
}

export default About;