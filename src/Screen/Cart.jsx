import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector, useDispatch } from "react-redux";
import { Trash2, ShoppingBag } from "lucide-react";
import { removeFromCart } from "../Store/appSlice";

const Cart = () => {
  const cartData = useSelector((store) => store.app.cart);
  const dispatch = useDispatch();

  const cartItems = Object.values(cartData);
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="mb-10 flex items-center gap-3 text-3xl font-semibold tracking-tight text-gray-900">
          <ShoppingBag className="text-indigo-600" />
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-24 text-center shadow-sm">
            <p className="text-lg font-medium text-gray-500">
              Your cart is empty
            </p>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-24 w-28 rounded-xl object-cover"
                  />

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="text-base font-semibold leading-snug text-gray-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        By {item.instructor}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center gap-4 text-sm font-semibold text-indigo-600">
                      <span>{item.rating} ★</span>
                      <span className="font-normal text-gray-400">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between">
                    <span className="text-lg font-bold text-gray-900">
                      ₹{item.price}
                    </span>
                    <button
                      onClick={() =>
                        dispatch(removeFromCart({ id: item.id }))
                      }
                      className="rounded-full p-2 text-red-500 transition-all hover:bg-red-50 hover:scale-105"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-gray-800">
                Order Summary
              </h2>

              <div className="mb-8 text-4xl font-bold text-gray-900">
                ₹{totalPrice.toFixed(2)}
              </div>

              <button className="mb-6 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-3 font-semibold text-white shadow-md transition-all hover:shadow-lg hover:from-indigo-700 hover:to-blue-700">
                Checkout Now
              </button>

              <div className="border-t pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Promotions
                </p>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Enter coupon"
                    className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                  />
                  <button className="rounded-lg bg-gray-100 px-5 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-200">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
