import { useNavigate } from "react-router-dom";

const PopularHairClipCard = ({ imgURL, name, price }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/products/${encodeURIComponent(name)}`);
  };

  return (
    <div
      className="flex flex-col w-full max-w-sm mx-auto overflow-hidden transition-all duration-300 bg-white border border-gray-200 rounded-lg shadow-lg cursor-pointer hover:shadow-xl hover:border-coral-red"
      onClick={handleClick}
    >
      <div className="relative overflow-hidden group">
        <img
          src={imgURL}
          alt={name}
          className="object-cover object-center w-full h-64 transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 transition-all duration-300 bg-black bg-opacity-0 group-hover:bg-opacity-10" />
      </div>

      <div className="p-4">
        <h3 className="mb-2 text-xl font-semibold leading-tight text-gray-800 font-italiana">
          {name}
        </h3>
        <p className="text-lg font-medium font-montserrat text-coral-red">
          LKR {price}
        </p>
      </div>
    </div>
  );
};

export default PopularHairClipCard;
