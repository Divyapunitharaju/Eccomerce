import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  category_list: [],
  product_list: [],
};

export const categoryList = createSlice({
  name: "category",
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.category_list = action.payload;
    },
    setProduct: (state, action) => {
      state.product_list = action.payload;
    },
  },
});

export const { setCategory, setProduct } = categoryList.actions;

export default categoryList.reducer;

export const loadCategoryList = () => async (dispatch) => {
  try {
    const response = await fetch(`http://localhost:3000/category`);
    const data = await response.json();
    dispatch(setCategory(data));
  } catch (err) {
    console.log(err);
  }
};

export const loadProductList = () => async (dispatch) => {
  try {
    const response = await fetch(`http://localhost:3000/products`);
    const data = await response.json();
    dispatch(setProduct(data));
  } catch (err) {
    console.log(err);
  }
};
