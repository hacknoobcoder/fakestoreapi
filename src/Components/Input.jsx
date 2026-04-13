    import React, { useEffect, useState } from "react";

    function Input() {
    const [search, setSearch] = useState("");
    const [products, setProducts] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetch API
    useEffect(() => {
        setLoading(true);
        fetch("https://fakestoreapi.com/products")
        .then((res) => res.json())
        .then((data) => {
            setProducts(data);
            setFiltered(data);
            setLoading(false);
        })
        .catch(() => {
            setError("Failed to fetch products");
            setLoading(false);
        });
    }, []);

    // Search filter
    useEffect(() => {
        const result = products.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
        );
        setFiltered(result);
    }, [search, products]);

    return (
        <div className="min-h-screen bg-gray-100 p-5">
        <h1 className="text-3xl font-bold text-center mb-6">
            🛒 Search Products
        </h1>

        {/* Search Box */}
        <div className="flex justify-center mb-6">
            <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
        </div>

        {/* Loading */}
        {loading && (
            <p className="text-center text-blue-500 font-semibold">
            Loading products...
            </p>
        )}

        {/* Error */}
        {error && (
            <p className="text-center text-red-500 font-semibold">{error}</p>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {!loading &&
            !error &&
            filtered.map((item) => (
                <div
                key={item.id}
                className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
                >
                <img
                    src={item.image}
                    alt={item.title}
                    className="h-40 w-full object-contain mb-3"
                />
                <h2 className="text-sm font-semibold line-clamp-2">
                    {item.title}
                </h2>
                <p className="text-green-600 font-bold mt-2">
                    ₹ {item.price}
                </p>

                                <p className="text-green-600 font-bold mt-2 underline">
                                    
                    {item.description}
                </p>
                </div>
            ))}
        </div>
        </div>
    );
    }

    export default Input;