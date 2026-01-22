import type { Product } from '../pages/Home';
type ProductProps = {
    product: Product;
    addToCart: (product: Product) => void;
    viewDetails: (product: Product) => void;
}
const ProductComponent = ({ product, addToCart, viewDetails }: ProductProps) => {
    
    let image = product.image || 'https://placehold.co/600x400';

  return (
    <>
        <div className="bg-white rounded-lg shadow-md p-4 w-full h-full flex flex-col">
            <figure className="w-full h-auto flex justify-center items-center">
                <img src={image} alt="Product 1" loading="lazy" height={300} width={200} className=" rounded-lg" />
            </figure>
          <h2 className="text-lg font-bold mt-2">{product.name}</h2>
          <p className="text-gray-600 flex-grow">{product.description}</p>
          <p className="text-gray-600 font-semibold">${product.price}</p>
          <div className="flex justify-between items-center mt-4">
          <button className="bg-blue-500 text-white px-4 py-2 rounded-md" onClick={() => addToCart(product)}>Add to Cart</button>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-md cursor-pointer" onClick={() => viewDetails(product)}>View Details</button>
          </div>
        </div>
      
    </>
 
  );
};
export default ProductComponent;