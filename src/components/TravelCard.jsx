const TravelCard = ({ des, onAdd }) => {
  return (
    <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 hover:border-slate-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
      {/* Gambar Destinasi */}
      <div className="relativ h-32 md:h-44 overflow-hidden">
        <img
          src={des.img}
          alt={des.nama}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-yellow-500">
          {des.harga}
        </div>
      </div>

      {/* Konten & tombol */}
      <div className="p-4">
        <h3>{des.nama}</h3>
        <div className="flex justify-between items-center text-xs text-slate-400 mb-4">
          <span>{des.lokasi}</span>
          <span className="border border-slate-600 px-2 py-0.5 rounded-full">
            {des.kategori}
          </span>
        </div>

        {/* Tombol Add Watchlist */}
        <button
          onClick={onAdd}
          className="w-full bg-slate-700 hover:bg-emerald-600 text-white font-medium py-2 rounded-lg transition-colors duration-300 flex justify-center items-center gap-2"
        >
          <span>+</span> Wishlist
        </button>
      </div>
    </div>
  );
};

export default TravelCard;
