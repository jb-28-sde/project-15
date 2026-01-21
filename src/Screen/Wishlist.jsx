import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector, useDispatch } from "react-redux";
import { Trash2, ShoppingCart, HeartOff } from "lucide-react";
import { removeFromWishlist, addToCart } from "../Store/appSlice";

const Wishlist = () => {
  const wishlistData = useSelector((store) => store.app.wishlist);
  const dispatch = useDispatch();

  const wishlistItems = Object.values(wishlistData);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="mb-10 flex items-center gap-3 text-3xl font-semibold tracking-tight text-gray-900">
          My Wishlist
          <span className="text-lg font-normal text-gray-400">
            ({wishlistItems.length})
          </span>
        </h1>

        {wishlistItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white py-24 shadow-sm">
            <HeartOff size={64} className="mb-5 text-gray-300" />
            <p className="text-xl font-medium text-gray-500">
              Your wishlist is empty
            </p>
            <button className="mt-5 font-semibold text-indigo-600 transition hover:underline">
              Continue Browsing
            </button>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />

                  <button
                    onClick={() =>
                      dispatch(removeFromWishlist({ id: item.id }))
                    }
                    className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-red-500 shadow-md backdrop-blur transition-all hover:bg-red-500 hover:text-white"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="flex flex-grow flex-col p-5">
                  <h3 className="mb-2 line-clamp-2 h-12 text-base font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mb-4 text-xs font-medium text-gray-500">
                    By {item.instructor}
                  </p>

                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">
                      ₹{item.price}
                    </span>
                    <span className="flex items-center gap-1 text-sm font-semibold text-yellow-600">
                      {item.rating} ★
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      dispatch(addToCart(item));
                      dispatch(removeFromWishlist({ id: item.id }));
                    }}
                    className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gray-900 to-gray-800 py-3 font-semibold text-white shadow-md transition-all hover:from-indigo-600 hover:to-blue-600 hover:shadow-lg"
                  >
                    <ShoppingCart size={18} />
                    Move to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
