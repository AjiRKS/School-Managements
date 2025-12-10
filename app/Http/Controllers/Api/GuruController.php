<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Guru;
use Illuminate\Http\Request;

class GuruController extends Controller
{
    public function index()
    {
        $gurus = Guru::with('kelas')->get();
        return response()->json($gurus);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nip' => 'required|string|unique:gurus,nip',
            'nama_lengkap' => 'required|string|max:255',
            'email' => 'required|email|unique:gurus,email',
            'no_telepon' => 'required|string|max:20',
            'alamat' => 'nullable|string',
            'mata_pelajaran' => 'required|string|max:255',
            'kelas_id' => 'nullable|exists:kelas,id',
        ]);

        $guru = Guru::create($validated);
        return response()->json($guru->load('kelas'), 201);
    }

    public function show(Guru $guru)
    {
        return response()->json($guru->load('kelas'));
    }

    public function update(Request $request, Guru $guru)
    {
        $validated = $request->validate([
            'nip' => 'required|string|unique:gurus,nip,' . $guru->id,
            'nama_lengkap' => 'required|string|max:255',
            'email' => 'required|email|unique:gurus,email,' . $guru->id,
            'no_telepon' => 'required|string|max:20',
            'alamat' => 'nullable|string',
            'mata_pelajaran' => 'required|string|max:255',
            'kelas_id' => 'nullable|exists:kelas,id',
        ]);

        $guru->update($validated);
        return response()->json($guru->load('kelas'));
    }

    public function destroy(Guru $guru)
    {
        $guru->delete();
        return response()->json(null, 204);
    }
}