import Marquee from "react-fast-marquee"  

const TrendingMarquee = ({ des }) => {
  return (
    <div className="mt-8 mb-12">
      <h2 className="text-xl md:text-2zl font-bold text-white px-4 md:px-20 mb-4">
        Popular Now 🔥
      </h2>

      <Marquee 
        speed={75} gradient={true} gradientColor="rgb(15, 23, 42)" gradientWidth={100} pauseOnHover={true} 
      >
        <div className="flex gap-4 py-4 px-2">
          {des.map((de) => (
            <div key={`trend-${de.id}`} className="mx-2 hover:scale-110 transition-transform duration-300 cursor-pointer">
              <img 
                src={de.img}
                alt={de.nama}
                className="w-48 h-32 md:w-64 md:h-44 object-cover rounded-lg shadow-xl border border-slate-700/50"
              />
            </div>
          ))}
        </div>
      </Marquee>
    </div>
  )
}

export default TrendingMarquee