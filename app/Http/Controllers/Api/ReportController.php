<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Kelas;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    // Laporan Siswa per Kelas
    public function siswaPerKelas()
    {
        $data = Kelas::with('siswas')->get()->map(function ($kelas) {
            return [
                'kelas_id' => $kelas->id,
                'nama_kelas' => $kelas->nama_kelas,
                'tingkat' => $kelas->tingkat,
                'jumlah_siswa' => $kelas->siswas->count(),
                'siswas' => $kelas->siswas,
            ];
        });

        return response()->json($data);
    }

    // Laporan Guru per Kelas
    public function guruPerKelas()
    {
        $data = Kelas::with('gurus')->get()->map(function ($kelas) {
            return [
                'kelas_id' => $kelas->id,
                'nama_kelas' => $kelas->nama_kelas,
                'tingkat' => $kelas->tingkat,
                'jumlah_guru' => $kelas->gurus->count(),
                'gurus' => $kelas->gurus,
            ];
        });

        return response()->json($data);
    }

    // Laporan Lengkap (Siswa, Guru, Kelas)
    public function laporanLengkap()
    {
        $data = Kelas::with(['siswas', 'gurus'])->get()->map(function ($kelas) {
            return [
                'kelas_id' => $kelas->id,
                'nama_kelas' => $kelas->nama_kelas,
                'tingkat' => $kelas->tingkat,
                'kapasitas' => $kelas->kapasitas,
                'jumlah_siswa' => $kelas->siswas->count(),
                'jumlah_guru' => $kelas->gurus->count(),
                'siswas' => $kelas->siswas,
                'gurus' => $kelas->gurus,
            ];
        });

        return response()->json($data);
    }
}