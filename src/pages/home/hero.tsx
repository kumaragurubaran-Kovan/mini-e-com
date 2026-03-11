function Hero() {
    return (
        <section className="bg-blue-800 py-16 px-8 h-120">
            <div className="max-w-7xl mt-12 mx-auto flex items-center justify-between">
                
                <div className="flex-1 text-white">
                    <p className="text-sm font-semibold mb-2 tracking-wide">Flat 20% Off</p>
                    <h1 className="text-5xl font-bold mb-4 leading-tight">
                        Organic<br />
                        Serum & Oil
                    </h1>
                    <p className="text-sm mb-6 max-w-md leading-relaxed opacity-90">
                        Nourish your skin with the finest organic ingredients. Our premium serums and oils are designed to rejuvenate, hydrate, and protect.
                    </p>
                    <button className="bg-yellow-300 text-gray-800 font-semibold px-8 py-3 rounded-full">
                        Shop Now
                    </button>
                </div>

                <div className="flex-1 flex items-center justify-end gap-4">
                    <div className="relative">
                        <div className="flex gap-4">
                            <div className="w-100  h-70 bg-white bg-opacity-20 rounded-lg backdrop-blur-sm border border-white border-opacity-30 flex items-center justify-center">
                                <img src="src\assets\hero.png" className=""/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero;