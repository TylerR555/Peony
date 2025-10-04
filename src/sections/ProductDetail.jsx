import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../constants";
import { Button } from "../components";
import { arrowRight } from "../assets/icons";

const ProductDetail = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.name === decodeURIComponent(name));
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return <div>Product not found</div>;
  }

  const handleQuantityChange = (e) => {
    setQuantity(Math.max(1, parseInt(e.target.value) || 1));
  };

  const totalPrice = (product.price * quantity).toFixed(2);

  const handleCheckout = () => {
    navigate("/checkout", {
      state: {
        product: {
          ...product,
          imgURL: product.imgURL,
        },
        quantity,
        totalPrice,
      },
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen py-16 font-palanquin padding">
      <div className="grid w-full max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
        <div className="flex items-center justify-center">
          <div className="relative w-full pt-[100%] my-8 overflow-hidden rounded-lg shadow-lg">
            <img
              src={Array.isArray(product.imgURL) ? product.imgURL[selectedImage] : product.imgURL}
              alt={product.name}
              className="absolute inset-0 object-cover w-full h-full"
            />
          </div>
          <div className="flex space-x-2 mt-4">
            {Array.isArray(product.imgURL) && product.imgURL.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-16 h-16 border-2 ${
                  selectedImage === index ? 'border-blue-500' : 'border-gray-300'
                } rounded-md overflow-hidden`}
              >
                <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="mb-4 text-4xl font-bold font-italiana">
            {product.name}
          </h1>
          <p className="mb-4 text-2xl font-medium text-coral-red font-montserrat">
            ${product.price}
          </p>
          <p className="mb-6 text-lg text-gray-600 font-palanquin">
            {product.description ||
              "Elevate your style with our exquisite hair clip, meticulously crafted to add a touch of elegance to any hairstyle. Perfect for both casual and formal occasions."}
          </p>

          <div className="mb-4">
            <label
              htmlFor="quantity"
              className="block mb-2 text-sm font-medium text-gray-700"
            >
              Quantity:
            </label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              min="1"
              value={quantity}
              onChange={handleQuantityChange}
              className="w-20 px-3 py-2 text-gray-700 border rounded-md focus:outline-none focus:ring-2 focus:ring-coral-red"
            />
          </div>

          <p className="mb-4 text-lg font-bold font-palanquin">
            Total: LKR {totalPrice}
          </p>

          <div className="flex justify-start">
            <Button
              label="Checkout"
              iconURL={arrowRight}
              onClick={handleCheckout}
              className="px-4 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
