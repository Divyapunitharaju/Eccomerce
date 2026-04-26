import { useNavigate } from "react-router";
import { useState } from "react";
import Login from "../Login";
import Register from "../Register";
import logo from "../../assests/logo.png";

const SearchBar = () => {
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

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
          <div>
            <i className="fa-solid fa-bars mr-2"></i>
          </div>
        </div>
        <div className="flex gap-10 text-[23px] font-bold">
          <div onClick={() => navigate("/")}>Home</div>

          <div className="relative">
            <div onClick={() => navigate("/category")}>
              Categories
            </div>

            {/* {openMenu === "cat" && (
              <div className="absolute z-50 bg-white text-[#acaeb0] mt-2 w-40 rounded shadow">
                <div
                  className="p-2 hover:text-[#1354bd]"
                  onClick={() => navigate("/category/men")}
                >
                  Men
                </div>
                <div
                  className="p-2 hover:text-[#1354bd]"
                  onClick={() => navigate("/category/women")}
                >
                  Women
                </div>
              </div>
            )} */}
          </div>

          <div className="relative">
            <div
              onClick={() => setOpenMenu(openMenu === "prod" ? null : "prod")}
            >
              Products
            </div>

            {openMenu === "prod" && (
              <div className="absolute z-50 bg-white text-[#acaeb0] mt-2 w-40 rounded shadow">
                <div
                  className="p-2 hover:text-[#1354bd]"
                  onClick={() => navigate("/products/new")}
                >
                  New Arrivals
                </div>
                <div
                  className="p-2 hover:text-[#1354bd]"
                  onClick={() => navigate("/products/popular")}
                >
                  Popular
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <div
              onClick={() => setOpenMenu(openMenu === "pages" ? null : "pages")}
            >
              Pages
            </div>

            {openMenu === "pages" && (
              <div className="absolute  z-50 bg-white text-[#acaeb0] mt-2 w-40 rounded shadow">
                <div
                  className="p-2 hover:text-[#1354bd]"
                  onClick={() => navigate("/about")}
                >
                  About
                </div>
                <div
                  className="p-2 hover:text-[#1354bd]"
                  onClick={() => navigate("/contact")}
                >
                  Contact
                </div>
              </div>
            )}
          </div>

          <div onClick={() => setLoginOpen(true)}>Log In</div>
        </div>
        <Login
          open={loginOpen}
          setOpen={setLoginOpen}
          openRegister={() => {
            setLoginOpen(false);
            setRegisterOpen(true);
          }}
        />
        <Register
          open={registerOpen}
          setOpen={setRegisterOpen}
          openLogin={() => {
            setRegisterOpen(false);
            setLoginOpen(true);
          }}
        />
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
