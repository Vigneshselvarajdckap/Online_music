import { useEffect, useRef, useState } from "react";
import { FaMagnifyingGlass, FaShuffle, FaRepeat, FaHeart } from "react-icons/fa6";
import { songs } from "./data/songs";
import Sidebar from "./components/Sidebar";
import NowPlaying from "./components/NowPlaying";
import Queue from "./components/Queue";
import BottomPlayer from "./components/BottomPlayer";
import PlaylistCard from "./components/PlaylistCard";
import MobileNav from "./components/MobileNav";

const App = () => {
  const audioRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);
  const [search, setSearch] = useState("");
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const currentSong = songs[currentIndex];

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.category.toLowerCase().includes(search.toLowerCase())
  );

  const playSong = async () => {
    await audioRef.current.play();
    setIsPlaying(true);
  };

  const pauseSong = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    isPlaying ? pauseSong() : playSong();
  };

  const nextSong = () => {
    if (repeat) {
      audioRef.current.currentTime = 0;
      playSong();
      return;
    }

    if (shuffle) {
      const random = Math.floor(Math.random() * songs.length);
      setCurrentIndex(random);
    } else {
      setCurrentIndex((prev) => (prev + 1) % songs.length);
    }

    setIsPlaying(true);
  };

  const prevSong = () => {
    setCurrentIndex((prev) => (prev === 0 ? songs.length - 1 : prev - 1));
    setIsPlaying(true);
  };

  const selectSong = (index) => {
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    }
  }, [currentIndex, isPlaying]);

  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,#22c55e40,transparent_30%),radial-gradient(circle_at_bottom_right,#06b6d440,transparent_30%)]" />
      <div className="fixed inset-0 bg-black/40" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[260px_1fr] xl:grid-cols-[260px_1fr_340px] gap-5 p-4 md:p-6 pb-36">
        <Sidebar />

        <main className="rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-2xl p-4 md:p-6 shadow-2xl">
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-6">
            <div>
              <p className="text-green-400 font-semibold">Welcome back</p>
              <h1 className="text-3xl md:text-5xl font-black">Vikify Music</h1>
            </div>

            <div className="relative w-full xl:w-96">
              <FaMagnifyingGlass className="absolute left-4 top-4 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search songs or mood..."
                className="w-full bg-black/40 border border-white/10 rounded-2xl pl-12 pr-4 py-3 outline-none focus:border-green-400"
              />
            </div>
          </div>

          <NowPlaying
            song={currentSong}
            isFavorite={favorites.includes(currentSong.id)}
            toggleFavorite={() => toggleFavorite(currentSong.id)}
          />

          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <PlaylistCard title="Trending Mix" desc="Top online tracks" />
            <PlaylistCard title="Chill Mode" desc="Relax and focus" />
            <PlaylistCard title="Night Drive" desc="Premium dark vibes" />
          </div>

          <div className="flex items-center justify-between mt-8 mb-4">
            <h2 className="text-2xl font-bold">Popular Tracks</h2>

            <div className="flex gap-3">
              <button
                onClick={() => setShuffle(!shuffle)}
                className={`icon-btn ${shuffle ? "active-btn" : ""}`}
              >
                <FaShuffle />
              </button>

              <button
                onClick={() => setRepeat(!repeat)}
                className={`icon-btn ${repeat ? "active-btn" : ""}`}
              >
                <FaRepeat />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {filteredSongs.map((song) => {
              const realIndex = songs.findIndex((s) => s.id === song.id);
              const active = currentSong.id === song.id;

              return (
                <div
                  key={song.id}
                  className={`group flex items-center gap-4 p-3 rounded-2xl border transition ${
                    active
                      ? "bg-green-500/20 border-green-400/50"
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <button onClick={() => selectSong(realIndex)} className="flex items-center gap-4 flex-1 text-left">
                    <img src={song.image} className="w-16 h-16 rounded-2xl object-cover" />
                    <div>
                      <h3 className="font-bold">{song.title}</h3>
                      <p className="text-sm text-gray-400">{song.category}</p>
                    </div>
                  </button>

                  <button onClick={() => toggleFavorite(song.id)}>
                    <FaHeart
                      className={
                        favorites.includes(song.id)
                          ? "text-green-400"
                          : "text-gray-500 group-hover:text-white"
                      }
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </main>

        <Queue songs={songs} currentSong={currentSong} selectSong={selectSong} />
      </div>

      <BottomPlayer
        audioRef={audioRef}
        song={currentSong}
        isPlaying={isPlaying}
        togglePlay={togglePlay}
        nextSong={nextSong}
        prevSong={prevSong}
        progress={progress}
        setProgress={setProgress}
        duration={duration}
        setDuration={setDuration}
        volume={volume}
        setVolume={setVolume}
        setIsPlaying={setIsPlaying}
      />

      <MobileNav />
    </div>
  );
};

export default App;