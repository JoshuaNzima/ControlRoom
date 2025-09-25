<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles = [
            'super-admin',
            'administrator',

            //Accounts & Finance
            'finance-manager',
            'accountant',
            'accounts-assistant',

            //HR & Payroll
            'hr-manager',
            'hr-executive',
            'hr-assistant',

            //Operations
            'operations-manager',
            'operations-officer',
            'operations-assistant',

            //Control room
            'control-room-manager',
            'control-room-officer',
            'control-room-assistant',
            'dispatcher',

            //Administration
            'admin-manager',
            'admin-officer',
            'admin-assistant',
            'secretary',
            'receptionist',

            //Field Staff
            'supervisor',
            'guard',
            'canine-handler',
            'driver',
        ];

        foreach ($roles as $role) {
            Role::firstOrCreate(['name' => $role]);
        }
    }
}
