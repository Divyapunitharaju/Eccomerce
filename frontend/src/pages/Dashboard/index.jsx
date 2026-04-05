import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Login from "../Login";
import Register from "../Register";
import SearchBar from "../Searchbar";
import Category from "../Category";
import Product from "../Product";
import About from "../About";

const Dashboard = () => {
  const navigate = useNavigate();

  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  return (
    <>
      {/* <div className="w-full bg-black px-4 py-2 font-[Poppins] ">
        <div className="flex md:flex-row justify-between items-center ml-[150px] mr-[150px]">
          <div className="text-white flex gap-4 text-[20px]">
            <i className="fa-brands fa-whatsapp"></i>
            <i className="fa-brands fa-facebook-f"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>

          <div className="hidden md:flex gap-4 text-white text-[20px] cursor-pointer">
            <div>My Account</div>
            <div>Contact Us</div>
            <div>Blog</div>
            <div>Wishlist</div>
            <div>Cart</div>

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
        </div>
      </div> */}
      <div className="w-full bg-[#2b2938] font-[Poppins] ">
        <div className="ml-[150px] mr-[150px]">
          <SearchBar />
        </div>
      </div>
      <div className="w-full  font-[Poppins] ">
        <div className="ml-[150px] mr-[150px]">
          <Category />
        </div>
      </div>
       <div className="w-full  font-[Poppins] ">
        <div className="ml-[150px] mr-[150px]">
         <Product />
        </div>
      </div>
       <div className="w-full  font-[Poppins] ">
        <div className="ml-[150px] mr-[150px]">
         <About />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
