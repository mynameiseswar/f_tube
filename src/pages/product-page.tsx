import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
const ProductPage = () => {

    const { state } = useLocation();
    const navigate = useNavigate();
    return (
        <div className="container mx-auto mt-5 flex justify-center flex-col justify-items-center items-center gap-4 flex-wrap" >
            <h1 className="text-2xl font-bold">{state.product.name}</h1>
            <p className="text-gray-600">{state.product.description}</p>
            <p className="text-gray-600">${state.product.price}</p>
            <img src={state.product.image} alt={state.product.name} width={400} height={400} className=" object-cover rounded-lg" />
            <button className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer" onClick={() => navigate('/')}> Back to Products</button>
        </div>
    );
};

export default ProductPage;