import { useState } from 'react';

import { destinasiData } from './data/destinasi.js';

import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import TravelCard from './components/TravelCard.jsx';
import TrendingMarquee from './components/TrendingMarquee.jsx';

const App = () => {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');
  const [wishlist, setWishlist] = useState([]);

  const categories = [
    'Semua',
    ...new Set(destinasiData.map((des) => des.kategori)),
  ];

  //Logika filter
  const filterDes =
    kategoriAktif === 'Semua'
      ? destinasiData
      : destinasiData.filter((des) => des.kategori === kategoriAktif);

  //Logika Wishlist
  const addToWishList = (des) => {
    const isExist = wishlist.find((item) => item.id === des.id);
    if (isExist) {
      alert('Oops data sudah dimasukan!');
    } else {
      setWishlist([...wishlist, des]);
    }
  };

  //Logika Remove
  const removeWishlist = (idToRemove) => {
    const newWishlist = wishlist.filter((item) => item.id !== idToRemove);
    setWishlist(newWishlist);
  };

  return (
    <div className="bg-slate-900 min-h-screen text-white font-sans pb-20 overflow-x-hidden">
      <Navbar />

      <Hero highlight={destinasiData[0]} />

      <TrendingMarquee des={destinasiData} />

      <main className="px-4 md:px-20 mt-10 pt-20">
        <h2 className="text-xl md:text-2xl font-bold mb-4">
          Jelajahi Berdasarkan Kategori
        </h2>

        {/* wadah tombol */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {/* Mapping */}
          {categories.map((categorie) => (
            <button
              key={categorie}
              onClick={() => setKategoriAktif(categorie)}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-all whitespace-nowrap
                  ${
                    kategoriAktif === categorie
                      ? 'bg-white text-slate-900 shadow-lg scale-105'
                      : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'
                  }
                `}
            >
              {categorie}
            </button>
          ))}
        </div>

        {/* grid destinasi */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {filterDes.map((des) => (
            <TravelCard
              key={des.id}
              des={des}
              onAdd={() => addToWishList(des)}
            />
          ))}
        </div>
      </main>

      {/* Section Wishlist */}
      {wishlist.length > 0 && 
        <section className="px-4 md:px-20 mt-20 border-t border-slate-800 pt-10">
          <h2 className="text-2xl font-bold mb-6 text-yellow-500">
            📌 My Wishlist ({wishlist.length})
          </h2>

          <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar">
            {wishlist.map((item)=> (
              <div key={`watch-${item.id}`} className="min-w-[150px] md:min-w-[200px] bg-slate-800 rounded-lg overflow-hidden border border-slate-700 relative group">
                <img src={item.img} alt={item.nama} className="w-full h-24 md:h-32 object-cover opacity-70 group-hover:opacity-100 transition" />
                <div className="p-3">
                  <h4 className="font-bold text-sm truncate">{item.nama}</h4>
                </div>
                <button 
                  onClick={() => removeWishlist(item.id)}
                  className="absolute top-2 right-2 bg-red-600 text-white w-6 h-6 flex justify-center items-center rounded-full text-xs opacity-0 group-hover:opacity-100 transition"
                >
                  X
                </button>
              </div>
            ))}
          </div>
        </section>
      }
    </div>
  );
};

export default App;
