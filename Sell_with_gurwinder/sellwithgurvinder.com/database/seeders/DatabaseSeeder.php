<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        \App\Models\register::updateOrCreate(
            ['email' => 'admin@sellwithgurvinder.com'],
            [
                'name' => 'Admin',
                'contact' => '317-832-6775',
                'city' => 'Greenwood',
                'password' => 'admin123',
                'usertype' => 'admin'
            ]
        );

        $this->call(BlogSeeder::class);
        $this->call(CountyPageSeeder::class);
    }
}
