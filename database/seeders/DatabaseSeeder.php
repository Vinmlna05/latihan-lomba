<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        \App\Models\Reactor::create([
            'id' => 'R-001',
            'nama' => 'Reaktor Alfa Utama',
            'lokasi' => 'Zona Utara, Blok A',
            'status' => 'AKTIF',
        ]);

        \App\Models\Reactor::create([
            'id' => 'R-002',
            'nama' => 'Reaktor Beta Sub',
            'lokasi' => 'Zona Timur, Blok C',
            'status' => 'PERAWATAN',
        ]);

        \App\Models\Reactor::create([
            'id' => 'R-003',
            'nama' => 'Reaktor Gamma',
            'lokasi' => 'Zona Selatan, Blok B',
            'status' => 'AKTIF',
        ]);

        \App\Models\Reactor::create([
            'id' => 'R-004',
            'nama' => 'Reaktor Delta-T',
            'lokasi' => 'Zona Barat, Blok D',
            'status' => 'OFFLINE',
        ]);
    }
}
