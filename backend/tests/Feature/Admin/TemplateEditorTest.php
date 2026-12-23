<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class TemplateEditorTest extends TestCase
{
    use RefreshDatabase;

    private array $theme = [
        'colors' => [
            'primary' => '#C9A86A', 'secondary' => '#E8DCC8', 'background' => '#FBF7F0',
            'surface' => '#FFFFFF', 'text' => '#302C27', 'muted' => '#81786E',
        ],
        'typography' => ['heading' => 'Playfair Display', 'body' => 'Inter'],
        'animations' => ['preset' => 'fade-up'],
    ];

    private function makeTemplate(): string
    {
        $this->actingAs(User::factory()->create(['role' => 'admin']));

        return $this->postJson('/api/admin/templates', [
            'name' => 'Asli', 'slug' => 'asli', 'price' => 100_000, 'tier' => 'standard',
            'sections' => [['type' => 'cover', 'variant' => 'fullscreen', 'enabled' => true]],
            'theme' => $this->theme,
        ])->assertStatus(201)->json('data.id');
    }

    public function test_design_saves_text_overrides_radius_and_gradient(): void
    {
        $id = $this->makeTemplate();

        $res = $this->putJson("/api/admin/templates/{$id}/design", [
            'sections' => [[
                'type' => 'cover', 'variant' => 'fullscreen', 'enabled' => true,
                'settings' => ['el.0.text' => '<b>Pernikahan</b> Kami', 'el.1.text' => '   '],
            ]],
            'theme' => $this->theme + [
                'radius' => ['card' => '8px', 'button' => '999px'],
                'backgroundImage' => 'linear-gradient(180deg, #ffffff 0%, #eeeeee 100%)',
            ],
        ])->assertOk();

        $res->assertJsonPath('data.latest_version.schema.sections.0.settings', ['el.0.text' => 'Pernikahan Kami']);
        $res->assertJsonPath('data.theme.radius.card', '8px');
        $res->assertJsonPath('data.theme.backgroundImage', 'linear-gradient(180deg, #ffffff 0%, #eeeeee 100%)');

        // Clearing the gradient removes it; a url() gradient is rejected.
        $this->putJson("/api/admin/templates/{$id}/design", [
            'sections' => [['type' => 'cover', 'variant' => 'fullscreen']],
            'theme' => $this->theme + ['backgroundImage' => null],
        ])->assertOk()->assertJsonMissingPath('data.theme.backgroundImage');

        $this->putJson("/api/admin/templates/{$id}/design", [
            'sections' => [['type' => 'cover', 'variant' => 'fullscreen']],
            'theme' => $this->theme + ['backgroundImage' => 'url(https://x.test/a.png)'],
        ])->assertStatus(422);
    }

    public function test_admin_can_upload_design_image(): void
    {
        Storage::fake('public');
        $id = $this->makeTemplate();

        $url = $this->postJson("/api/admin/templates/{$id}/assets", ['image' => UploadedFile::fake()->image('bg.jpg')])
            ->assertStatus(201)->json('data.url');

        $this->assertStringContainsString("templates/{$id}/assets/", $url);
        $this->postJson("/api/admin/templates/{$id}/assets", ['image' => UploadedFile::fake()->create('x.pdf', 10)])
            ->assertStatus(422);
    }

    public function test_admin_can_duplicate_template(): void
    {
        $id = $this->makeTemplate();

        $this->postJson("/api/admin/templates/{$id}/duplicate", ['name' => 'Salinan', 'slug' => 'salinan'])
            ->assertStatus(201)
            ->assertJsonPath('data.slug', 'salinan')
            ->assertJsonPath('data.is_active', false)
            ->assertJsonPath('data.latest_version.schema.sections.0.variant', 'fullscreen')
            ->assertJsonPath('data.theme.colors.primary', '#C9A86A');

        $this->postJson("/api/admin/templates/{$id}/duplicate", ['name' => 'Lagi', 'slug' => 'asli'])->assertStatus(422);
        $this->actingAs(User::factory()->create(['role' => 'customer']))
            ->postJson("/api/admin/templates/{$id}/duplicate", ['name' => 'X', 'slug' => 'x'])->assertStatus(403);
    }
}
