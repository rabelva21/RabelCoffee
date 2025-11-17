import React, { useState, useEffect } from 'react';
import { Coffee, User, Home, ShoppingBag, MapPin, Star, Menu, X, Heart, ArrowLeft, Plus, Minus } from 'lucide-react';

const menuData = [
  {
    id: 1,
    name: "Caramel Macchiato",
    category: "Coffee",
    price: "Rp 28.000",
    rating: 4.9,
    image: "/img/caramel macchiato.jpg",
    description: "Espresso segar dengan sirup vanila, susu steamed, dan saus karamel. Pilihan manis untuk penyemangat harimu."
  },
  {
    id: 2,
    name: "Iced Gula Aren",
    category: "Signature",
    price: "Rp 25.000",
    rating: 5.0,
    image: "/img/iced gula aren.jpg",
    description: "Kopi susu kekinian dengan gula aren asli nusantara yang legit. Perpaduan rasa tradisional dan modern yang pas."
  },
  {
    id: 3,
    name: "Matcha Latte",
    category: "Non-Coffee",
    price: "Rp 30.000",
    rating: 4.7,
    image: "/img/matcha latte.jpeg",
    description: "Bubuk matcha premium Jepang dipadukan dengan susu segar creamy. Memberikan ketenangan dalam setiap tegukan."
  },
  {
    id: 4,
    name: "Classic Croissant",
    category: "Pastry",
    price: "Rp 18.000",
    rating: 4.8,
    image: "/img/classic croissant.jpg",
    description: "Pastry renyah berlapis mentega, teman sempurna untuk kopi pagi. Tekstur flaky di luar dan lembut di dalam."
  },
  {
    id: 5,
    name: "Americano",
    category: "Coffee",
    price: "Rp 22.000",
    rating: 4.6,
    image: "/img/americano.jpeg",
    description: "Espresso shot ganda dengan air panas. Kuat dan berkarakter, cocok untuk pecinta kopi sejati tanpa gula."
  },
  {
    id: 6,
    name: "Choco Muffin",
    category: "Pastry",
    price: "Rp 20.000",
    rating: 4.5,
    image: "/img/choco muffin.jpg",
    description: "Muffin coklat lembut dengan lelehan chocochips di dalamnya. Kudapan manis yang memanjakan lidah."
  }
];

const Navbar = ({ activePage, onNavigate, isOffline }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-amber-900 text-amber-50 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 font-bold text-xl tracking-wide cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-amber-100 p-1 rounded-lg">
                <Coffee className="h-6 w-6 text-amber-900" />
            </div>
            <span>RabelCoffee</span>
          </div>

          <div className="hidden md:flex space-x-8">
            <button onClick={() => onNavigate('home')} className={`flex items-center space-x-1 hover:text-amber-200 transition ${activePage === 'home' ? 'font-bold border-b-2 border-amber-200' : ''}`}>
              <Home size={18} /> <span>Beranda</span>
            </button>
            <button onClick={() => onNavigate('menu')} className={`flex items-center space-x-1 hover:text-amber-200 transition ${activePage === 'menu' ? 'font-bold border-b-2 border-amber-200' : ''}`}>
              <ShoppingBag size={18} /> <span>Menu</span>
            </button>
            <button onClick={() => onNavigate('profile')} className={`flex items-center space-x-1 hover:text-amber-200 transition ${activePage === 'profile' ? 'font-bold border-b-2 border-amber-200' : ''}`}>
              <User size={18} /> <span>Profil</span>
            </button>
          </div>

           <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 focus:outline-none">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-amber-800 px-4 pt-2 pb-4 space-y-2 border-t border-amber-700">
          <button onClick={() => { onNavigate('home'); setIsMenuOpen(false); }} className="block w-full text-left py-3 px-3 rounded hover:bg-amber-700 font-medium">Beranda</button>
          <button onClick={() => { onNavigate('menu'); setIsMenuOpen(false); }} className="block w-full text-left py-3 px-3 rounded hover:bg-amber-700 font-medium">Daftar Menu</button>
          <button onClick={() => { onNavigate('profile'); setIsMenuOpen(false); }} className="block w-full text-left py-3 px-3 rounded hover:bg-amber-700 font-medium">Profil Saya</button>
        </div>
      )}

      {isOffline && (
        <div className="bg-red-600 text-white text-center text-xs py-1 font-bold tracking-wider">
          KONEKSI TERPUTUS - MODE OFFLINE
        </div>
      )}
    </nav>
  );
};

