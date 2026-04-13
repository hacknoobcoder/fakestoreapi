    import { useEffect, useState } from "react";

    function FakeStoreApi(productIndex) {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
        .then((res) => res.json())
        .then((res) => {
            setData(res[productIndex]); // get single product
        });
    }, [productIndex]);

    return data;
    }

    export default FakeStoreApi;

