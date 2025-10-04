import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components";
import { CONTACT_INFO } from "../constants/data";

const uploadToCloud = (file) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const fakeUrl = `https://fakecloud.storage.com/${Date.now()}-${file.name}`;
      resolve(fakeUrl);
    }, 1000);
  });
};

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { product, quantity, totalPrice } = location.state || {};

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [country, setCountry] = useState("");
  const [paidSlipNumber, setPaidSlipNumber] = useState("");
  const [paidSlip, setPaidSlip] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!product) {
    navigate("/");
    return null;
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPaidSlip(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    let paidSlipUrl = "";
    if (paidSlip) {
      paidSlipUrl = await uploadToCloud(paidSlip);
    }

    const message = encodeURIComponent(`
      🛒 *New Order Notification* 🛒

      📦 *Order Details*
      ---------------------------
      🏷️ Product: ${product.name}
      🔢 Quantity: ${quantity}
      💰 Total Price: $${totalPrice}

      👤 *Customer Information*
      ---------------------------
      👤 Name: ${name}
      📧 Email: ${email}
      📱 WhatsApp: ${whatsappNumber}
      🏠 Shipping Address:
      ${shippingAddress}
      🌍 Country: ${country}

      💳 *Payment Information*
      ---------------------------
      🧾 Pay Slip Number: ${paidSlipNumber}
      🖼️ Paid Slip Image: ${paidSlipUrl}

      Thank you for your order! We'll process it as soon as possible.
          `);

    const whatsappUrl = `https://wa.me/${CONTACT_INFO.WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, "_blank");

    setIsSubmitting(false);
    alert("Order details sent to WhatsApp!");
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen py-16 font-sans bg-gray-50">
      <div className="w-full max-w-3xl p-4 bg-white rounded-lg shadow-lg md:p-8">
        <h1 className="mb-8 text-3xl font-light text-center text-gray-800">
          Checkout
        </h1>
        <div className="flex flex-col gap-8 md:flex-row md:space-x-8">
          <div className="order-1 mb-8 md:order-2 md:mb-0 md:w-1/2">
            <div className="p-6 rounded-lg bg-gray-100/50">
              <h2 className="mb-6 text-xl font-semibold text-gray-800">
                Order Summary
              </h2>
              <div className="flex items-center mb-6 space-x-4">
                <img
                  src={product.imgURL}
                  alt={product.name}
                  className="object-cover w-24 h-24 rounded-md"
                />
                <div>
                  <p className="text-lg font-medium text-gray-800">
                    {product.name}
                  </p>
                  <p className="text-sm text-gray-600">Quantity: {quantity}</p>
                  <p className="text-sm text-gray-600">
                    Price: LKR {product.price}
                  </p>
                </div>
              </div>
              <div className="pt-4 mt-6 border-t border-gray-200">
                <div className="flex justify-between">
                  <p className="text-sm font-medium text-gray-600">Subtotal</p>
                  <p className="text-sm font-medium text-gray-800">
                    LKR {totalPrice}
                  </p>
                </div>
                <div className="flex justify-between mt-2">
                  <p className="text-sm font-medium text-gray-600">Shipping</p>
                  <p className="text-sm font-medium text-gray-800">Free</p>
                </div>
                <div className="flex justify-between pt-4 mt-4 border-t border-gray-200">
                  <p className="text-base font-semibold text-gray-800">Total</p>
                  <p className="text-base font-semibold text-gray-800">
                    LKR {totalPrice}
                  </p>
                </div>
              </div>
              <div className="p-4 mt-6 rounded-md bg-blue-50">
                <p className="text-sm leading-relaxed text-blue-800">
                  To purchase this product, please pay LKR{totalPrice} to:
                  <br />
                  <br />
                  Name: Balasooriya B KC K
                  <br />
                  Account number: 024020396475
                  <br />
                  Bank: Hatton National Bank PLC
                  <br />
                  {/* Branch: Kiribathgoda, Sri Lanka */}
                  <br />
                  Thank you!
                </p>
              </div>
            </div>
          </div>

          <div className="order-2 md:order-1 md:w-1/2">
            <form onSubmit={handleSubmit} className="px-4 space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block mb-2 text-sm font-medium text-gray-600"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-gray-700 border-b border-gray-300 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-gray-600"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-gray-700 border-b border-gray-300 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label
                  htmlFor="whatsappNumber"
                  className="block mb-2 text-sm font-medium text-gray-600"
                >
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  id="whatsappNumber"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-gray-700 border-b border-gray-300 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label
                  htmlFor="shippingAddress"
                  className="block mb-2 text-sm font-medium text-gray-600"
                >
                  Shipping Address
                </label>
                <textarea
                  id="shippingAddress"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500"
                  rows="3"
                ></textarea>
              </div>
              <div>
                <label
                  htmlFor="country"
                  className="block mb-2 text-sm font-medium text-gray-600"
                >
                  Country
                </label>
                <input
                  type="text"
                  id="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-gray-700 border-b border-gray-300 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label
                  htmlFor="paidSlipNumber"
                  className="block mb-2 text-sm font-medium text-gray-600"
                >
                  Pay Slip Number
                </label>
                <input
                  type="text"
                  id="paidSlipNumber"
                  value={paidSlipNumber}
                  onChange={(e) => setPaidSlipNumber(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-gray-700 border-b border-gray-300 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label
                  htmlFor="paidSlip"
                  className="block mb-2 text-sm font-medium text-gray-600"
                >
                  Paid Slip Image
                </label>
                <input
                  type="file"
                  id="paidSlip"
                  accept="image/*"
                  onChange={handleFileChange}
                  required
                  className="w-full px-3 py-2 text-sm text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500"
                />
                {paidSlip && (
                  <p className="mt-2 text-sm text-gray-600">
                    File selected: {paidSlip.name}
                  </p>
                )}
              </div>
              <Button
                label={isSubmitting ? "Sending..." : "Place Order"}
                type="submit"
                disabled={isSubmitting}
                className="w-full px-4 py-2 mt-6 text-sm text-white transition-colors bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:bg-indigo-400"
              />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
