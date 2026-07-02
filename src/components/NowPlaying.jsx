import { FaHeart, FaSignal } from "react-icons/fa6";

const NowPlaying = ({ song, isFavorite, toggleFavorite }) => {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-green-500/25 via-white/5 to-cyan-500/10 border border-white/10 p-5 md:p-8">
      <div className="absolute right-[-80px] top-[-80px] w-72 h-72 bg-green-500/30 blur-3xl rounded-full" />

      <div className="relative flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
          <img
            src={song.image}
            alt={song.title}
            className="w-64 h-64 md:w-72 md:h-72 rounded-[2rem] object-cover shadow-2xl"
          />

          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-1 bg-black/70 px-4 py-2 rounded-full border border-white/10">
            <span className="wave"></span>
            <span className="wave delay-1"></span>
            <span className="wave delay-2"></span>
            <span className="wave delay-3"></span>
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 text-green-400 font-bold mb-3">
            <FaSignal /> Now Playing
          </div>

          <h2 className="text-4xl md:text-7xl font-black mb-4 leading-tight">
            {song.title}
          </h2>

          <p className="text-xl text-gray-300">{song.artist}</p>
          <p className="text-gray-500 mt-1">{song.category}</p>

          <button
            onClick={toggleFavorite}
            className="mt-6 inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/10 px-5 py-3 rounded-2xl"
          >
            <FaHeart className={isFavorite ? "text-green-400" : "text-gray-400"} />
            {isFavorite ? "Favorited" : "Add Favorite"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default NowPlaying;