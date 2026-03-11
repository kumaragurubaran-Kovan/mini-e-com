function Header() {
    return (
        <nav className="bg-gradient-to-r from-yellow-200 to-yellow-300 px-8 py-4 shadow-md">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-gray-800">Organmy</span>
                </div>

                <div className="flex items-center gap-8">
                    <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
                        Shop
                    </a>
                    <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
                        About Us
                    </a>
                </div>

                <div className="flex items-center gap-6">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-64 pl-10 pr-4 py-2 rounded-full bg-white bg-opacity-70 border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-all"
                        />
                        <svg
                            className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Header;