export default function Navbar() {
  return (
    <nav className="bg-navy h-16 flex items-center px-6 gap-8">
      <div className="flex items-center gap-2 shrink-0">
        <div className="w-8 h-8 rounded-full bg-orange flex items-center justify-center text-white font-bold text-sm">
          J
        </div>
        <div className="leading-none">
          <p className="text-white font-bold text-lg leading-none">Jàng</p>
          <p className="text-teal-light text-xs leading-none mt-0.5">by Sonatel</p>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
        <a href="#" className="text-white text-sm font-medium border-b-2 border-orange pb-0.5">
          Accueil
        </a>
        <a href="#" className="text-white/60 text-sm hover:text-white transition-colors">
          Catalogue
        </a>
        <a href="#" className="text-white/60 text-sm hover:text-white transition-colors">
          Formateurs
        </a>
        <a href="#" className="text-white/60 text-sm hover:text-white transition-colors">
          Mon parcours
        </a>
      </div>

      <div className="ml-auto md:ml-0 shrink-0 flex items-center gap-2">
        <span className="hidden md:block text-white/60 text-sm">Aïssatou Ba</span>
        <div className="w-9 h-9 rounded-full bg-teal flex items-center justify-center text-white text-sm font-semibold">
          AB
        </div>
      </div>
    </nav>
  )
}
