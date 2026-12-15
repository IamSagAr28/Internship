<?php

namespace Tests\Feature;

use Tests\TestCase;

class AssetRoutingTest extends TestCase
{
    public function test_stylesheet_asset_is_served_via_laravel_when_public_static_serving_fails(): void
    {
        $response = $this->get('/assets/css/styles.css');

        $response->assertOk();
        $response->assertHeader('content-type', 'text/css; charset=UTF-8');
    }
}
