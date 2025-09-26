<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class GuardSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Guard::create([
            'name' => 'John Doe',
            'rank' => 'Senior Guard',
            'shift' => 'Day',
            'status' => 'Active',
        ]);
    }
}
