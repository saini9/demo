import {ProductList} from "./ProductList";
import {AddProduct} from "./AddProduct";
import React from "react";

function App() {
    const [products, setProducts] = React.useState([]);

    React.useEffect(() => {
        getAllProducts();
    }, []);

    const getAllProducts = async () => {
        try {
            const response = await fetch("/get_products", {
                method: 'GET'
            })
            if (!response.ok) {
                // handle bad response
                return;
            }

            const result = await response.json();
            setProducts(result);

        } catch (error) {
            // handle errors
        }

    }

    return (
        <div>
            <AddProduct getAllProductsCB={getAllProducts}/>
            <ProductList products={products}/>
        </div>
    );
}

export default App;
