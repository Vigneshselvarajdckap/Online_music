import { FaHouse, FaMagnifyingGlass, FaHeart, FaMusic } from "react-icons/fa6";

const MobileNav = () => {
  return (
    <div className="lg:hidden fixed bottom-[105px] left-4 right-4 z-40 bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl px-5 py-3 flex justify-between">
      <FaHouse className="text-green-400" />
      <FaMagnifyingGlass />
      <FaHeart />
      <FaMusic />
    </div>
  );
};

export default MobileNav;