import React from 'react';

const Hero = ({ highlight }) => {
  return (
    <div className="relative w-full h-[65vh] md:h-[85vh]">
      {/* Gambar Background Full */}
      <img
        src={highlight.img}
        className="w-full h-full object-cover"
        alt={highlight.nama}
      />

      {/* Efek Gradient: Gelap di bawah agar nyambung ke background aplikasi */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-slate-900/20"></div>

      {/* Isi Konten */}
      <div className="absolute bottom-16 left-[260px] md-left-16 z-10 max-w-2xl px-4">
        <span className="bg-green-600 text-white px-3 py-1.5 rounded-md text-md font-bold mb-4 inline-block tracking-widest">
          {' '}
          🔥Paling Ramai Di Kunjungi{' '}
        </span>
        <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-4 drop-shadow-2xl">
          {highlight.nama}
        </h1>
        <div className="flex justify-between items-center">
          <h2 className="text-lg md:text-5xl font-bold text-white mb-4 drop-shadow-2xl">
            {highlight.lokasi}
          </h2>
          <p className="text-white text-lg md:text-lg mb-8 line-clamp-3 md:line-clamp-none bg-emerald-800 shadow-lg px-3 py-1">
            Harga: {highlight.harga}
          </p>
        </div>

        {/* Tombol Aksi */}
        <div className="flex gap-4">
          <button className="bg-white text-slate-900 font-bold px-6 py-2 md:px-8 md:py-3 rounded-lg flex items-center gap-2 hover:bg-gray-200 transition">
            ▶ Kunjungi
          </button>
          <button className="bg-slate-500/50 text-white font-bold px-6 py-2 md:px-8 md:py-3 rounded-lg flex items-center gap-2 hover:bg-slate-500/80 transition backdrop-blur-sm">
            ℹ️ Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
