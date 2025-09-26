<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $superAdmin = User::firstOrCreate([
            'name' => 'Super Admin',
            'email' => 'superadmin@test.com',
            'password' => bcrypt('password123'),
        ]);
        $superAdmin->assignRole = 'super-admin';   

          $supervisor = User::firstOrCreate([
            'name' => 'Supervisor',
            'email' => 'super@test.com',
            'password' => bcrypt('password123'),
        ]);
        $supervisor->assignRole = 'supervisor'; 
    }
}
