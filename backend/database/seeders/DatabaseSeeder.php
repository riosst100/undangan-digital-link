<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $admin = User::firstOrCreate(
            ['email' => 'admin@undangan-digital.link'],
            [
                'name' => 'Admin',
                'password' => Hash::make('password'),
                'role' => 'admin',
            ],
        );

        $customer = User::firstOrCreate(
            ['email' => 'customer@undangan-digital.link'],
            [
                'name' => 'Customer Demo',
                'password' => Hash::make('password'),
                'role' => 'customer',
            ],
        );

        foreach (TemplateCatalog::definitions() as $definition) {
            TemplateCatalog::upsert($admin, $definition);
        }

        $this->command?->info('Admin: admin@undangan-digital.link / password');
        $this->command?->info('Customer: customer@undangan-digital.link / password');
    }
}