const ProductDetailPage = ({ product, onBack }) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <div className="min-h-screen bg-white animate-fade-in pb-24">
      <div className="fixed top-20 left-4 z-40">
        <button 
          onClick={onBack}
          className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg text-gray-700 hover:bg-amber-600 hover:text-white transition-all border border-gray-100"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="relative h-96 w-full bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
          onError={(e) => {e.target.src = 'https://placehold.co/600x400/EEE/31343C?text=No+Image'}}
        />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </div>

      <div className="px-6 -mt-10 relative z-10">
        <div className="bg-white rounded-t-3xl p-6 shadow-sm border-t border-gray-100">
          <div className="flex justify-between items-start mb-2">
            <div>
              <span className="text-amber-600 font-bold tracking-wider text-xs uppercase bg-amber-50 px-3 py-1 rounded-full">{product.category}</span>
              <h1 className="text-3xl font-bold text-gray-900 mt-3 mb-1">{product.name}</h1>
            </div>
            <div className="bg-amber-100 text-amber-800 px-3 py-1 rounded-lg font-bold flex items-center">
               <Star size={16} className="fill-amber-600 text-amber-600 mr-1" /> {product.rating}
            </div>
          </div>
          
          <p className="text-2xl font-bold text-amber-700 mb-6">{product.price}</p>

          <div className="border-t border-b border-gray-100 py-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-3 text-lg">Deskripsi</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              Dibuat dari bahan-bahan premium pilihan untuk memastikan kualitas rasa terbaik bagi Anda. Cocok dinikmati kapan saja.
            </p>
          </div>

          <div className="flex items-center justify-between mb-8">
            <span className="font-bold text-gray-800 text-lg">Jumlah Pesanan</span>
            <div className="flex items-center bg-gray-100 rounded-full p-1 border border-gray-200">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm text-gray-600 hover:text-amber-600 transition"
              >
                <Minus size={18} />
              </button>
              <span className="w-12 text-center font-bold text-lg text-gray-800">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center bg-amber-600 rounded-full shadow-sm text-white hover:bg-amber-700 transition"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          <button className="w-full bg-amber-900 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-amber-900/20 hover:bg-amber-800 transition transform active:scale-95 flex items-center justify-center gap-3">
            <ShoppingBag size={22} />
            <span>Tambah ke Pesanan</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ item, onClick }) => (
  <div 
    onClick={() => onClick(item)} 
    className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
  >
    <div className="h-48 overflow-hidden relative">
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
        onError={(e) => {e.target.src = 'https://placehold.co/600x400/EEE/31343C?text=No+Image'}}
      />
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-amber-600 flex items-center shadow-sm">
        <Star size={12} className="mr-1 fill-current" /> {item.rating}
      </div>
    </div>
    <div className="p-5">
      <div className="flex justify-between items-start mb-2">
        <div>
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wide">{item.category}</span>
            <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
        </div>
        <button className="text-gray-400 hover:text-red-500 transition">
            <Heart size={20} />
        </button>
      </div>
      <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
        <span className="text-lg font-bold text-gray-900">{item.price}</span>
        <div className="bg-amber-50 text-amber-700 p-2 rounded-lg">
            <ShoppingBag size={18} />
        </div>
      </div>
    </div>
  </div>
);

const HeroSection = ({ onOrder }) => (
  <div className="relative bg-amber-900 overflow-hidden">
    <div className="absolute inset-0 opacity-40">
        <img src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1200&q=80" alt="Coffee Shop" className="w-full h-full object-cover" />
    </div>
    
    <div className="relative max-w-7xl mx-auto px-4 py-20 sm:py-24 flex flex-col items-center text-center">
      <span className="bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 shadow-md">Premium Coffee Beans</span>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-amber-50 mb-6 drop-shadow-lg">
        Nikmati Kehangatan<br/>dalam Setiap Cangkir
      </h1>
      <p className="text-amber-100 text-lg max-w-xl mb-8 drop-shadow-md">
        Pesan kopi favoritmu dari mana saja. Kualitas biji kopi pilihan nusantara, diseduh dengan hati untuk menemani harimu.
      </p>
      <button onClick={onOrder} className="bg-amber-500 text-amber-950 px-8 py-3 rounded-full font-bold hover:bg-amber-400 transition transform hover:scale-105 shadow-lg flex items-center space-x-2">
        <ShoppingBag size={20} />
        <span>Pesan Sekarang</span>
      </button>
    </div>
  </div>
);

