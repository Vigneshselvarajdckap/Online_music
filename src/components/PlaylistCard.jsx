const PlaylistCard = ({ title, desc }) => {
  return (
    <div className="rounded-3xl bg-white/5 hover:bg-white/10 border border-white/10 p-5 transition group">
      <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition">
        🎵
      </div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  );
};

export default PlaylistCard;