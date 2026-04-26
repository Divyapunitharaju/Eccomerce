import { useEffect, useState } from "react";
import { loadProductList } from "../../store/categorySlice";
import { useDispatch, useSelector } from "react-redux";
import SearchBar from "../Searchbar";

const CategoryList = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadProductList());
  }, []);

  const { product_list } = useSelector((state) => state.category);

  console.log(product_list, "product_list");

  const productList = product_list.map((item) => (
    <div
      key={item.id}
      className="border border-[#d9d5e3] rounded-2xl font-[Poppins] p-4 w-full bg-white"
    >
      <div className="w-full h-80">
        <img
          className="w-full h-full object-cover rounded-2xl"
          src={`http://localhost:3000${item.images}`}
          alt={item.productName}
        />
      </div>

      <div className="py-3 text-[#5e5f61] flex justify-between text-xl">
        <div>T-Shirt</div>
        <div>{item.productTypeSize}</div>
      </div>

      <div className="text-2xl text-[#313336]">{item.productName}</div>

      <div className="font-bold text-2xl py-1">$ {item.productPrice}</div>
    </div>
  ));

  return (
    <>
      <div className="w-full bg-[#2b2938] font-[Poppins] ">
        <div className="ml-[150px] mr-[150px]">
          <SearchBar />
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4 p-4">{productList}</div>
    </>
  );
};
export default CategoryList;
