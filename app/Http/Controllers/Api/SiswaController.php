<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Siswa;
use Illuminate\Http\Request;

class SiswaController extends Controller
{
    public function index()
    {
        $siswas = Siswa::with('kelas')->get();
        return response()->json($siswas);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nis' => 'required|string|unique:siswas,nis',
            'nama_lengkap' => 'required|string|max:255',
            'email' => 'required|email|unique:siswas,email',
            'no_telepon' => 'required|string|max:20',
            'alamat' => 'nullable|string',
            'tanggal_lahir' => 'required|date',
            'jenis_kelamin' => 'required|in:L,P',
            'kelas_id' => 'nullable|exists:kelas,id',
        ]);

        $siswa = Siswa::create($validated);
        return response()->json($siswa->load('kelas'), 201);
    }

    public function show(Siswa $siswa)
    {
        return response()->json($siswa->load('kelas'));
    }

    public function update(Request $request, Siswa $siswa)
    {
        $validated = $request->validate([
            'nis' => 'required|string|unique:siswas,nis,' . $siswa->id,
            'nama_lengkap' => 'required|string|max:255',
            'email' => 'required|email|unique:siswas,email,' . $siswa->id,
            'no_telepon' => 'required|string|max:20',
            'alamat' => 'nullable|string',
            'tanggal_lahir' => 'required|date',
            'jenis_kelamin' => 'required|in:L,P',
            'kelas_id' => 'nullable|exists:kelas,id',
        ]);

        $siswa->update($validated);
        return response()->json($siswa->load('kelas'));
    }

    public function destroy(Siswa $siswa)
    {
        $siswa->delete();
        return response()->json(null, 204);
    }
}