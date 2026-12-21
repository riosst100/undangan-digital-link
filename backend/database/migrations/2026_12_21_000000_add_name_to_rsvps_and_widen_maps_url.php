<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Guests who open the invitation without a personal link type their own name.
        Schema::table('rsvps', fn (Blueprint $table) => $table->string('name')->nullable());

        // Full Google Maps URLs are often longer than 255 characters.
        Schema::table('events', fn (Blueprint $table) => $table->text('maps_url')->nullable()->change());
    }

    public function down(): void
    {
        // maps_url stays text: shrinking it could fail on, or truncate, stored links.
        Schema::table('rsvps', fn (Blueprint $table) => $table->dropColumn('name'));
    }
};
