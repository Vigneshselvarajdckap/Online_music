import {
  FaBackward,
  FaForward,
  FaPause,
  FaPlay,
  FaVolumeHigh,
} from "react-icons/fa6";

const formatTime = (time) => {
  if (!time) return "00:00";
  const min = Math.floor(time / 60);
  const sec = Math.floor(time % 60);
  return `${min < 10 ? "0" + min : min}:${sec < 10 ? "0" + sec : sec}`;
};

const BottomPlayer = ({
  audioRef,
  song,
  isPlaying,
  togglePlay,
  nextSong,
  prevSong,
  progress,
  setProgress,
  duration,
  setDuration,
  volume,
  setVolume,
  setIsPlaying,
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/85 backdrop-blur-2xl border-t border-white/10 px-4 py-4">
      <audio
        ref={audioRef}
        src={song.audio}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
        onEnded={nextSong}
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 items-center gap-4">
        <div className="flex items-center gap-3">
          <img src={song.image} className="w-14 h-14 rounded-2xl object-cover" />
          <div>
            <h4 className="font-bold">{song.title}</h4>
            <p className="text-sm text-gray-400">{song.category}</p>
          </div>
        </div>

        <div>
          <div className="flex justify-center items-center gap-6 mb-2">
            <button onClick={prevSong} className="player-icon">
              <FaBackward />
            </button>

            <button onClick={togglePlay} className="play-main">
              {isPlaying ? <FaPause /> : <FaPlay />}
            </button>

            <button onClick={nextSong} className="player-icon">
              <FaForward />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">{formatTime(progress)}</span>
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={progress}
              onChange={(e) => {
                audioRef.current.currentTime = e.target.value;
                setProgress(e.target.value);
                setIsPlaying(true);
                audioRef.current.play();
              }}
              className="w-full accent-green-500"
            />
            <span className="text-xs text-gray-400">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-end gap-3">
          <FaVolumeHigh className="text-gray-300" />
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className="w-36 accent-green-500"
          />
        </div>
      </div>
    </div>
  );
};

export default BottomPlayer;