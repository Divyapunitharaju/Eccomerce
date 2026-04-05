import { Truck, Handshake, RotateCcw, CreditCard } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <Truck size={60} />,
      title: "Free Shipping",
      desc: "Free shipping on all US order or order above $200",
    },
    {
      icon: <Handshake size={60} />,
      title: "24X7 Support",
      desc: "Contact us 24 hours live support, 7 days in a week",
    },
    {
      icon: <RotateCcw size={60} />,
      title: "30 Days Return",
      desc: "Simply return it within 30 days for an exchange",
    },
    {
      icon: <CreditCard size={60} />,
      title: "Payment Secure",
      desc: "Contact us 24 hours live support, 7 days in a week",
    },
  ];

  return (
    <div className=" py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item, key) => (
          <div
            key={key}
            className="bg-white rounded-xl border border-[#d9d5e3] shadow-sm p-6 text-center hover:shadow-md transition py-10 px-15"
          >
            <div className="text-blue-600 flex justify-center mb-4 ">
              {item.icon}
            </div>
            <h3 className="mb-2 text-3xl text-[#313336]">{item.title}</h3>
            <p className="text-gray-500 text-2xl">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default About;
