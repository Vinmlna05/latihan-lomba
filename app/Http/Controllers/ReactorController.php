<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Reactor;

class ReactorController extends Controller
{
    public function index()
    {
        $reactors = Reactor::orderBy('id', 'asc')->get();
        return response()->json($reactors);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'lokasi' => 'required|string|max:255',
            'status' => 'required|string|in:AKTIF,PERAWATAN,OFFLINE',
        ]);

        $reactor = Reactor::create($validated);

        return response()->json([
            'message' => 'Reaktor berhasil ditambahkan!',
            'data' => $reactor
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $reactor = Reactor::find($id);
        if (!$reactor) {
            return response()->json(['message' => 'Reaktor tidak ditemukan!'], 404);
        }

        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'lokasi' => 'required|string|max:255',
            'status' => 'required|string|in:AKTIF,PERAWATAN,OFFLINE',
        ]);

        $reactor->update($validated);

        return response()->json([
            'message' => 'Reaktor berhasil diperbarui!',
            'data' => $reactor
        ]);
    }

    public function destroy($id)
    {
        $reactor = Reactor::find($id);
        if (!$reactor) {
            return response()->json(['message' => 'Reaktor tidak ditemukan!'], 404);
        }

        $reactor->delete();

        return response()->json(['message' => 'Reaktor berhasil dihapus!']);
    }
}
