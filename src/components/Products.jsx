import { useState, useEffect } from "react";

const Products = () => {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productImage, setProductImage] = useState("");
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [];
    setAllProducts(savedProducts);
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(allProducts));
  }, [allProducts]);

  const addProduct = () => {
    if (!productName || !productPrice) return alert("Please fill all required fields!");

    let newProduct = {id: Date.now(), productName, productPrice, productDescription, productImage,};

    setAllProducts([...allProducts, newProduct]);
    setProductName("");
    setProductPrice("");
    setProductDescription("");
    setProductImage("");
  };

  const deleteProduct = (id) => {
    setAllProducts(allProducts.filter((p) => p.id !== id));
  };
  const editProduct = (id) => {
    const productToEdit = allProducts.find((p) => p.id === id);
    setProductName(productToEdit.productName);
    setProductPrice(productToEdit.productPrice);
    setProductDescription(productToEdit.productDescription);
    setProductImage(productToEdit.productImage);
    setAllProducts(allProducts.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-primary-100 p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">MiniMart</h1>
      <form className="bg-primary shadow-md p-4 mb-6 max-w-md mx-auto rounded" onSubmit={(e) => {e.preventDefault(); addProduct();}}>
        <input className="w-full p-2 border rounded mb-2" placeholder="Product Name" value={productName} onChange={(e) => setProductName(e.target.value)}/>

        <input type="number" className="w-full p-2 border rounded mb-2" placeholder="Product Price" value={productPrice} onChange={(e) => setProductPrice(e.target.value)}/>

        <input
          className="w-full p-2 border rounded mb-2" placeholder="Product Description" value={productDescription} onChange={(e) => setProductDescription(e.target.value)}/>

        <input className="w-full p-2 border rounded mb-2" placeholder="Image URL" value={productImage} onChange={(e) => setProductImage(e.target.value)}/>

        <button type="submit" className="bg-primary-500 text-white px-4 py-2 rounded w-full"> Add Product </button>
      </form>

      <div className="grid gap-4 md:grid-cols-2 border border-2-danger">
        {allProducts.map((product) => (
          <div key={product.id}bclassName="bg-white shadow-md rounded p-4 flex flex-col items-center">
            {product.productImage && (<img src={product.productImage} alt={product.productName} className="w-32 h-32 object-cover mb-2"/>)}
            <h2 className="text-lg font-bold">{product.productName}</h2>
            <p className="text-gray-600">₦{product.productPrice}</p>
            <p className="text-sm mb-2">{product.productDescription}</p>
            <div className="flex gap-2">
              <button onClick={() => editProduct(product.id)} className="bg-yellow-500 text-white px-3 py-1 rounded"> Edit</button>
              <button onClick={() => deleteProduct(product.id)} className="bg-danger-500 text-white px-3 py-1 rounded"> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;