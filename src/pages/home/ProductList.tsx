function ProductList() {
    const products = [
        {
            id: 1,
            name: "Vitamin C Serum",
            price: "$23.00",
            originalPrice: "$28.00",
            rating: "4.9",
            image: ""
        },
        {
            id: 2,
            name: "Tea Tree Oil",
            price: "$25.70",
            originalPrice: "$30.00",
            rating: "4.8",
            image: ""
        },
        {
            id: 3,
            name: "Whitening Serum",
            price: "$27.00",
            originalPrice: "$32.00",
            rating: "4.7",
            image: ""
        },
        {
            id: 4,
            name: "Hyaluronic Acid",
            price: "$30.40",
            originalPrice: "$35.00",
            rating: "4.9",
            image: ""
        }
    ];

    return (
        <section className="py-16 px-8 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
                    Buy Skincare Serums
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-2xl overflow-hidden cursor-pointer border-1 border-blue-900"
                        >
                            <div className="bg-gray-200 h-64 flex items-center justify-center">
                                <span className="text-8xl">{product.image}</span>
                            </div>

                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                    {product.name}
                                </h3>

                                <div className="flex items-center gap-1 mb-3">
                                    <span className="text-yellow-400">⭐</span>
                                    <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                                    <span className="text-xs text-gray-500">(128 reviews)</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="text-2xl font-bold text-blue-500">
                                        {product.price}
                                    </span>
                                    <span className="text-sm text-gray-400 line-through">
                                        {product.originalPrice}
                                    </span>
                                </div>

                                <button className="w-full mt-4 bg-blue-500 text-white font-semibold py-3 rounded-full transition-all duration-300">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ProductList;
