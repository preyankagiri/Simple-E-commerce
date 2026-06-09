import React, { useEffect, useState } from 'react'


export default function Product() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true);
    //for the form
    const [newProduct, setNewProduct] = useState({
        title: '',
        price: '',
        description: '',
        image: '',
        category: ''
    });


    const [searchId, setSearchId] = useState('');
    const [searchedProduct, setSearchedProduct] = useState(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState('');


    const [editProduct, setEditProduct] = useState(null);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => response.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('API ERROR :', err);
                setLoading(false);
            });
    }, []);


    const handleChange = e => {
        setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
    };
    const handleAddProduct = () => {
        fetch('https://fakestoreapi.com/products', {
            method: 'POST',
            body: JSON.stringify({
                title: newProduct.title,
                price: parseFloat(newProduct.price),
                description: newProduct.description,
                image: newProduct.image,
                category: newProduct.category

            }),
            headers: {
                'Content-Type': 'application/json'
            }
        })

            .then(res => res.json())
            .then(data => {
                setProducts([...products, data]);
                setNewProduct({ title: '', price: '', description: '', image: '', category: '' });
                alert('Product added successfully!');
            })
            .catch(err => console.error('Add product error:', err));
    };

    const handleUpdateProduct = () => {
        fetch(`https://fakestoreapi.com/products/${editProduct.id}`, {
            method: 'PUT',
            body: JSON.stringify({
                title: editProduct.title,
                price: parseFloat(editProduct.price),
                description: editProduct.description,
                image: editProduct.image,
                category: editProduct.category
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then(res => res.json())
            .then(
                updated => {
                    setProducts(products.map(p => (p.id === updated.id ? updated : p)));
                    setSearchedProduct(updated);
                    setEditProduct(null);
                    alert('Product updated successfully ');
                })
            .catch(err => console.error('Update error:', err));
    };

    const handleSearch = () => {
        if (!searchId) return alert('Please enter a product ID');

        setSearchLoading(true);
        setSearchError('');
        setSearchedProduct(null);

        fetch(`https://fakestoreapi.com/products/${searchId}`)
            .then(res => {
                if (!res.ok) throw new Error('Product not found');
                return res.json();
            })
            .then(data => {
                setSearchedProduct(data);
                setSearchLoading(false);
            })
            .catch(err => {
                setSearchError(err.message);
                setSearchLoading(false);
            });
    };

    const handleDelete = () => {
        if (!searchedProduct) return;

        const confirmDelete = window.confirm('Are you sure you want to delete this product?');
        if (!confirmDelete) return;
        fetch(`https://fakestoreapi.com/products/${searchedProduct.id}`,{
            method: 'DELETE'
        })
        .then(res => res.json())
        .then(data => {
            setProducts(products.filter(p => p.id !== searchedProduct.id));

            setSearchedProduct(null);
            setEditProduct(null);

            alert('Product deleted successfully!');
        })
        .catch(err => console.error('Delete error:',err));
    }

    if (loading) {
        return <p className='text-center mt-10 text-xl font-semibold'>Loading products...</p>
    }
    return (
        <div className='p-6  w-full sm:w-150 md:w-250 '>

            {/* Search Product */}
            <div className='mb-6 flex items-center'>
                <input
                type = 'text'
                placeholder='Enter Product ID'
                value = {searchId}
                onChange = {e => setSearchId(e.target.value)}
                className='border p-2.5 rounded-1 shadow text-center w-40'
                />
                <button
                onClick = {handleSearch}
                className='bg-blue-500 text-white p-3 rounded-md hover:bg-blue-400'
                >
                    Search
                </button>

            </div>

            {searchLoading && <p>Loading searched product...</p>}
            {searchError && <p className='text-red-500'>{searchError}</p>}
            {searchedProduct &&(
                <div className='flex justify-start'>
                <div className='text-left mt-8 '>
                   <img
                   src = {searchedProduct.image}
                   alt = {searchedProduct.title}
                   className='w-80 h-48 object-contain mb-2'
                   />

                   <h2 className='text-xl w-100 font-semi'>{searchedProduct.title}</h2>
                   <p className='text-gray-600 mt-1 '>${searchedProduct.price}</p>
                    <button 
                    className=' bg-blue-500 text-white px-4 py-2 rounded mt-2'>View Product</button>
                    <button
                    onClick = {() => setEditProduct(searchedProduct)}
                    className='bg-yellow-500 text-white px-4 py-2 rounded mt-2 mr-2 ml-1.5'
                    >
                    Edit
                    </button>
                    <button
                    onClick={handleDelete}
                    className='bg-red-500 text-white px-4 py-2 rounded  mt-2 ml-0'
                    >
                     Delete
                    </button>
                  
                </div>
                </div>
            )}
                {editProduct && (
                <div className='mb-6 mt-10 p-4 h-100 text-gray-800 rounded shadow bg-yellow-100 w-140'>
                    <h2 className='text-2xl font-semibold mb-4'>Edit Profile</h2>
                   
                    <input 
                    type = 'text'
                    value = {editProduct.title}
                    onChange={e => setEditProduct({ ...editProduct,title:e.target.value })}
                    className='border p-3 mr-2 rounded text-center mb-3'
                    placeholder='Title'
                    />
                    <input 
                    type = 'number'
                    value = {editProduct.price}
                    onChange={e => setEditProduct({ ...editProduct,price:e.target.value })}
                    className='border p-3 mr-2 rounded text-center mb-3'
                    placeholder='Price'
                    />
                    <input 
                    type = 'text'
                    value = {editProduct.description}
                    onChange={e => setEditProduct({ ...editProduct,description:e.target.value })}
                    className='border p-3 mr-2 rounded text-center mb-3'
                    placeholder='Description'
                    />
                    <input 
                    type = 'text'
                    value = {editProduct.image}
                    onChange={e => setEditProduct({ ...editProduct,image:e.target.value })}
                    className='border p-3 mr-2 rounded text-center mb-3'
                    placeholder='Image URL'
                    />
                    <button
                    onClick={handleUpdateProduct}
                    className='bg-green-600 text-white px-4 py-2 rounded mt-3'
                    >
                       Update Product
                    </button>

                </div>
            )}
            <h1 className='text-3xl font-bold mb-6'>Products</h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                {products.map(product => (
                    <div
                        key={product.id}
                        className=' p-4 ml-3 rounded shadow hover:shadow-lg transition cursor-pointer'>
                        <img
                            src={product.image}
                            alt={product.title}
                            className='w-full h-48 object-contain'
                        />
                        <h2 className='mt-2 font-semibold'>{product.title}</h2>
                        <p className='text-gray-600 text-sm mt-1 '>${product.price}</p>
                        <button className='mt-3 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-400 cursor-pointer'>View Product</button>
                    </div>
                ))}

            </div>
            <div className='mb-6 mt-10 p-4 h-100  text-gray-800 rounded shadow  bg-blue-200 w-140 '>
                <h2 className='text-xl font-semibold mb-8'>Add New Product</h2>
                <input
                    type='text'
                    name='title'
                    placeholder='Title'
                    value={newProduct.title}
                    onChange={handleChange}
                    className='border p-3 mr-2 rounded text-center hover:shadow-lg transition mb-3'
                />

                <input

                    type='number'
                    name='price'
                    placeholder='Price'
                    value={newProduct.price}
                    onChange={handleChange}
                    className='border p-3 mr-2 rounded text-center hover:shadow-lg transition mb-3'
                />

                <input
                    type='text'
                    name='description'
                    placeholder='Description'
                    value={newProduct.description}
                    onChange={handleChange}
                    className='border p-3 mr-2 rounded text-center hover:shadow-lg transition mb-3'
                />
                <input
                    type='text'
                    name='image'hover:shadow-lg transition mb-3
                    placeholder='Image URL'
                    value={newProduct.image}
                    onChange={handleChange}
                    className='border p-3 mr-2 rounded text-center hover:shadow-lg transition mb-3'
                />
                <button
                    onClick={handleAddProduct}
                    className='mt-4 bg-blue-500 text-white px-4 py-2 rounded'>
                    Add Product
                </button>
            </div>

        
        </div>
    );
}