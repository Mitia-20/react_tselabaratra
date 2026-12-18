
function Faqs() {
    return (
        <section className="px-4 sm:px-6 md:pl-10 lg:pl-20 overflow-hidden" id="faq">

            <div className="h-auto flex flex-col md:flex-row items-start gap-8">
                <div className="flex flex-col gap-3.75 flex-1 min-w-0 w-full">
                    <div className="flex flex-col gap-2.25">
                        <p className="text-sm sm:text-base md:text-[18px] tracking-wide uppercase text-[#143D2699]">
                            Questions Fréquentes
                        </p>
                        <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] tracking-wide leading-tight">
                            Une question ? Nous y répondons ici.
                        </h1>
                    </div>
                    <div className="w-full flex flex-col gap-4">
                        <details className="rounded-3xl border-[1.8px] p-4 sm:p-5 bg-[#D9F2E4] border-[#2E8B5733]">
                            <summary className="list-none cursor-pointer font-semibold text-base sm:text-lg md:text-xl lg:text-[25px] tracking-wide text-[#143D26]">
                                + Ces plantes sont-elles vraiment efficaces ?
                            </summary>
                            <p className="mt-4 leading-relaxed text-base sm:text-lg md:text-xl lg:text-[24px] tracking-wide text-[#143D26B2]">
                                Oui, nos plantes sont issues de traditions médicinales malgaches transmises depuis des générations.
                            </p>
                        </details>
                        <details className="rounded-3xl border-[1.8px] p-4 sm:p-5 bg-green-100 border-[#2E8B5733]">
                            <summary className="list-none cursor-pointer font-semibold text-base sm:text-lg md:text-xl lg:text-[25px] tracking-wide text-[#143D26]">
                                + Comment utiliser les plantes achetées ?
                            </summary>
                            <p className="mt-4 leading-relaxed text-base sm:text-lg md:text-xl lg:text-[24px] tracking-wide text-[#143D26B2]">
                                Oui, nos plantes sont issues de traditions médicinales malgaches transmises depuis des générations.
                            </p>
                        </details>
                        <details className="rounded-3xl border-[1.8px] p-4 sm:p-5 bg-green-100 border-[#2E8B5733]">
                            <summary className="list-none cursor-pointer font-semibold text-base sm:text-lg md:text-xl lg:text-[25px] tracking-wide text-[#143D26]">
                                + Puis-je acheter sans créer de compte ?
                            </summary>
                            <p className="mt-4 leading-relaxed text-base sm:text-lg md:text-xl lg:text-[24px] tracking-wide text-[#143D26B2]">
                                Oui, nos plantes sont issues de traditions médicinales malgaches transmises depuis des générations.
                            </p>
                        </details>
                        <details className="rounded-3xl border-[1.8px] p-4 sm:p-5 bg-green-100 border-[#2E8B5733]">
                            <summary className="list-none cursor-pointer font-semibold text-base sm:text-lg md:text-xl lg:text-[25px] tracking-wide text-[#143D26]">
                                + Expédiez-vous partout à Madagascar ?
                            </summary>
                            <p className="mt-4 leading-relaxed text-base sm:text-lg md:text-xl lg:text-[24px] tracking-wide text-[#143D26B2]">
                                Oui, nos plantes sont issues de traditions médicinales malgaches transmises depuis des générations.
                            </p>
                        </details>
                        <details className="rounded-3xl border-[1.8px] p-4 sm:p-5 bg-green-100 border-[#2E8B5733]">
                            <summary className="list-none cursor-pointer font-semibold text-base sm:text-lg md:text-xl lg:text-[25px] tracking-wide text-[#143D26]">
                                + Vos produits sont-ils bio ?
                            </summary>
                            <p className="mt-4 leading-relaxed text-base sm:text-lg md:text-xl lg:text-[24px] tracking-wide text-[#143D26B2]">
                                Oui, nos plantes sont issues de traditions médicinales malgaches transmises depuis des générations.
                            </p>
                        </details>
                    </div>
                </div>
                <div className="hidden md:flex w-[35%] shrink-0 justify-center items-start">
                    <img
                        src="/src/assets/Fleur_3.png"
                        alt=""
                        className="w-full scale-125 object-contain translate-y-19"
                    />
                </div>
            </div>
        </section>
    );
}

export default Faqs;
