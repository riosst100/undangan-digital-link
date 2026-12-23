<?php

use App\Models\User;
use Database\Seeders\TemplateCatalog;
use Illuminate\Database\Migrations\Migration;

// Production never runs seeders: new built-in templates are added here.
return new class extends Migration
{
    public function up(): void
    {
        $admin = User::where('role', 'admin')->orderBy('created_at')->first();

        TemplateCatalog::upsert($admin, TemplateCatalog::definition('monochrome-arch'));
    }

    public function down(): void
    {
        // Left in place: invitations may already use it. Deactivate it from the admin instead.
    }
};
