const BASE_URL = "http://localhost:3000";

const Img1 = `${BASE_URL}/assets/1.jpg`;
const Img2 = `${BASE_URL}/assets/2.jpg`;
const Img3 = `${BASE_URL}/assets/3.jpg`;
const Img5 = `${BASE_URL}/assets/4.jpg`;
const Img6 = `${BASE_URL}/assets/5.jpg`;
const Img7 = `${BASE_URL}/assets/6.jpg`;
const Img8 = `${BASE_URL}/assets/8.jpg`;
const Img9 = `${BASE_URL}/assets/9.jpg`;
const Img10 = `${BASE_URL}/assets/10.jpg`;
const Img11 = `${BASE_URL}/assets/11.jpg`;
const Img12 = `${BASE_URL}/assets/12.jpg`;
const Img13 = `${BASE_URL}/assets/13.jpg`;
const Img14 = `${BASE_URL}/assets/13(1).jpg`;
const Img15 = `${BASE_URL}/assets/14(1).jpg`;
const Img16 = `${BASE_URL}/assets/14.jpg`;


const categories = [
  {
    title: "Fashion",
    subtitle: "Clothes",
    discount: "35%",
    items: 16,
    images: [Img1, Img2, Img3],
  },
  {
    title: "Generic",
    subtitle: "Cosmetics",
    discount: "20%",
    items: 12,
    images: [Img5, Img6, Img7],
  },
  {
    title: "Stylish",
    subtitle: "Shoes",
    discount: "40%",
    items: 10,
    images: [Img8, Img9, Img13],
  },
  {
    title: "Digital",
    subtitle: "Watches",
    discount: "15%",
    items: 8,
    images: [Img11, Img12, Img10],
  },
   {
    title: "Leather",
    subtitle: "Belts",
    discount: "15%",
    items: 9,
    images: [Img14, Img15, Img16],
  },
];

module.exports = categories;
