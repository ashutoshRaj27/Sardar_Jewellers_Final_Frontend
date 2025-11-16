import React from 'react';
// ✅ UPDATED IMPORTS: useNavigate और updateItemQuantity के लिए
import { useShop } from '../context/ShopContext'; 
import { Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // ✅ NEW: नेविगेशन के लिए

const CartPage: React.FC = () => {
  // ✅ UPDATED DESTRUCTURING: updateItemQuantity को useShop से निकालें
  const { cartItems, removeItemFromCart, updateItemQuantity } = useShop(); 
  const navigate = useNavigate(); // ✅ NEW: useNavigate hook

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // ✅ NEW: Checkout के लिए फंक्शन
  const handleCheckout = () => {
    navigate('/checkout'); // 'checkout' को अपने actual route से बदलें
  };

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        
        <div className="text-center p-10 ">
            <p className="text-lg text-gray-600">Your cart is currently empty.</p>
        </div>

      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                // ✅ UPDATED: flex layout को थोड़ा adjust किया
                className="flex items-center p-4 border rounded-lg bg-white shadow-sm" 
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div className="flex-grow ml-4">
                  <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                  <p className="text-gray-600">Price: ₹{item.price.toFixed(2)}</p>
                </div>
                
                {/* ✅ NEW: Quantity Control */}
                <div className="flex items-center space-x-2 mr-4 min-w-[120px]">
                  <button
                    onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="p-1 border rounded bg-gray-100 hover:bg-gray-200 transition disabled:opacity-50"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => {
                      const newQuantity = parseInt(e.target.value);
                      if (!isNaN(newQuantity) && newQuantity >= 1) {
                        updateItemQuantity(item.id, newQuantity);
                      }
                    }}
                    className="w-12 text-center border rounded p-1"
                  />
                  <button
                    onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                    className="p-1 border rounded bg-gray-100 hover:bg-gray-200 transition"
                  >
                    +
                  </button>
                </div>
                
                {/* Total price and Remove button */}
                <div className="ml-auto flex items-center space-x-4">
                  <span className="font-bold text-lg min-w-[80px] text-right text-amber-800">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeItemFromCart(item.id)}
                    className="p-2 text-red-500 hover:text-red-700 transition"
                    aria-label={`Remove ${item.title} from cart`}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1 p-6 border rounded-lg bg-white shadow-lg h-fit sticky top-28">
            <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">Order Summary</h2>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Items ({cartItems.length})</span>
              <span className="font-medium">₹{totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-gray-600">Shipping</span>
              <span className="font-medium text-green-600">FREE</span>
            </div>
            <div className="flex justify-between border-t pt-4 text-xl font-bold text-amber-800">
              <span>Total Amount</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>
            {/* ✅ UPDATED BUTTON: handleCheckout फंक्शन कॉल करें */}
            <button
              onClick={handleCheckout} 
              className="w-full mt-6 bg-amber-700 text-white py-3 rounded-md hover:bg-amber-800 transition duration-300 font-semibold"
            >
              Process to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;