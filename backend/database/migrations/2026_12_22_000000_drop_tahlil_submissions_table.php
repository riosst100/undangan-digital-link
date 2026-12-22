<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

// Fitur undangan tahlil dihapus. Migrasi lama dibiarkan agar riwayat migrasi tetap utuh.
return new class extends Migration
{
    public function up(): void
    {
        Schema::dropIfExists('tahlil_submissions');
    }

    public function down(): void
    {
        // Tidak dipulihkan: fitur sudah dihapus.
    }
};
