
import { useState } from 'react';
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import { useQuery } from '@tanstack/react-query';
import ProductComponent from '../components/Product';
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

const Home = () => {
  const [cart, setCart] = useState<Product[]>([]);  
  const navigate = useNavigate();

  const getProducts = async () => {
    const response = await fetch('https://fakestoreapi.com/products',{
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    const data = await response.json();
    return data;
  };

  const {data:products, isLoading,isError,isSuccess} = useQuery({
    queryKey: ['products'],
    queryFn: () => getProducts(),

  });
 


  const addToCart = (product: Product) => {
    let cart = localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart') || '[]') : [];
    const updatedCart = [...cart, product];
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCart(updatedCart);
    console.log(cart);
  };
 
  const viewDetails = (product: Product) => {
    console.log(product);
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <>
    <header className="bg-gray-100 p-4">
      <div className="container mx-auto my-4">
        <div className="flex justify-between items-center">
          <div className="">
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-gray-600">Welcome to the products page</p>
          </div>
          <div className="">
          <FaShoppingCart className="text-2xl text-blue-500" />
          {cart.length > 0 && <span className="text-sm text-gray-600">({cart.length})</span>}
          </div>
        </div>
      </div>
      </header>
      <div className="container mx-auto mt-5" > 
        {isLoading && <Loader size="lg" color="blue" fullScreen={true} message="Loading products..." />}
        {isError && <div className="text-center text-red-600">Error loading products</div>}
        {isSuccess && products.length === 0 && <div className="text-center text-gray-600">No products found</div>}
        {isSuccess && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 my-5 items-stretch">  
            {products.map((product: any) => (
              <ProductComponent key={product.id} product={product} addToCart={addToCart} viewDetails={viewDetails} />
            ))}
          </div>
        )}
        </div>
      </>
    );
  };

  export default Home;
