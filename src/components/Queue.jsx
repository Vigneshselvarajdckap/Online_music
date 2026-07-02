import { FaPlay } from "react-icons/fa6";

const Queue = ({ songs, currentSong, selectSong }) => {
  return (
    <aside className="hidden xl:block rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-2xl p-6 h-[calc(100vh-3rem)] sticky top-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black">Up Next</h2>
        <span className="text-sm text-gray-400">{songs.length} Tracks</span>
      </div>

      <div className="space-y-3 max-h-[78vh] overflow-y-auto pr-1 custom-scroll">
        {songs.map((song, index) => {
          const active = currentSong.id === song.id;

          return (
            <button
              key={song.id}
              onClick={() => selectSong(index)}
              className={`w-full flex items-center gap-3 rounded-2xl p-3 transition border ${
                active
                  ? "bg-green-500/20 border-green-400/40"
                  : "bg-white/5 hover:bg-white/10 border-white/5"
              }`}
            >
              <img src={song.image} className="w-14 h-14 rounded-xl object-cover" />

              <div className="flex-1 text-left">
                <h3 className="font-semibold line-clamp-1">{song.title}</h3>
                <p className="text-sm text-gray-400 line-clamp-1">{song.category}</p>
              </div>

              <div className="w-9 h-9 rounded-full bg-black/40 flex items-center justify-center">
                <FaPlay className={active ? "text-green-400 text-xs" : "text-white text-xs"} />
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

export default Queue;