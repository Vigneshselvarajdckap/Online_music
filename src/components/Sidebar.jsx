import { FaMusic, FaHouse, FaMagnifyingGlass, FaHeart, FaCompactDisc } from "react-icons/fa6";

const Sidebar = () => {
  return (
    <aside className="hidden lg:block rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-2xl p-6 h-[calc(100vh-3rem)] sticky top-6">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/30">
          <FaMusic className="text-black text-xl" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-green-400">Vikify</h2>
          <p className="text-xs text-gray-400">Online Music</p>
        </div>
      </div>

      <nav className="space-y-3">
        <button className="side-active"><FaHouse /> Home</button>
        <button className="side-btn"><FaMagnifyingGlass /> Search</button>
        <button className="side-btn"><FaHeart /> Favorites</button>
        <button className="side-btn"><FaCompactDisc /> Albums</button>
      </nav>

      <div className="mt-10">
        <p className="text-xs text-gray-500 mb-4 font-bold">YOUR PLAYLISTS</p>
        <div className="space-y-3 text-sm text-gray-300">
          <p>🔥 Trending Tamil</p>
          <p>🎧 Chill Vibes</p>
          <p>⚡ Workout Beats</p>
          <p>🌙 Night Drive</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;