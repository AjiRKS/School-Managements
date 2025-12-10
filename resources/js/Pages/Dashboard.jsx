import React, { useState, useEffect } from 'react';
import { Users, GraduationCap, School, Plus, Edit, Trash2, X, FileText, BarChart3, AlertCircle, ChevronDown } from 'lucide-react';
import { usePage, Link, router } from '@inertiajs/react';

const API_BASE_URL = 'http://localhost:8000/api';

const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-lg shadow-md ${className}`}>{children}</div>
);

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-xl font-bold">{title}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

const Alert = ({ type = 'info', message, onClose }) => {
  const colors = {
    success: 'bg-green-50 text-green-800 border-green-200',
    error: 'bg-red-50 text-red-800 border-red-200',
    info: 'bg-blue-50 text-blue-800 border-blue-200'
  };

  return (
    <div className={`${colors[type]} border rounded-lg p-4 mb-4 flex items-start justify-between`}>
      <div className="flex items-start gap-3">
        <AlertCircle size={20} className="mt-0.5" />
        <p className="text-sm">{message}</p>
      </div>
      {onClose && (
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          <X size={18} />
        </button>
      )}
    </div>
  );
};

const Input = ({ label, error, ...props }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <input
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      {...props}
    />
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

const Select = ({ label, options, error, ...props }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <select
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      {...props}
    >
      <option value="">Pilih {label}</option>
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

const SchoolManagement = () => {
  
  const { auth } = usePage().props;
  const user = auth.user;
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  
  const [kelas, setKelas] = useState([]);
  const [gurus, setGurus] = useState([]);
  const [siswas, setSiswas] = useState([]);
  const [reports, setReports] = useState({
    siswaPerKelas: [],
    guruPerKelas: [],
    laporanLengkap: []
  });

  const [formData, setFormData] = useState({});

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000);
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchKelas(),
        fetchSiswas(),
        fetchGurus()
      ]);
    } catch (error) {
      showAlert('error', 'Gagal memuat data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchKelas = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/kelas`);
      if (!response.ok) throw new Error('Gagal memuat data kelas');
      const data = await response.json();
      setKelas(data);
      return data;
    } catch (error) {
      console.error('Error fetching kelas:', error);
      throw error;
    }
  };

  const fetchSiswas = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/siswas`);
      if (!response.ok) throw new Error('Gagal memuat data siswa');
      const data = await response.json();
      setSiswas(data);
      return data;
    } catch (error) {
      console.error('Error fetching siswas:', error);
      throw error;
    }
  };

  const fetchGurus = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/gurus`);
      if (!response.ok) throw new Error('Gagal memuat data guru');
      const data = await response.json();
      setGurus(data);
      return data;
    } catch (error) {
      console.error('Error fetching gurus:', error);
      throw error;
    }
  };

  useEffect(() => {
    generateReports(kelas, siswas, gurus);
  }, [kelas, siswas, gurus]);

  const generateReports = (kelasData, siswaData, guruData) => {
    const siswaPerKelas = kelasData.map(k => ({
      ...k,
      siswas: siswaData.filter(s => s.kelas_id === k.id)
    }));

    const guruPerKelas = kelasData.map(k => ({
      ...k,
      gurus: guruData.filter(g => g.kelas_id === k.id)
    }));

    const laporanLengkap = kelasData.map(k => ({
      ...k,
      siswas: siswaData.filter(s => s.kelas_id === k.id),
      gurus: guruData.filter(g => g.kelas_id === k.id)
    }));

    setReports({ siswaPerKelas, guruPerKelas, laporanLengkap });
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setFormData(item || {});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let endpoint = '';
      let method = editingItem ? 'PUT' : 'POST';
      let url = '';

      if (modalType === 'kelas') {
        endpoint = 'kelas';
        url = editingItem ? `${API_BASE_URL}/${endpoint}/${editingItem.id}` : `${API_BASE_URL}/${endpoint}`;
      } else if (modalType === 'siswa') {
        endpoint = 'siswas';
        url = editingItem ? `${API_BASE_URL}/${endpoint}/${editingItem.id}` : `${API_BASE_URL}/${endpoint}`;
      } else if (modalType === 'guru') {
        endpoint = 'gurus';
        url = editingItem ? `${API_BASE_URL}/${endpoint}/${editingItem.id}` : `${API_BASE_URL}/${endpoint}`;
      }

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Gagal menyimpan data');
      }

      showAlert('success', `Data berhasil ${editingItem ? 'diupdate' : 'ditambahkan'}!`);
      closeModal();
      await fetchAllData();
    } catch (error) {
      showAlert('error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus data ini?')) return;
    
    setLoading(true);
    try {
      let endpoint = '';
      if (type === 'kelas') endpoint = 'kelas';
      else if (type === 'siswa') endpoint = 'siswas';
      else if (type === 'guru') endpoint = 'gurus';

      const response = await fetch(`${API_BASE_URL}/${endpoint}/${id}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
        }
      });

      if (!response.ok) throw new Error('Gagal menghapus data');

      showAlert('success', 'Data berhasil dihapus!');
      await fetchAllData();
    } catch (error) {
      showAlert('error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const getKelasName = (kelasId) => {
    const k = kelas.find(k => k.id === kelasId);
    return k ? k.nama_kelas : '-';
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Total Siswa</p>
              <p className="text-3xl font-bold mt-2">{siswas.length}</p>
            </div>
            <Users size={48} className="opacity-80" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Total Guru</p>
              <p className="text-3xl font-bold mt-2">{gurus.length}</p>
            </div>
            <GraduationCap size={48} className="opacity-80" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Total Kelas</p>
              <p className="text-3xl font-bold mt-2">{kelas.length}</p>
            </div>
            <School size={48} className="opacity-80" />
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4">Ringkasan per Kelas</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">Kelas</th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">Tingkat</th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">Jumlah Siswa</th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">Jumlah Guru</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {kelas.map(k => (
                <tr key={k.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{k.nama_kelas}</td>
                  <td className="px-4 py-3">{k.tingkat}</td>
                  <td className="px-4 py-3">{siswas.filter(s => s.kelas_id === k.id).length}</td>
                  <td className="px-4 py-3">{gurus.filter(g => g.kelas_id === k.id).length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  const renderKelas = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Manajemen Kelas</h2>
        <button
          onClick={() => openModal('kelas')}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={20} /> Tambah Kelas
        </button>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-700">Nama Kelas</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-700">Tingkat</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-700">Kapasitas</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-700">Deskripsi</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-700">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {kelas.map(k => (
              <tr key={k.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{k.nama_kelas}</td>
                <td className="px-6 py-4">{k.tingkat}</td>
                <td className="px-6 py-4">{k.kapasitas}</td>
                <td className="px-6 py-4">{k.deskripsi}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => openModal('kelas', k)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete('kelas', k.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );

  const renderSiswa = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Manajemen Siswa</h2>
        <button
          onClick={() => openModal('siswa')}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={20} /> Tambah Siswa
        </button>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-700">NIS</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Nama</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Email</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Kelas</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Jenis Kelamin</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {siswas.map(s => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{s.nis}</td>
                <td className="px-6 py-4">{s.nama_lengkap}</td>
                <td className="px-6 py-4">{s.email}</td>
                <td className="px-6 py-4">{getKelasName(s.kelas_id)}</td>
                <td className="px-6 py-4">{s.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => openModal('siswa', s)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete('siswa', s.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );

  const renderGuru = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Manajemen Guru</h2>
        <button
          onClick={() => openModal('guru')}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={20} /> Tambah Guru
        </button>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-700">NIP</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Nama</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Email</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Mata Pelajaran</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Kelas</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {gurus.map(g => (
              <tr key={g.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{g.nip}</td>
                <td className="px-6 py-4">{g.nama_lengkap}</td>
                <td className="px-6 py-4">{g.email}</td>
                <td className="px-6 py-4">{g.mata_pelajaran}</td>
                <td className="px-6 py-4">{getKelasName(g.kelas_id)}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => openModal('guru', g)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete('guru', g.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Laporan</h2>

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <FileText size={20} /> Siswa per Kelas
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-gray-700">Kelas</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Tingkat</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Daftar Siswa</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Jumlah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reports.siswaPerKelas.map(r => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{r.nama_kelas}</td>
                  <td className="px-4 py-3">{r.tingkat}</td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      {r.siswas.length > 0 ? r.siswas.map(s => (
                        <div key={s.id} className="text-gray-600">• {s.nama_lengkap}</div>
                      )) : <span className="text-gray-400">Tidak ada siswa</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                      {r.siswas.length}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <GraduationCap size={20} /> Guru per Kelas
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-gray-700">Kelas</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Tingkat</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Daftar Guru</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Jumlah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reports.guruPerKelas.map(r => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{r.nama_kelas}</td>
                  <td className="px-4 py-3">{r.tingkat}</td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      {r.gurus.length > 0 ? r.gurus.map(g => (
                        <div key={g.id} className="text-gray-600">• {g.nama_lengkap} ({g.mata_pelajaran})</div>
                      )) : <span className="text-gray-400">Tidak ada guru</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                      {r.gurus.length}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <BarChart3 size={20} /> Laporan Lengkap
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-gray-700">Kelas</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Kapasitas</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Siswa</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Guru</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reports.laporanLengkap.map(r => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium">{r.nama_kelas}</div>
                    <div className="text-xs text-gray-500">Tingkat {r.tingkat}</div>
                  </td>
                  <td className="px-4 py-3">{r.kapasitas} siswa</td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      {r.siswas.length > 0 ? r.siswas.map(s => (
                        <div key={s.id} className="text-xs text-gray-600">• {s.nama_lengkap}</div>
                      )) : <span className="text-xs text-gray-400">Tidak ada</span>}
                    </div>
                    <div className="mt-2">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold">
                        {r.siswas.length} siswa
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      {r.gurus.length > 0 ? r.gurus.map(g => (
                        <div key={g.id} className="text-xs text-gray-600">
                          • {g.nama_lengkap} <span className="text-gray-400">({g.mata_pelajaran})</span>
                        </div>
                      )) : <span className="text-xs text-gray-400">Tidak ada</span>}
                    </div>
                    <div className="mt-2">
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold">
                        {r.gurus.length} guru
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  const renderModalContent = () => {
    if (modalType === 'kelas') {
      return (
        <form onSubmit={handleSubmit}>
          <Input
            label="Nama Kelas"
            type="text"
            value={formData.nama_kelas || ''}
            onChange={(e) => setFormData({ ...formData, nama_kelas: e.target.value })}
            required
          />
          <Input
            label="Tingkat"
            type="text"
            value={formData.tingkat || ''}
            onChange={(e) => setFormData({ ...formData, tingkat: e.target.value })}
            required
          />
          <Input
            label="Kapasitas"
            type="number"
            value={formData.kapasitas || ''}
            onChange={(e) => setFormData({ ...formData, kapasitas: e.target.value })}
            required
          />
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Deskripsi</label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              value={formData.deskripsi || ''}
              onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
            />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
              {editingItem ? 'Update' : 'Simpan'}
            </button>
            <button type="button" onClick={closeModal} className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400">
              Batal
            </button>
          </div>
        </form>
      );
    }
    else if (modalType === 'siswa') {
return (
<form onSubmit={handleSubmit}>
<Input
label="NIS"
type="text"
value={formData.nis || ''}
onChange={(e) => setFormData({ ...formData, nis: e.target.value })}
required
/>
<Input
label="Nama Lengkap"
type="text"
value={formData.nama_lengkap || ''}
onChange={(e) => setFormData({ ...formData, nama_lengkap: e.target.value })}
required
/>
<Input
label="Email"
type="email"
value={formData.email || ''}
onChange={(e) => setFormData({ ...formData, email: e.target.value })}
required
/>
<Input
label="No Telepon"
type="tel"
value={formData.no_telepon || ''}
onChange={(e) => setFormData({ ...formData, no_telepon: e.target.value })}
required
/>
<Input
label="Tanggal Lahir"
type="date"
value={formData.tanggal_lahir || ''}
onChange={(e) => setFormData({ ...formData, tanggal_lahir: e.target.value })}
required
/>
<Select
label="Jenis Kelamin"
options={[
{ value: 'L', label: 'Laki-laki' },
{ value: 'P', label: 'Perempuan' }
]}
value={formData.jenis_kelamin || ''}
onChange={(e) => setFormData({ ...formData, jenis_kelamin: e.target.value })}
required
/>
<Select
label="Kelas"
options={kelas.map(k => ({ value: k.id, label: k.nama_kelas }))}
value={formData.kelas_id || ''}
onChange={(e) => setFormData({ ...formData, kelas_id: parseInt(e.target.value) })}
/>
<div className="mb-4">
<label className="block text-sm font-medium text-gray-700 mb-2">Alamat</label>
<textarea
className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
rows="3"
value={formData.alamat || ''}
onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
/>
</div>
<div className="flex gap-3">
<button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
{editingItem ? 'Update' : 'Simpan'}
</button>
<button type="button" onClick={closeModal} className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400">
Batal
</button>
</div>
</form>
);
} else if (modalType === 'guru') {
return (
<form onSubmit={handleSubmit}>
<Input
label="NIP"
type="text"
value={formData.nip || ''}
onChange={(e) => setFormData({ ...formData, nip: e.target.value })}
required
/>
<Input
label="Nama Lengkap"
type="text"
value={formData.nama_lengkap || ''}
onChange={(e) => setFormData({ ...formData, nama_lengkap: e.target.value })}
required
/>
<Input
label="Email"
type="email"
value={formData.email || ''}
onChange={(e) => setFormData({ ...formData, email: e.target.value })}
required
/>
<Input
label="No Telepon"
type="tel"
value={formData.no_telepon || ''}
onChange={(e) => setFormData({ ...formData, no_telepon: e.target.value })}
required
/>
<Input
label="Mata Pelajaran"
type="text"
value={formData.mata_pelajaran || ''}
onChange={(e) => setFormData({ ...formData, mata_pelajaran: e.target.value })}
required
/>
<Select
label="Kelas"
options={kelas.map(k => ({ value: k.id, label: k.nama_kelas }))}
value={formData.kelas_id || ''}
onChange={(e) => setFormData({ ...formData, kelas_id: parseInt(e.target.value) })}
/>
<div className="mb-4">
<label className="block text-sm font-medium text-gray-700 mb-2">Alamat</label>
<textarea
className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
rows="3"
value={formData.alamat || ''}
onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
/>
</div>
<div className="flex gap-3">
<button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
{editingItem ? 'Update' : 'Simpan'}
</button>
<button type="button" onClick={closeModal} className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400">
Batal
</button>
</div>
</form>
);
}
};
return (
<div className="min-h-screen bg-gray-50">
<header className="bg-white shadow-sm">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <School className="text-blue-600" size={32} />
        <h1 className="text-2xl font-bold text-gray-800">Sistem Manajemen Sekolah</h1>
      </div>

      {/* USER DROPDOWN - TAMBAHKAN INI */}
      <div className="relative">
        <button
          onClick={() => setShowUserDropdown(!showUserDropdown)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
        >
          <span>{user.name}</span>
          <ChevronDown size={16} />
        </button>

        {showUserDropdown && (
  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50">
    <Link href={route('profile.edit')} className="block px-4 py-2 hover:bg-gray-50">
      Profile
    </Link>
    <button 
      onClick={() => router.post(route('logout'))}
      className="block w-full text-left px-4 py-2 hover:bg-gray-50 text-red-600"
    >
      Log Out
    </button>
  </div>
)}
      </div>
    </div>
  </div>
</header>
  {alert && <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4"><Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} /></div>}

  <nav className="bg-white border-b">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex gap-8">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 size={18} /> },
          { id: 'kelas', label: 'Kelas', icon: <School size={18} /> },
          { id: 'siswa', label: 'Siswa', icon: <Users size={18} /> },
          { id: 'guru', label: 'Guru', icon: <GraduationCap size={18} /> },
          { id: 'reports', label: 'Laporan', icon: <FileText size={18} /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium transition ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  </nav>

  <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    {loading && <div className="text-center py-8">Loading...</div>}
    {!loading && activeTab === 'dashboard' && renderDashboard()}
    {!loading && activeTab === 'kelas' && renderKelas()}
    {!loading && activeTab === 'siswa' && renderSiswa()}
    {!loading && activeTab === 'guru' && renderGuru()}
    {!loading && activeTab === 'reports' && renderReports()}
  </main>

  <Modal
    isOpen={isModalOpen}
    onClose={closeModal}
    title={`${editingItem ? 'Edit' : 'Tambah'} ${
      modalType === 'kelas' ? 'Kelas' : modalType === 'siswa' ? 'Siswa' : 'Guru'
    }`}
  >
    {renderModalContent()}
  </Modal>
</div>
);
};
export default SchoolManagement;