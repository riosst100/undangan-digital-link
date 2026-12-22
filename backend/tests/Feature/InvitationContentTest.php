<?php

namespace Tests\Feature;

use App\Models\Media;
use App\Models\Template;
use App\Models\Theme;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class InvitationContentTest extends TestCase
{
    use RefreshDatabase;

    private User $owner;

    protected function setUp(): void
    {
        parent::setUp();

        $this->owner = User::factory()->create(['role' => 'customer']);
        $template = Template::create(['name' => 'Gold', 'slug' => 'gold', 'is_active' => true]);
        foreach ([1, 2] as $version) {
            $template->versions()->create(['version' => $version, 'schema' => ['sections' => [['type' => 'couple', 'variant' => 'classic', 'enabled' => true]]], 'status' => 'published']);
        }
        Theme::create(['name' => 'Gold', 'slug' => 'gold', 'is_active' => true])
            ->versions()->create(['version' => 1, 'tokens' => ['name' => 'Gold'], 'status' => 'published']);
    }

    private function createInvitation(array $data = []): string
    {
        return $this->actingAs($this->owner)
            ->postJson('/api/customer/invitations', ['slug' => 'andi-sinta', 'template_slug' => 'gold', 'groom_name' => 'Andi', 'bride_name' => 'Sinta', ...$data])
            ->assertStatus(201)->json('data.id');
    }

    private function content(array $data = []): array
    {
        return [
            'couple' => ['groom_name' => 'Andi Saputra', 'groom_nickname' => 'Andi', 'bride_name' => 'Sinta Wijaya'],
            'events' => [['type' => 'akad', 'title' => 'Akad', 'date' => '2027-01-10', 'start_time' => '08:00', 'maps_url' => 'https://maps.google.com/'.str_repeat('a', 400)]],
            'story' => ['title' => 'Kisah', 'items' => [['year' => '2020', 'title' => 'Bertemu']]],
            'gallery' => [],
            'gifts' => [['bank_name' => 'BCA', 'account_number' => '123', 'account_holder' => 'Andi']],
            ...$data,
        ];
    }

    public function test_customer_can_create_fill_publish_and_receive_rsvps(): void
    {
        Storage::fake('public');
        $id = $this->createInvitation();
        $base = "/api/customer/invitations/{$id}";

        $this->postJson("{$base}/publish")->assertStatus(422);

        $mediaId = $this->post('/api/customer/media', ['image' => UploadedFile::fake()->image('a.jpg', 40, 30)], ['Accept' => 'application/json'])
            ->assertStatus(201)->json('data.id');

        $this->putJson("{$base}/content", $this->content(['gallery' => [['media_id' => $mediaId]]]))
            ->assertOk()
            ->assertJsonPath('data.content.events.0.start_time', '08:00')
            ->assertJsonPath('data.content.gallery.0.media_id', $mediaId);
        // Saving again replaces rather than duplicates.
        $this->putJson("{$base}/content", $this->content(['gallery' => [['media_id' => $mediaId]]]))->assertOk()->assertJsonCount(1, 'data.content.events');

        $this->getJson("{$base}/preview")->assertOk()->assertJsonPath('data.content.cover.groomNickname', 'Andi');
        $this->getJson('/api/public/invitations/andi-sinta')->assertStatus(404);
        $this->postJson("{$base}/publish")->assertOk();

        $public = $this->getJson('/api/public/invitations/andi-sinta')->assertOk()
            ->assertJsonPath('data.content.event.events.0.startTime', '08:00');
        $this->assertNotNull($public->json('data.content.cover.coverPhotoUrl'));

        $token = $this->postJson("{$base}/guests", ['name' => 'Budi'])->json('data.token');
        $rsvp = ['attendance' => 'attending', 'guest_count' => 2];
        $this->postJson('/api/public/invitations/andi-sinta/rsvp', $rsvp)->assertStatus(422);
        $this->postJson('/api/public/invitations/andi-sinta/rsvp', [...$rsvp, 'name' => 'Tamu'])->assertStatus(201);
        $this->postJson('/api/public/invitations/andi-sinta/rsvp', [...$rsvp, 'guest_token' => $token])->assertStatus(201);
        $this->postJson('/api/public/invitations/andi-sinta/rsvp', [...$rsvp, 'guest_token' => $token, 'attendance' => 'maybe'])->assertStatus(201);

        $rows = collect($this->getJson("{$base}/rsvps")->assertOk()->assertJsonCount(2, 'data')->json('data'))->keyBy('name');
        $this->assertSame('maybe', $rows['Budi']['attendance']);
    }

    public function test_reserved_malformed_and_taken_slugs_are_rejected(): void
    {
        $this->createInvitation();
        foreach (['admin', 'Andi Sinta', 'a_b', 'andi-sinta'] as $slug) {
            $this->postJson('/api/customer/invitations', ['slug' => $slug, 'template_slug' => 'gold'])->assertStatus(422);
        }
    }

    public function test_other_customers_content_and_media_are_protected(): void
    {
        $id = $this->createInvitation();
        $other = User::factory()->create(['role' => 'customer']);
        $foreign = Media::create(['owner_id' => $other->id, 'disk' => 'public', 'path' => 'x.jpg', 'original_filename' => 'x.jpg', 'mime_type' => 'image/jpeg', 'size_bytes' => 1]);

        $this->putJson("/api/customer/invitations/{$id}/content", $this->content(['gallery' => [['media_id' => $foreign->id]]]))->assertStatus(422);

        $this->actingAs($other);
        $this->putJson("/api/customer/invitations/{$id}/content", $this->content())->assertStatus(403);
        $this->getJson("/api/customer/invitations/{$id}/preview")->assertStatus(403);
        $this->getJson("/api/customer/invitations/{$id}/rsvps")->assertStatus(403);
        $this->getJson('/api/admin/invitations')->assertStatus(403);
    }

    public function test_unsafe_map_links_are_rejected_and_admin_can_list(): void
    {
        $id = $this->createInvitation();
        $content = $this->content();
        $content['events'][0]['maps_url'] = 'javascript:alert(1)';
        $this->putJson("/api/customer/invitations/{$id}/content", $content)->assertStatus(422);

        $this->actingAs(User::factory()->create(['role' => 'admin']))
            ->getJson('/api/admin/invitations')->assertOk()->assertJsonPath('data.0.customer.email', $this->owner->email);
    }

    public function test_customer_can_attach_background_music(): void
    {
        Storage::fake('public');
        $id = $this->createInvitation();
        $base = "/api/customer/invitations/{$id}";
        $headers = ['Accept' => 'application/json'];

        $photoId = $this->post('/api/customer/media', ['image' => UploadedFile::fake()->image('a.jpg')], $headers)->json('data.id');
        $this->post('/api/customer/media', ['audio' => UploadedFile::fake()->create('lagu.txt', 10, 'text/plain')], $headers)->assertStatus(422);
        $this->post('/api/customer/media', ['audio' => UploadedFile::fake()->create('lagu.mp3', 11000, 'audio/mpeg')], $headers)->assertStatus(422);
        $songId = $this->post('/api/customer/media', ['audio' => UploadedFile::fake()->create('lagu.mp3', 300, 'audio/mpeg')], $headers)
            ->assertStatus(201)->json('data.id');

        // A photo is not a song.
        $this->putJson("{$base}/content", $this->content(['music_media_id' => $photoId]))->assertStatus(422);
        $this->putJson("{$base}/content", $this->content(['music_media_id' => $songId]))
            ->assertOk()
            ->assertJsonPath('data.content.music.media_id', $songId)
            ->assertJsonPath('data.content.music.name', 'lagu.mp3');
        // Not sending the field keeps the song.
        $this->putJson("{$base}/content", $this->content())->assertOk()->assertJsonPath('data.content.music.media_id', $songId);
        $this->assertNotNull($this->getJson("{$base}/preview")->json('data.music.url'));

        $this->putJson("{$base}/content", $this->content(['music_media_id' => null]))->assertOk()->assertJsonPath('data.content.music.media_id', null);
        $this->getJson("{$base}/preview")->assertJsonPath('data.music', null);
    }
}
