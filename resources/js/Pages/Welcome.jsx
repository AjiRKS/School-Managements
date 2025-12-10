import React, { useState } from 'react';
import { School, Users, GraduationCap, FileText, BarChart3, CheckCircle, Menu, X } from 'lucide-react';

const WelcomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: <School className="w-12 h-12 text-blue-600" />,
      title: "Manajemen Kelas",
      description: "Kelola data kelas dengan mudah, termasuk nama kelas, tingkat, kapasitas, dan deskripsi."
    },
    {
      icon: <Users className="w-12 h-12 text-green-600" />,
      title: "Data Siswa",
      description: "Sistem lengkap untuk mengelola informasi siswa, dari NIS hingga data pribadi dan kelas."
    },
    {
      icon: <GraduationCap className="w-12 h-12 text-purple-600" />,
      title: "Data Guru",
      description: "Kelola informasi guru, mata pelajaran yang diampu, dan penugasan kelas dengan efisien."
    },
    {
      icon: <FileText className="w-12 h-12 text-orange-600" />,
      title: "Laporan Lengkap",
      description: "Generate laporan siswa per kelas, guru per kelas, dan laporan lengkap dengan mudah."
    },
    {
      icon: <BarChart3 className="w-12 h-12 text-red-600" />,
      title: "Dashboard Analitik",
      description: "Visualisasi data yang informatif untuk monitoring dan pengambilan keputusan."
    },
    {
      icon: <CheckCircle className="w-12 h-12 text-teal-600" />,
      title: "User Friendly",
      description: "Interface yang intuitif dan mudah digunakan untuk semua tingkat pengguna."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <School className="text-blue-600" size={32} />
              <span className="text-xl font-bold text-gray-800">Sistem Manajemen Sekolah</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-4">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition">Fitur</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition">Tentang</a>
              <a href="/login" className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition">
                Login
              </a>
              <a href="/register" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Register
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2 border-t">
              <a href="#features" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded">Fitur</a>
              <a href="#about" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded">Tentang</a>
              <a href="/login" className="block px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 text-center">
                Login
              </a>
              <a href="/register" className="block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center">
                Register
              </a>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Kelola Sekolah Anda dengan
                <span className="text-blue-600"> Lebih Efisien</span>
              </h1>
              <p className="text-lg text-gray-600">
                Sistem manajemen sekolah yang lengkap untuk mengelola data kelas, siswa, guru, dan menghasilkan laporan dengan mudah dan cepat.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="/register" 
                  className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center font-semibold shadow-lg hover:shadow-xl"
                >
                  Mulai Sekarang
                </a>
                <a 
                  href="/login" 
                  className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition text-center font-semibold"
                >
                  Login
                </a>
              </div>
            </div>

            {/* Dashboard Preview */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition duration-300">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white">
                      <Users size={24} className="mb-2" />
                      <p className="text-sm opacity-90">Total Siswa</p>
                      <p className="text-2xl font-bold">245</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-white">
                      <GraduationCap size={24} className="mb-2" />
                      <p className="text-sm opacity-90">Total Guru</p>
                      <p className="text-2xl font-bold">28</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-4 text-white">
                      <School size={24} className="mb-2" />
                      <p className="text-sm opacity-90">Total Kelas</p>
                      <p className="text-2xl font-bold">12</p>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-700">Ringkasan per Kelas</span>
                      <BarChart3 size={16} className="text-gray-500" />
                    </div>
                    <div className="space-y-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-blue-500 rounded-full" 
                              style={{width: `${60 + i * 10}%`}}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="hidden lg:block absolute -top-6 -right-6 w-24 h-24 bg-blue-200 rounded-full opacity-50 animate-pulse"></div>
              <div className="hidden lg:block absolute -bottom-6 -left-6 w-32 h-32 bg-purple-200 rounded-full opacity-50 animate-pulse delay-75"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Fitur Unggulan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Sistem yang dirancang untuk memudahkan pengelolaan sekolah Anda dengan fitur-fitur lengkap dan modern.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2"
              >
                <div className="mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                Mengapa Memilih Sistem Kami?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <CheckCircle className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Interface Modern & Responsif</h3>
                    <p className="text-blue-100">Tampilan yang menarik dan mudah digunakan di semua perangkat.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Laporan Otomatis</h3>
                    <p className="text-blue-100">Generate laporan lengkap dengan sekali klik.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Aman & Terpercaya</h3>
                    <p className="text-blue-100">Data sekolah Anda tersimpan dengan aman.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Mudah Digunakan</h3>
                    <p className="text-blue-100">Tidak perlu training khusus, langsung bisa digunakan.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6 text-center">Siap Memulai?</h3>
              <p className="text-blue-100 mb-6 text-center">
                Daftar sekarang dan rasakan kemudahan mengelola sekolah Anda!
              </p>
              <div className="space-y-3">
                <a 
                  href="/register" 
                  className="block w-full px-6 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition text-center font-semibold"
                >
                  Daftar Gratis
                </a>
                <a 
                  href="/login" 
                  className="block w-full px-6 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition text-center font-semibold"
                >
                  Sudah Punya Akun? Login
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <School className="text-blue-500" size={28} />
                <span className="text-white text-lg font-bold">Sistem Manajemen Sekolah</span>
              </div>
              <p className="text-sm">
                Solusi lengkap untuk mengelola data sekolah dengan efisien dan modern.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Menu</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-blue-500 transition">Fitur</a></li>
                <li><a href="#about" className="hover:text-blue-500 transition">Tentang</a></li>
                <li><a href="/login" className="hover:text-blue-500 transition">Login</a></li>
                <li><a href="/register" className="hover:text-blue-500 transition">Register</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-sm">
                <li>Email: info@sekolah.com</li>
                <li>Telepon: (021) 1234-5678</li>
                <li>Alamat: Salatiga, Indonesia</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2025 Sistem Manajemen Sekolah. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WelcomePage;