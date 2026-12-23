<?php

namespace Tests\Feature\Admin;

use App\Models\Template;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TierPricingTest extends TestCase
{
    use RefreshDatabase;

    public function test_only_admins_can_manage_tier_prices(): void
    {
        $this->actingAs(User::factory()->create(['role' => 'customer']))
            ->getJson('/api/admin/pricing')->assertStatus(403);
        $this->putJson('/api/admin/pricing', ['standard' => 1, 'premium' => 2])->assertStatus(403);
    }

    public function test_tier_price_applies_to_every_template_of_the_tier(): void
    {
        $standard = Template::create(['name' => 'A', 'slug' => 'a', 'is_active' => true, 'tier' => 'standard', 'price' => 99_000]);
        $premium = Template::create(['name' => 'B', 'slug' => 'b', 'is_active' => true, 'tier' => 'exclusive', 'price' => 250_000]);
        $this->actingAs(User::factory()->create(['role' => 'admin']));

        // Nothing set yet: templates keep their own prices.
        $this->getJson('/api/admin/pricing')->assertOk()->assertExactJson(['success' => true, 'data' => ['standard' => null, 'premium' => null]]);

        $this->putJson('/api/admin/pricing', ['standard' => 150_000, 'premium' => null])
            ->assertOk()->assertJsonPath('data.standard', 150_000)->assertJsonPath('data.premium', null);
        $this->assertSame(150_000, $standard->fresh()->price);
        $this->assertSame(250_000, $premium->fresh()->price);

        $this->putJson('/api/admin/pricing', ['standard' => 150_000, 'premium' => -1])->assertStatus(422);
        $this->putJson('/api/admin/pricing', ['standard' => 150_000, 'premium' => 300_000])->assertOk();
        $this->assertSame(300_000, $premium->fresh()->price);

        // Moving a template to a priced tier, or typing another price, keeps the tier price.
        $this->patchJson("/api/admin/templates/{$standard->id}", ['tier' => 'exclusive', 'price' => 1])->assertOk();
        $this->assertSame(300_000, $standard->fresh()->price);
        $this->getJson('/api/public/templates/catalog')->assertOk()->assertJsonPath('data.exclusive.0.price', 300_000);
    }
}
