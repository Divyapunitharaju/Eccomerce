import { useState } from "react";
import logo from "../../assests/logo.png";

const SearchBar = () => {
  const [search, setSearch] = useState("");

  return (
    <>
      <div className="p-2 flex items-center">
        <div className="flex-1">
          <img src={logo} />
        </div>

        <div className="hidden lg:flex flex-1 justify-center w-full p-2">
          <input
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-2 rounded border border-white text-[20px] w-full bg-white focus:outline-none"
          />
          <i className="fa-solid fa-magnifying-glass text-white ml-[-50px] text-[20px] p-4 cursor-pointer bg-orange-400 rounded-r-lg"></i>
        </div>

        <div className="flex-1 flex justify-end gap-6 items-center">
          <div className="hidden lg:flex gap-3 items-center">
            <div className="text-white text-[20px]">
              <i className="fa-solid fa-phone"></i>
            </div>
            <div>
              <div className="text-white text-[18px]">Call us now</div>
              <div className="text-white text-[18px]">+1 917 376 8944</div>
            </div>
          </div>

          <div className="text-white flex gap-3 text-[25px]">
            <i className="fa-solid fa-circle-user"></i>
            <i className="fa-regular fa-heart"></i>
            <i className="fa-solid fa-bag-shopping"></i>
          </div>
        </div>
      </div>
      <div className="flex text-white text-[20px] justify-between items-center p-2 cursor-pointer">
        <div>
          <i className="fa-solid fa-bars mr-2"></i></div>
          {/* Shop By Categories</div>
        <div>Home</div>
        <div>Shop</div>
        <div>Products</div>
        <div>Sales</div>
        <div>Features</div>
        <div>Pages</div>
        <div>Seller</div>
        <div>Blog</div>
        <div>Recent Viewer</div>
        <div className="text-gray-400">Order Tracking</div> */}
      </div>
    </>
  );
};

export default SearchBar;
