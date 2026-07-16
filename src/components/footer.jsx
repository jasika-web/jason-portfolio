const Footer = () => {
  return (
    // Tag paling luar ditambahkan border atas tipis transparan sebagai pembatas
    <div className="mt-32 border-t border-white/10 w-full">
      
      {/* Pembungkus konten internal Footer agar sejajar sempurna dengan Navbar dan Section lainnya */}
      <div className="py-8 flex md:flex-row flex-col justify-between items-center gap-4 md:gap-0 container mx-auto px-6 sm:px-10 md:px-14 lg:px-20">
        
        {/* Teks Hak Cipta dengan opacity agar tidak terlalu menusuk mata */}
        <h1 className="opacity-60 text-sm sm:text-base">© 2026 JasonGuitar.</h1>
        
        {/* Menu Navigasi Singkat dengan efek hover transisi yang halus */}
        <div className="flex gap-7 text-sm sm:text-base">
            <a href="#home" className="opacity-70 hover:opacity-100 transition-opacity">Home</a>
            <a href="#about" className="opacity-70 hover:opacity-100 transition-opacity">About</a>
            <a href="#project" className="opacity-70 hover:opacity-100 transition-opacity">Project</a>
        </div>
        
        {/* Jajaran Ikon Sosial Media dengan efek hover */}
        <div className="flex items-center gap-4">
            <a href="https://www.tiktok.com/@jason.donnnn" className="opacity-60 hover:opacity-100 text-white transition-all hover:scale-110 duration-200">
                <i className="ri-tiktok-fill ri-xl"></i>
            </a>
            <a href="https://www.instagram.com/jason.donnnn/" className="opacity-60 hover:opacity-100 text-white transition-all hover:scale-110 duration-200">
                <i className="ri-instagram-fill ri-xl"></i>
            </a>
            <a href="https://www.youtube.com/@jasonguitar2209" className="opacity-60 hover:opacity-100 text-white transition-all hover:scale-110 duration-200">
                <i className="ri-youtube-fill ri-xl"></i>
            </a>
            <a href="https://soundcloud.com/jasonguitar" className="opacity-60 hover:opacity-100 text-white transition-all hover:scale-110 duration-200">
                <i className="ri-soundcloud-fill ri-xl"></i>
            </a>
        </div>

      </div> {/* Akhir pembungkus */}
    </div>
  )
}

export default Footer