const HomePage = ({ items, onNavigate, onProductClick }) => (
  <div className="animate-fade-in">
    <HeroSection onOrder={() => onNavigate('menu')} />
    
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-end mb-8">
        <div>
            <h2 className="text-2xl font-bold text-gray-900">Menu Favorit</h2>
            <p className="text-gray-500">Pilihan terbaik minggu ini</p>
        </div>
        <button onClick={() => onNavigate('menu')} className="text-amber-700 font-semibold hover:text-amber-900 text-sm">Lihat Semua &rarr;</button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {items.slice(0, 3).map(item => (
          <ProductCard key={item.id} item={item} onClick={onProductClick} />
        ))}
      </div>

      <div className="mt-16 bg-amber-50 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between border border-amber-100">
        <div className="mb-6 md:mb-0 md:mr-8">
            <h3 className="text-2xl font-bold text-amber-900 mb-2">Kunjungi Outlet Kami</h3>
            <p className="text-gray-600 mb-4">Nikmati suasana nyaman dengan WiFi kencang untuk tugas atau nongkrong.</p>
            <div className="flex items-center text-amber-700 font-medium">
                <MapPin size={20} className="mr-2" />
                <span>Jalan Nusakambangan, Semarang.</span>
            </div>
        </div>
        <div className="w-full md:w-1/3 h-48 bg-gray-300 rounded-xl overflow-hidden relative">
            <img src="/img/ak.jpeg" className='w-full h-full object-cover object-center'/>
        </div>
      </div>
    </div>
  </div>
);

const MenuPage = ({ items, onProductClick }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Coffee', 'Non-Coffee', 'Pastry'];

  const filteredItems = filter === 'All' ? items : items.filter(i => i.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 min-h-screen bg-gray-50 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Daftar Menu</h1>
        <p className="text-gray-500">Temukan rasa favoritmu hari ini</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map(cat => (
            <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    filter === cat 
                    ? 'bg-amber-900 text-white shadow-lg scale-105' 
                    : 'bg-white text-gray-600 hover:bg-amber-50 border border-gray-200'
                }`}
            >
                {cat}
            </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredItems.map(item => (
          <ProductCard key={item.id} item={item} onClick={onProductClick} />
        ))}
      </div>
    </div>
  );
};

const ProfilePage = () => (
  <div className="max-w-xl mx-auto px-4 py-12 min-h-screen animate-fade-in">
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      <div className="bg-gradient-to-br from-amber-800 to-amber-600 h-32 relative">
        <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
             <div className="w-24 h-24 rounded-full border-4 border-white bg-amber-200 flex items-center justify-center shadow-md overflow-hidden">
                 <User size={40} className="text-amber-700" />
             </div>
        </div>
      </div>

      <div className="pt-14 pb-8 px-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Rabelva Evan Ligar</h1>
        
        <div className="mt-8 space-y-4 text-left">
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-1">NAMA</p>
                <p className="text-gray-800 font-semibold font-mono">Rabelva Evan Ligar</p>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-1">NIM</p>
                <p className="text-gray-800 font-semibold">21120123140161</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-1">Kelompok</p>
                <p className="text-gray-800 font-semibold">8</p>
            </div>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [page, setPage] = useState('home'); 
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleStatus = () => setIsOffline(!navigator.onLine);
    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
    };
  }, []);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setPage('detail'); 
    window.scrollTo(0, 0); 
  };

  const renderContent = () => {
    switch(page) {
      case 'home': return <HomePage items={menuData} onNavigate={setPage} onProductClick={handleProductClick} />;
      case 'menu': return <MenuPage items={menuData} onProductClick={handleProductClick} />;
      case 'profile': return <ProfilePage />;
      case 'detail': return <ProductDetailPage product={selectedProduct} onBack={() => setPage('menu')} />;
      default: return <HomePage items={menuData} onNavigate={setPage} onProductClick={handleProductClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-amber-200">
      {page !== 'detail' && (
        <Navbar activePage={page} onNavigate={setPage} isOffline={isOffline} />
      )}
      
      <main>
        {renderContent()}
      </main>

      {page !== 'detail' && (
        <footer className="bg-amber-950 text-amber-200/60 py-8 mt-auto">
          <div className="max-w-7xl mx-auto px-4 text-center text-sm">
            <p>&copy; 2025 RabelCoffee.  Rabelva Evan Ligar - Kelompok 8 - Shift 2.</p>
          </div>
        </footer>
      )}
    </div>
  );
}