import React from "react";

export const AddProduct = ({getAllProductsCB}) => {

    const [newProductName, setNewProductName] = React.useState("");

    const handleValueChange = (event) => {
        setNewProductName(event.target.value);
    }

    const handleAddProduct = async () => {
        try {
            const response = await fetch("/add_product", {
                method: 'POST',
                headers: {'Content-Type': 'application/json; charset=utf-8', 'Accept': 'application/json'},
                body: JSON.stringify({
                    "name": newProductName
                })
            })
            if (!response.ok) {
                // handle bad response
            }

            await response.json().then(
                getAllProductsCB(),
                setNewProductName("")
            );

        } catch (error) {
            // error handling
        }
    }

    return (
        <>
            <input
                type="text"
                id="product"
                value={newProductName}
                onChange={handleValueChange}
            />
            <button onClick={handleAddProduct}>
                Add
            </button>
        </>
    )
}