
function Temoignage() {

  const temoignages = [
    {
      initiales: "RM",
      nom: "Tojo M., Tana",
      role: "Client satisfait",
      message: "J'ai utilisé les produits Tselabaratra et je suis vraiment satisfait de leur qualité."
    },
    {
      initiales: "LM",
      nom: "Lova M., Tana",
      role: "Client satisfait",
      message: "J'ai utilisé les produits Tselabaratra et je suis vraiment satisfait de leur qualité."
    },
    {
      initiales: "SM",
      nom: "Soa M., Tana",
      role: "Client satisfait",
      message: "J'ai utilisé les produits Tselabaratra et je suis vraiment satisfait de leur qualité."
    }
  ];

  return (
    <section className="overflow-hidden w-full">

      <div className="text-center mb-8">
        <p className="uppercase text-[18px] text-[#143D2699]">
          Témoignages
        </p>

        <h1 className="text-[48px] font-bold">
          Ils nous ont fait
          <span className="text-green-800"> confiance</span>
        </h1>
      </div>

      <div className="flex w-max animate-[scroll_18s_linear_infinite] hover:[animation-play-state:paused]">

        {[0, 1, 2, 3].map((groupe) => (
          <div
            key={groupe}
            className="flex shrink-0 gap-4 pr-4"
          >

            {temoignages.map((temoignage, index) => (
              <div
                key={index}
                className="w-70 min-h-35 shrink-0 rounded-2xl border border-green-100 bg-green-50 p-4"
              >

                <p className="text-sm text-gray-500 mb-4">
                  {temoignage.message}
                </p>

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 shrink-0 rounded-xl bg-purple-200 flex items-center justify-center">
                    <span className="text-purple-700 font-bold">
                      {temoignage.initiales}
                    </span>
                  </div>

                  <div>
                    <p className="font-semibold text-sm">
                      {temoignage.nom}
                    </p>

                    <p className="text-xs text-gray-400">
                      {temoignage.role}
                    </p>

                    <p className="text-yellow-400 text-sm">
                      ★★★★★
                    </p>
                  </div>

                </div>

              </div>
            ))}

          </div>
        ))}

      </div>

      <style>
        {`
          @keyframes scroll {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(-50%);
            }
          }
        `}
      </style>

    </section>
  );
}

export default Temoignage;
