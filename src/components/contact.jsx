
function Conctact() {
    return ( 
    <section className="mx-auto mb-20 m-4 sm:m-8 lg:m-20" id="contact">

        <div className="mx-auto flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-6">

            <div className="w-full lg:w-1/2 min-w-0">
                <p className="text-[#2E8B57] text-sm font-medium uppercase mb-6">
                    Nous contacter
                </p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A1F13] uppercase mb-10">
                    Contactez-nous
                </h1>
                <form className="flex flex-col gap-5">
                    <div className="bg-[#FAFDFC] border border-[#D5F0E4] rounded-2xl px-5 py-3">
                        <label className="block text-sm text-gray-500">
                            Nom complet
                        </label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            className="w-full bg-transparent text-lg sm:text-xl md:text-2xl text-[#101010]"
                        />
                    </div>
                    <div className="bg-[#FAFDFC] border border-[#D5F0E4] rounded-2xl px-5 py-3">
                        <label className="block text-sm text-gray-500">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="johndoe@gmail.com"
                            className="w-full min-w-0 bg-transparent outline-none text-lg sm:text-xl md:text-2xl text-[#101010]"
                        />
                    </div>
                    <div className="bg-[#FAFDFC] border border-[#D5F0E4] rounded-2xl px-5 py-3">
                        <label className="block text-sm text-gray-500">
                            Message
                        </label>
                        <textarea
                            placeholder="Votre message..."
                            className="w-full h-28 resize-none bg-transparent outline-none text-lg sm:text-xl md:text-2xl text-[#101010]"
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-[#2E8B57] hover:bg-[#267449] text-white text-lg sm:text-xl md:text-2xl font-semibold py-4 rounded-full transition duration-300"
                    >
                        Envoyer
                    </button>

                </form>
            </div>
            <div className="relative z-0 w-full lg:w-1/2 min-h-87.5 sm:min-h-100 lg:min-h-95 flex items-center justify-center">

                <img
                    src="/src/assets/Fleur_1.png"
                    alt=""
                    className="absolute w-[50%] max-w-100 h-auto object-contain top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 lg:w-160 lg:max-w-none lg:h-189 lg:top-1/3 lg:left-1/3 lg:-translate-x-1/3 lg:-translate-y-1/3"
                />
                <div className="relative z-10 w-full max-w-95 bg-white/60 backdrop-blur-xl rounded-[25px] border border-white/70 shadow-lg p-5 sm:p-6">

                    <div className="flex items-center gap-3 mb-6 min-w-0">
                        <img src="/src/assets/hugeicons_mail-02.png" alt="" className="w-7 h-7 object-contain shrink-0"/>
                        <p className="min-w-0 break-all text-base sm:text-xl md:text-2xl font-Regular">
                            contact@tselabaratra.mg
                        </p>
                    </div>
                    <div className="flex items-center gap-3 mb-6 min-w-0">
                        <img src="/src/assets/akar-icons_location.png" alt="" className="w-7 h-7 object-contain shrink-0"/>
                        <p className="min-w-0 text-base sm:text-xl md:text-2xl font-Regular">
                            Itaosy, Ambanilalana
                        </p>
                    </div>
                    <div className="flex items-center gap-3 min-w-0">
                        <img src="/src/assets/proicons_phone.png" alt="" className="w-7 h-7 object-contain shrink-0"/>
                        <p className="min-w-0 text-base sm:text-xl md:text-2xl font-Regular">
                            +261 32 77 545 71
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
}

export default Conctact;
