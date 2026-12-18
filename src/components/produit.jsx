function Produits() {
    return ( 
            <section id="produits" class="py-20 text-center">
      <p className="text-[18px] uppercase tracking-wide text-[#143D2699]">Nos produits</p>
      <h2 className="mt-3 px-4 text-[48px] font-bold md:text-4xl text-[#0A1F13] tracking-[5%]">Produits recommandés pour vous</h2>

      <div class="w-full max-w-114.5 mx-auto my-4 rounded-full p-1 bg-green-100 flex justify-center gap-1">

    <button class="flex-1 rounded-full hover:bg-[#2E8B57] hover:text-white px-3 py-3 text-sm sm:text-base transition">
        Tous
    </button>

    <button class="flex-1 rounded-full hover:bg-[#2E8B57] hover:text-white px-3 py-3 text-sm sm:text-base transition">
        Sirops
    </button>

    <button class="flex-1 rounded-full hover:bg-[#2E8B57] hover:text-white px-3 py-3 text-sm sm:text-base transition">
        Poudre
    </button>

    <button class="flex-1 rounded-full hover:bg-[#2E8B57] hover:text-white px-3 py-3 text-sm sm:text-base transition">
        Baumes
    </button>

    <button class="flex-1 rounded-full hover:bg-[#2E8B57] hover:text-white px-3 py-3 text-sm sm:text-base transition">
        Tisane
    </button>

</div>

      <div>
        <img src="/src/assets/card_body.png" alt=""/>
    </div>
      <a href="#" className="mt-10 inline-block rounded-full border border-/20 px-8 py-4 font-semibold hover:bg">Voir toutes nos produits</a>
    </section>
     );
}

export default Produits;