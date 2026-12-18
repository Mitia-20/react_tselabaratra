
function Carte() {
  return (
    <section className="px-4">

      <div className="w-full max-w-225 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div className="min-h-53.75 w-full bg-[#ECF9F1] rounded-[35px] border border-[#C6EBD6] p-5">
          <img
            src="/src/assets/icon-park-outline_pure-natural.png"
            alt=""
            className="w-15 h-15 mb-3"
          />
          <h1 className="text-xl md:text-[24px] font-semibold">
            100% Naturel
          </h1>
          <p className="font-normal text-sm md:text-[16px] mt-2">
            Nos produits sont issus de plantes locales
          </p>
        </div>
        <div className="min-h-53.75 w-full bg-[#ECF9F1] rounded-[35px] border border-[#C6EBD6] p-5">
          <img
            src="/src/assets/icon-park-outline_traditional-chinese-medicine.png"
            alt=""
            className="mb-3"
          />
          <h1 className="text-xl md:text-[24px] font-semibold">
            Savoir traditionnel
          </h1>
          <p className="font-normal text-sm md:text-[16px] mt-2">
            Inspirés de remèdes malgaches transmis depuis des générations
          </p>
        </div>
        <div className="min-h-53.75 w-full bg-[#ECF9F1] rounded-[35px] border border-[#C6EBD6] p-5">
          <img
            src="/src/assets/icon-park-outline_traditional-chinese-medicine.png"
            alt=""
            className="mb-3"
          />
          <h1 className="text-xl md:text-[24px] font-semibold">
            Testé et approuvé
          </h1>
          <p className="font-normal text-sm md:text-[16px] mt-2">
            Chaque plante est soigneusement sélectionnée
          </p>
        </div>
      </div>
    </section>
  );
}

export default Carte;
