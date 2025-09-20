interface ProductCardProps {
  name: string;
  price: string;
  image: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, price, image }) => {
  return (
    <div className="border rounded-lg p-4 shadow-md">
      <img src={image} alt={name} className="w-full h-48 object-cover rounded" />
      <h2 className="text-xl font-semibold mt-2">{name}</h2>
      <p className="text-gray-700 mt-1">{price}</p>
    </div>
  );
};

export default ProductCard;
