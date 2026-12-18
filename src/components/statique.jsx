
function Statistique() {
  return (
    <section className="px-4">

      <div className="w-full max-w-160 mx-auto rounded-3xl md:rounded-full border-2 md:border-3 border-dashed border-[#2E8B5766] flex flex-col sm:flex-row justify-between items-center divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[#194D30] py-4 px-4 sm:px-6 md:px-12.5">
        <div className="w-full sm:flex-1 text-center py-3 sm:py-0">
          <h1 className="text-[#143D26] font-bold text-2xl md:text-[32px]">
            50 +
          </h1>
          <p className="text-[#143D26] text-sm md:text-[16px] font-normal">
            Produits
          </p>
        </div>
        <div className="w-full sm:flex-1 text-center py-3 sm:py-0">
          <h1 className="text-[#143D26] font-bold text-2xl md:text-[32px]">
            100 +
          </h1>
          <p className="text-[#143D26] text-sm md:text-[16px] font-normal">
            Revendeurs
          </p>
        </div>
        <div className="w-full sm:flex-1 text-center py-3 sm:py-0">
          <h1 className="text-[#143D26] font-bold text-2xl md:text-[32px]">
            50k +
          </h1>
          <p className="text-[#143D26] text-sm md:text-[16px] font-normal">
            Clients
          </p>
        </div>
      </div>
    </section>
  );
}

export default Statistique;
