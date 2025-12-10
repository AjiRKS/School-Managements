<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Kelas;
use Illuminate\Http\Request;

class KelasController extends Controller
{
    public function index()
    {
        $kelas = Kelas::withCount(['siswas', 'gurus'])->get();
        return response()->json($kelas);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_kelas' => 'required|string|max:255',
            'tingkat' => 'required|string|max:255',
            'kapasitas' => 'required|integer|min:1',
            'deskripsi' => 'nullable|string',
        ]);

        $kelas = Kelas::create($validated);
        return response()->json($kelas, 201);
    }

    public function show(Kelas $kela)
    {
        return response()->json($kela->load(['siswas', 'gurus']));
    }

    public function update(Request $request, Kelas $kela)
    {
        $validated = $request->validate([
            'nama_kelas' => 'required|string|max:255',
            'tingkat' => 'required|string|max:255',
            'kapasitas' => 'required|integer|min:1',
            'deskripsi' => 'nullable|string',
        ]);

        $kela->update($validated);
        return response()->json($kela);
    }

    public function destroy(Kelas $kela)
    {
        $kela->delete();
        return response()->json(null, 204);
    }
}