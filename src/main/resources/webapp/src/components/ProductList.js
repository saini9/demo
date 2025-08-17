import React from "react";

export const ProductList = (props) => {

    return (
        <ul>
            {props.products.map(product =>
                <li key={product.id}>{product.name}</li>
            )}
        </ul>
    )
}