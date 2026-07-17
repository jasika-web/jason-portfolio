import DataImage from "./data";
import { listProyek, listShop} from "./data";
import { useState } from 'react';

function App() {
  // ================= PERBAIKAN: State dipindahkan ke atas sebelum return =================
  const [activeProjectId, setActiveProjectId] = useState(null);

  const handleCardClick = (id) => {
    // Jika card yang sama diklik lagi, balikkan ke gambar default. Jika card lain, ganti gambar.
    setActiveProjectId(activeProjectId === id ? null : id);
  };
  // ======================================================================================

  return (
    <>
      {/* Hero - Memindahkan layout 2 kolom mulai dari ukuran layar laptop (lg) */}
      <div className="hero grid lg:grid-cols-2 items-center pt-10 xl:gap-0 gap-10 grid-cols-1 px-4 md:px-8 lg:px-16">
        {/* 
          PERBAIKAN BREAKPOINT: 
          Mengubah `md:` menjadi `lg:` agar teks & tombol tetap rata tengah di iPad, 
          dan baru bergeser ke kiri saat dibuka di laptop/MacBook.
        */}
        <div className="animate__animated animate__fadeInUp animate__delay-3s flex flex-col items-center lg:items-start text-center lg:text-left">
          <h1 className="text-5xl/tight font-bold mb-6">Hi, i'm Jason Donovan Santoso</h1>
          <p className="text-base/loose mb-6 opacity-80 max-w-2xl">
            Jason Donovan Santoso is a versatile guitarist, bassist, and producer who has dedicated his life to music. Combining strong technical skills with a distinctive creative character, he works seamlessly across performance, arranging, and mixing engineering. Driven by passion, Jason constantly refines his craft while actively helping other musicians through precise music transcriptions.
          </p>
          
          {/* Tombol otomatis di tengah untuk HP & iPad, geser ke kiri di laptop (`lg:justify-start`) */}
          <div className="flex items-center sm:gap-4 gap-2 w-full justify-center lg:justify-start">
            <a href="https://www.kompasiana.com/jasondonovansantoso4220240044589/69d86755ed64157746798283/musik-dari-sekadar-hobi-menjadi-jalan-hidup-saya" className="bg-sky-800 p-4 rounded-2xl hover:bg-sky-700 transition-all duration-300 whitespace-nowrap">
              My Journey <i className="ri-signpost-fill ri-lg"></i>
            </a>
            <a href="#project" className="bg-white/10 border border-white/20 backdrop-blur-sm p-4 rounded-2xl hover:bg-white/20 text-white transition-all duration-300 whitespace-nowrap">
              See Project <i className="ri-arrow-down-line ri-lg"></i>
            </a>
          </div>
        </div>

        {/* 
          Foto otomatis di tengah untuk HP & iPad, bergeser rapi ke kanan di laptop (`lg:mr-0 lg:ml-auto`)
        */}
        <img 
          src={DataImage.HeroImage} 
          alt="Hero Image" 
          className="w-72 md:w-96 lg:w-125 mx-auto lg:mr-0 lg:ml-auto animate__animated animate__fadeInUp animate__delay-3s order-last lg:order-0" 
          loading="lazy"
        />
      </div>
      
      {/* About */}
      <div className="tentang mt-32 py-10" id="about">
        <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-8 bg-zinc-950/80 border border-zinc-800 rounded-2xl shadow-xl" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
        <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md mb-10 sm:hidden" loading="lazy"/>
          <p className="text-base/loose mb-6">
            Jason Donovan Santoso is a versatile guitarist, bassist, and producer who has pursued music since a young age. Known for his technical skills and deep musical feel, he adapts seamlessly across various genres, specializing in Rock, Pop, Gospel, and Worship music. Beyond the stage, Jason crafts original works as an arranger and composer, works as a mixing engineer to deliver professional audio, and transcribes complex music to help other musicians learn.
          </p>

          <p className="text-base/loose mb-10">
            His musical journey spans high-profile festivals, corporate events, and ministry settings. Notable highlights include performing at CL Music Fest 2025 with Zephyr Band and collaborating as the primary house band guitarist for the IMDE University Sitcom Project. Alongside his commercial performances at venues like Mercure Hotel Ancol, Jason is also deeply rooted in his community, dedicating his time as a volunteer musician at GBI Gilgal to blend live performance with studio expertise.
          </p>
          <div className="flex items-center justify-between">
            <img src={DataImage.HeroImage} alt="Image" className="w-50 rounded-md sm:block hidden" loading="lazy"/>
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">
                  30 <span className="text-sky-700">+</span>
                </h1>
                <p>Music Project</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">
                  6 <span className="text-blue-500"></span>
                </h1>
                <p>Years in Music</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project - DITAMBAHKAN px-4 md:px-8 lg:px-16 untuk memberi jarak pada card project */}
      <div className="proyek mt-32 py-10 px-4 md:px-8 lg:px-16" id="project">
        <h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Big Project</h1>
        <p className="text-base/loose text-center opacity-70" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">Music projects created for various clients.</p>
        
        <div className="proyek-box mt-14 grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4 max-w-7xl mx-auto justify-items-center">
          {listProyek.map(proyek => {
            const isClicked = activeProjectId === proyek.id;
            
            return (
              <div 
                key={proyek.id} 
                onClick={() => handleCardClick(proyek.id)}
                className="group mx-auto w-full max-w-85 p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl flex flex-col h-full cursor-pointer select-none" 
                data-aos="fade-up" 
                data-aos-duration="1000" 
                data-aos-delay={proyek.dad} 
                data-aos-once="true"
              >
                
                <div className="relative w-full overflow-hidden mb-3 rounded-xl">
                  {/* Gambar 1 (Default) */}
                  <img 
                    src={proyek.gambar} 
                    alt="Proyek Image Default" 
                    className={`w-full h-auto block rounded-xl transition-all duration-500 ease-in-out ${isClicked ? 'opacity-0 scale-105' : 'opacity-100'}`} 
                    loading="lazy"
                  />
                  
                  {/* Gambar 2 (Clicked) */}
                  <img 
                    src={proyek.gambarHover || proyek.gambar} 
                    alt="Proyek Image Hover" 
                    className={`absolute inset-0 w-full h-full object-cover rounded-xl transition-all duration-500 ease-in-out ${isClicked ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} 
                    loading="lazy"
                  />
                </div>
                
                <div className="flex flex-col grow justify-between">
                  <div>
                    <h1 className="text-lg font-bold mt-2 mb-1 leading-snug">{proyek.nama}</h1> 
                    
                    <div className="flex flex-wrap items-center gap-1.5 mb-3">
                      <span className="text-xs opacity-60">{proyek.tahun}</span>
                      
                      {proyek.jobdesk && proyek.jobdesk.length > 0 && (
                        <span className="text-xs opacity-30">•</span>
                      )}

                      {proyek.jobdesk && proyek.jobdesk.map((job, index) => (
                        <span 
                          key={index} 
                          className="text-[9px] uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded-md font-medium"
                        >
                          {job}
                        </span>
                      ))}
                    </div>

                    <p className="text-sm/relaxed mb-4 opacity-85">{proyek.desk}</p>
                  </div>

                  {/* Stop propagation pada link agar klik tombol tidak memicu perubahan gambar */}
                  <div className="mt-auto text-center" onClick={(e) => e.stopPropagation()}>
                    <a 
                      href={proyek.link || "#"} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="bg-sky-800 py-2 px-4 rounded-lg block border-zinc-600 hover:bg-sky-700 text-sm font-medium transition-colors"
                    >
                      View Project
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* ================= SECTION SHOP ================= */}
      <div className="shop mt-32 py-10 px-4 md:px-8 lg:px-16" id="shop">
        <h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Shop</h1>
        <p className="text-base/loose text-center opacity-70 mb-14" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
          NUX MG400, NUX MG300, NUX MG50LI custom presets, Guitar & Bass transcribe, and multi-tracks by JasonGuitar.
        </p>
        
        <div className="shop-box flex flex-wrap justify-center gap-4 max-w-7xl mx-auto">
          {listShop.map((produk) => (
            <div 
              key={produk.id} 
              className="w-full sm:w-[calc(50%-16px)] lg:w-[calc(25%-16px)] max-w-85 p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col justify-between shadow-xl text-center" 
              data-aos="fade-up" 
              data-aos-duration="1000" 
              data-aos-delay={produk.delay} 
              data-aos-once="true"
            >
              <div>
                <div className="aspect-square w-full mb-4 mx-auto rounded-xl flex items-center justify-center bg-zinc-900/50 border border-white/5 overflow-hidden p-3">
                  {produk.image ? (
                    <img 
                      src={produk.image} 
                      alt={produk.nama} 
                      className="w-full h-full object-cover rounded-lg" 
                      loading="lazy"
                    />
                  ) : (
                    <i className="ri-shopping-bag-4-line text-5xl text-white/20"></i>
                  )}
                </div>
                
                <h1 className="text-lg font-bold my-2 line-clamp-2 min-h-14 flex items-center justify-center px-1 leading-snug">{produk.nama}</h1>
                <p className="text-sm opacity-70 mb-4 line-clamp-2 px-1">{produk.desk}</p>
              </div>
              
              <div className="mt-2">
                <a 
                  href={produk.link} 
                  className="bg-sky-800 py-2 px-4 rounded-xl block border-zinc-600 hover:bg-sky-700 transition-colors text-sm font-medium"
                >
                  {produk.isJasa ? "Order Now" : "Purchase Now"} <i className="ri-arrow-right-up-line ml-1"></i>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Tombol Glassmorphism Utama di Bawah Grid */}
        <div className="mt-16 text-center" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          <a 
            href="https://sociabuzz.com/jasonguitar/shop" 
            className="inline-block bg-white/10 backdrop-blur-md text-white font-bold px-10 py-4 rounded-full text-lg shadow-lg border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300"
          >
            JasonGuitar Shop
          </a>
        </div>

      </div>
      {/* ================= END SECTION SHOP ================= */}


      {/* Selected Tracks */}
      <div className="selected-tracks mt-32 py-10 px-4 md:px-8" id="work">
        <h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Selected Tracks</h1>
        <p className="text-base/loose text-center opacity-70 mb-14" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">Music projects Jason was involved in, now released on digital streaming platforms.</p>
        
        <div className="flex justify-center" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          {/* 
            PERBAIKAN PADDING: 
            Mengubah `p-8` menjadi `p-2 sm:p-4 md:p-8`. 
            Di HP padding akan sangat tipis (p-2) sehingga Spotify Player punya ruang lebar maksimal.
          */}
          <div className="w-full max-w-4xl mx-auto p-2 sm:p-4 md:p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl">
            <iframe 
              data-testid="embed-iframe" 
              style={{ borderRadius: "12px" }}
              src="https://open.spotify.com/embed/playlist/5uBZZmocApNT5sBHOkVYla?utm_source=generator&theme=0" 
              width="100%" 
              /* 
                PERBAIKAN TINGGI (HEIGHT): 
                Di HP, Spotify embed tipe playlist secara otomatis memotong tracklist bawah jika tingginya 500px dan lebarnya sempit.
                Mengubahnya menjadi dinamis: di HP setinggi 380px agar compact dan pas (seperti milik Ave), 
                dan naik kembali ke 500px di layar tablet/laptop ke atas (`sm:h-[500px]`).
              */
              className="h-95 sm:h-125"
              frameBorder="0" 
              allowFullScreen={true}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Watch Jason in Action - DIBIKIN TENGAH DENGAN max-w DAN mx-auto */}
      <div className="watch-action mt-32 py-10 px-4 md:px-8 lg:px-16 scroll-mt-24" id="live">
        <h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Watch Jason in Action</h1>
        <p className="text-base/loose text-center opacity-70 mb-14" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">Watch Jason's live performances as a session guitarist and bassist.</p>
        
        <div className="video-box grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 max-w-6xl mx-auto">
          
          {/* Video 1 */}
          <div className="p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col justify-between shadow-xl" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
            <div>
              {/* Pembungkus Video */}
              <div className="aspect-video w-full mb-4 rounded-xl overflow-hidden bg-zinc-900/50 border border-white/5">
                <iframe 
                  className="w-full h-full" 
                  src="https://www.youtube.com/embed/wKO3QG0FF5Y?si=n891oCTRWFQqdJF8" 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  allowFullScreen
                ></iframe>
              </div>
              <h1 className="text-xl font-bold my-2 line-clamp-2 min-h-14 flex items-center">CL Music Fest 2025 - Zephyr Band</h1>
              <p className="text-sm opacity-80 mb-4 line-clamp-2">Performed as a session guitarist at CL Music Fest with Zephyr Band.</p>
            </div>
            <div className="mt-4 text-center">
              <a href="https://www.youtube.com/watch?v=wKO3QG0FF5Y&t=9s" target="_blank" rel="noreferrer" className="bg-sky-800 p-3 rounded-xl block border-zinc-600 hover:bg-sky-700 transition-colors text-sm font-medium">
                Watch on YouTube <i className="ri-youtube-line ml-1"></i>
              </a>
            </div>
          </div>

          {/* Video 2 */}
          <div className="p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col justify-between shadow-xl" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
            <div>
              {/* Pembungkus Video */}
              <div className="aspect-video w-full mb-4 rounded-xl overflow-hidden bg-zinc-900/50 border border-white/5">
                <iframe 
                  className="w-full h-full" 
                  src="https://www.youtube.com/embed/c1zw4ZycyEk?si=FtfTXBOB-iwfZe2i" 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  allowFullScreen
                ></iframe>
              </div>
              <h1 className="text-xl font-bold my-2 line-clamp-2 min-h-14 flex items-center">IMDE University Sitcom Project - Final Exam</h1>
              <p className="text-sm opacity-80 mb-4 line-clamp-2">Worked as the house band guitarist for the IMDE University Sitcom production.</p>
            </div>
            <div className="mt-4 text-center">
              <a href="https://www.youtube.com/watch?v=c1zw4ZycyEk" target="_blank" rel="noreferrer" className="bg-sky-800 p-3 rounded-xl block border-zinc-600 hover:bg-sky-700 transition-colors text-sm font-medium">
                Watch on YouTube <i className="ri-youtube-line ml-1"></i>
              </a>
            </div>
          </div>

          {/* Video 3 */}
          <div className="p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col justify-between shadow-xl" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
            <div>
              {/* Pembungkus Video */}
              <div className="aspect-video w-full mb-4 rounded-xl overflow-hidden bg-zinc-900/50 border border-white/5">
                <iframe 
                  className="w-full h-full" 
                  src="https://www.youtube.com/embed/-xAEXtMkl2s?si=P9RYm3LC9RyAskyC" 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  allowFullScreen
                ></iframe>
              </div>
              <h1 className="text-xl font-bold my-2 line-clamp-2 min-h-14 flex items-center">Church Ministry - GBI House Of Joy</h1>
              <p className="text-sm opacity-80 mb-4 line-clamp-2">Serving as a church bassist.</p>
            </div>
            <div className="mt-4 text-center">
              <a href="https://www.youtube.com/watch?v=-xAEXtMkl2s" target="_blank" rel="noreferrer" className="bg-sky-800 p-3 rounded-xl block border-zinc-600 hover:bg-sky-700 transition-colors text-sm font-medium">
                Watch on YouTube <i className="ri-youtube-line ml-1"></i>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Contact */}
      <div className="kontak mt-32 p-10 px-4 md:px-8" id="contact">
        <h1 className="text-4xl mb-2 font-bold text-center" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Contact</h1>
        <p className="text-base/loose text-center mb-10 opacity-70" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">Contact me via email for mixing & mastering, session guitar & bass, and product support!</p>
        
        <form action="https://formsubmit.co/jasonvlog36@gmail.com" method="POST" className="bg-white/5 backdrop-blur-md border border-white/10 p-10 w-full max-w-2xl mx-auto rounded-2xl shadow-2xl" autoComplete="off" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Full Name</label>
              <input type="text" name="nama" placeholder="Your Full Name..." className="bg-white/5 border border-white/10 p-3 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Email</label>
              <input type="email" name="email" placeholder="Your Email..." className="bg-white/5 border border-white/10 p-3 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" required />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="pesan" className="font-semibold">Needs</label>
              <textarea name="pesan" id="pesan" cols="45" rows="7" className="bg-white/5 border border-white/10 p-3 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" placeholder="Needs..." required ></textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="bg-sky-800 p-3 rounded-xl w-full cursor-pointer border-zinc-600 hover:bg-sky-700 text-sm font-medium transition-colors" >Send</button>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}

export default App;
