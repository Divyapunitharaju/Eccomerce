import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

const Login = ({ open, setOpen, openRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState("");

  const navigate = useNavigate();

  const onhandleSubmit = async () => {
    if (!email || !password) {
      setErrors("Please fill all fields");
      return;
    }

    if (!email.includes("@")) {
      setErrors("Email is not valid");
      return;
    }

    if (password.length < 6) {
      setErrors("Password must be at least 6 characters");
      return;
    }

    setErrors("");

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      toast.success("Registered Successfully", response.message);
      if (response.ok) {
        localStorage.setItem("token", "true");
        navigate("/dashboard");
      }
    } catch (err) {
      setErrors("Something went wrong", response.err);
    }
  };

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/20 z-40"></div>}

      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-140 bg-white z-50 p-6 transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end mb-4 text-white font-[Poppins] text-[22px]">
          <button
            onClick={() => {
              setOpen(false);
              setEmail("");
              setPassword("");
              setErrors("");
            }}
            className="bg-[#f7d511] px-2 cursor-pointer"
          >
            ✖
          </button>
        </div>
        <div className="font-bold text-[35px] text-black mb-1 font-[Poppins] ">
          Login
        </div>
        <div className="text-gray-400 leading-[1.3] font-[Poppins] text-[22px]">
          Welcome! To access your account, please enter your email and password.
        </div>
        <div>
          <input
            type="email"
            name="email"
            value={email}
            placeholder="Enter Your Email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-4 mb-3 mt-3 text-black text-gray-400 font-[Poppins] text-[22px]"
          />
          {errors && <p className="text-red-400">{errors}</p>}
        </div>
        <div>
          <input
            type="password"
            name="password"
            placeholder="Enter Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-4 mb-3 mt-3 text-black text-gray-400 font-[Poppins] text-[22px]"
          />
          {errors && <p className="text-red-400">{errors}</p>}
        </div>
        <button
          type="submit"
          onClick={onhandleSubmit}
          className="w-full bg-[#f7d511] text-white p-2 rounded cursor-pointer my-4 font-[Poppins] text-[22px]"
        >
          Log In
        </button>
        <p className="mt-3 text-gray-400 flex justify-center items-center text-[22px]">
          Don't have an account?
          <span
            onClick={openRegister}
            className="text-yellow-500 ml-1 cursor-pointer"
          >
            Sign up
          </span>
        </p>
        <ToastContainer />
      </div>
      
    </>
  );
};

export default Login;
