const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 p-5 bg-gradient-to-b from-emerald-800/95 to-emerald-800/70 backdrop-blur-md">
      <div className="container mx-auto flex justify-between items-center px-2 md:px-12">
        <h1 className="text-gray-200 text-xl md:text-3xl font-extrabold tracking-wider ">
          TravelApp
        </h1>
        <div className="w-8 h-8 rounded-md overflow-hidden border-2 border-slate-700 cursor-pointer hover:border-white transition">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Nugi"
            alt="User Profile"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
