<?php

namespace Database\Seeders;

use App\Models\Template;
use App\Models\TemplateVersion;
use App\Models\Theme;
use App\Models\ThemeVersion;
use App\Models\User;
use App\Support\TierPricing;
use Illuminate\Support\Facades\Schema;

/**
 * Built-in template catalog. Used by DatabaseSeeder (local/dev) and by data
 * migrations that add a new template to production, where seeders never run.
 */
class TemplateCatalog
{
    /**
     * Find one built-in template definition by slug.
     *
     * @return array<string, mixed>
     */
    public static function definition(string $slug): array
    {
        foreach (self::definitions() as $definition) {
            if ($definition['slug'] === $slug) {
                return $definition;
            }
        }

        throw new \InvalidArgumentException("Unknown template {$slug}");
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    public static function definitions(): array
    {
        return [
            [
                'name' => 'Elegant Gold',
                'slug' => 'elegant-gold',
                'price' => 150_000,
                'tier' => 'standard',
                'colors' => [
                    'primary' => '#C9A86A', 'secondary' => '#E8DCC8', 'background' => '#FBF7F0',
                    'surface' => '#FFFFFF', 'text' => '#302C27', 'muted' => '#81786E',
                ],
                'typography' => ['heading' => 'Playfair Display', 'body' => 'Inter'],
                'animation' => 'fade-up',
                'sections' => [
                    ['type' => 'cover', 'variant' => 'fullscreen'],
                    ['type' => 'guest_greeting', 'variant' => 'default'],
                    ['type' => 'couple', 'variant' => 'classic'],
                    ['type' => 'story', 'variant' => 'timeline'],
                    ['type' => 'event', 'variant' => 'card'],
                    ['type' => 'gallery', 'variant' => 'grid'],
                    ['type' => 'quote', 'variant' => 'default', 'settings' => [
                        'text' => 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup agar kamu merasa tenteram kepadanya.',
                    ]],
                    ['type' => 'gift', 'variant' => 'default'],
                    ['type' => 'rsvp', 'variant' => 'form'],
                    ['type' => 'closing', 'variant' => 'default'],
                ],
            ],
            [
                'name' => 'Floral Garden',
                'slug' => 'floral-garden',
                'price' => 175_000,
                'tier' => 'standard',
                'colors' => [
                    'primary' => '#A9744F', 'secondary' => '#F3E9DD', 'background' => '#FFFBF5',
                    'surface' => '#FFFFFF', 'text' => '#3A2E22', 'muted' => '#8C7A68',
                ],
                'typography' => ['heading' => 'Cormorant Garamond', 'body' => 'Inter'],
                'animation' => 'fade',
                'sections' => [
                    ['type' => 'cover', 'variant' => 'minimal'],
                    ['type' => 'guest_greeting', 'variant' => 'default'],
                    ['type' => 'couple', 'variant' => 'split'],
                    ['type' => 'event', 'variant' => 'timeline'],
                    ['type' => 'story', 'variant' => 'timeline'],
                    ['type' => 'gallery', 'variant' => 'grid'],
                    ['type' => 'rsvp', 'variant' => 'form'],
                    ['type' => 'closing', 'variant' => 'default'],
                ],
            ],
            [
                'name' => 'Minimalist White',
                'slug' => 'minimalist-white',
                'price' => 99_000,
                'tier' => 'standard',
                'colors' => [
                    'primary' => '#111111', 'secondary' => '#E5E5E5', 'background' => '#FFFFFF',
                    'surface' => '#FAFAFA', 'text' => '#111111', 'muted' => '#767676',
                ],
                'typography' => ['heading' => 'Marcellus', 'body' => 'Inter'],
                'animation' => 'fade',
                'sections' => [
                    ['type' => 'cover', 'variant' => 'minimal'],
                    ['type' => 'couple', 'variant' => 'split'],
                    ['type' => 'event', 'variant' => 'card'],
                    ['type' => 'rsvp', 'variant' => 'form'],
                    ['type' => 'closing', 'variant' => 'default'],
                ],
            ],
            [
                'name' => 'Black Luxury',
                'slug' => 'black-luxury',
                'price' => 250_000,
                'tier' => 'exclusive',
                'colors' => [
                    'primary' => '#D4AF37', 'secondary' => '#2A2A2A', 'background' => '#0D0D0D',
                    'surface' => '#1A1A1A', 'text' => '#F5F5F0', 'muted' => '#A8A29A',
                ],
                'typography' => ['heading' => 'Playfair Display', 'body' => 'Poppins'],
                'animation' => 'fade-up',
                'sections' => [
                    ['type' => 'cover', 'variant' => 'fullscreen'],
                    ['type' => 'couple', 'variant' => 'classic'],
                    ['type' => 'event', 'variant' => 'timeline'],
                    ['type' => 'quote', 'variant' => 'default', 'settings' => [
                        'text' => 'Cinta sejati adalah bertemu jiwa sebelum bertemu raga.',
                    ]],
                    ['type' => 'gallery', 'variant' => 'grid'],
                    ['type' => 'gift', 'variant' => 'default'],
                    ['type' => 'rsvp', 'variant' => 'form'],
                    ['type' => 'closing', 'variant' => 'default'],
                ],
            ],
            [
                'name' => 'Sage Botanical',
                'slug' => 'sage-botanical',
                'price' => 175_000,
                'tier' => 'standard',
                'colors' => [
                    'primary' => '#7C8B6F', 'secondary' => '#E7EAE1', 'background' => '#FAF9F4',
                    'surface' => '#FFFFFF', 'text' => '#3A3F33', 'muted' => '#8A8F7E',
                ],
                'typography' => ['heading' => 'EB Garamond', 'body' => 'Inter'],
                'animation' => 'fade-up',
                'sections' => [
                    ['type' => 'cover', 'variant' => 'minimal'],
                    ['type' => 'guest_greeting', 'variant' => 'default'],
                    ['type' => 'couple', 'variant' => 'classic'],
                    ['type' => 'story', 'variant' => 'timeline'],
                    ['type' => 'event', 'variant' => 'card'],
                    ['type' => 'gallery', 'variant' => 'grid'],
                    ['type' => 'gift', 'variant' => 'default'],
                    ['type' => 'rsvp', 'variant' => 'form'],
                    ['type' => 'closing', 'variant' => 'default'],
                ],
            ],
            [
                'name' => 'Modern Editorial',
                'slug' => 'modern-editorial',
                'price' => 225_000,
                'tier' => 'exclusive',
                'colors' => [
                    'primary' => '#1F1F1F', 'secondary' => '#D9D2C5', 'background' => '#F4F1EA',
                    'surface' => '#FFFFFF', 'text' => '#1F1F1F', 'muted' => '#75705F',
                ],
                'typography' => ['heading' => 'Marcellus', 'body' => 'Poppins'],
                'animation' => 'slide',
                'sections' => [
                    ['type' => 'cover', 'variant' => 'fullscreen'],
                    ['type' => 'couple', 'variant' => 'split'],
                    ['type' => 'event', 'variant' => 'timeline'],
                    ['type' => 'quote', 'variant' => 'default', 'settings' => [
                        'text' => 'Bersama menulis kisah baru, sehidup semati.',
                    ]],
                    ['type' => 'rsvp', 'variant' => 'form'],
                    ['type' => 'closing', 'variant' => 'default'],
                ],
            ],
            [
                'name' => 'Modern Botanical Editorial',
                'slug' => 'modern-botanical-editorial',
                'price' => 275_000,
                'tier' => 'exclusive',
                'colors' => [
                    'primary' => '#8B6F47', 'secondary' => '#E4D9C4', 'background' => '#FBF6EE',
                    'surface' => '#FFFFFF', 'text' => '#2E2A24', 'muted' => '#8A7F6E',
                ],
                'backgroundImage' => 'linear-gradient(180deg, #FDF9F2 0%, #F3E9D6 45%, #EFE2CB 100%)',
                'typography' => ['heading' => 'Cormorant Garamond', 'body' => 'Inter'],
                'animation' => 'fade-up',
                'sections' => [
                    ['type' => 'cover', 'variant' => 'arch'],
                    ['type' => 'guest_greeting', 'variant' => 'default'],
                    ['type' => 'couple', 'variant' => 'overlap'],
                    ['type' => 'story', 'variant' => 'timeline'],
                    ['type' => 'event', 'variant' => 'ornate'],
                    ['type' => 'gallery', 'variant' => 'masonry'],
                    ['type' => 'quote', 'variant' => 'default', 'settings' => [
                        'text' => 'Dua hati, satu tujuan, selamanya bersama dalam suka dan duka.',
                    ]],
                    ['type' => 'gift', 'variant' => 'default'],
                    ['type' => 'rsvp', 'variant' => 'form'],
                    ['type' => 'closing', 'variant' => 'default'],
                ],
            ],
            [
                'name' => 'Floral Romance',
                'slug' => 'floral-romance',
                'price' => 225_000,
                'tier' => 'exclusive',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1670529776180-60e4132ab90c?auto=format&fit=crop&w=800&q=80',
                'colors' => [
                    'primary' => '#B8637A', 'secondary' => '#F3DDE1', 'background' => '#FFF8F4',
                    'surface' => '#FFFFFF', 'text' => '#3B2A2E', 'muted' => '#9C8189',
                ],
                'backgroundImage' => 'linear-gradient(180deg, #FFFBF8 0%, #FDEEF1 50%, #F7DEE3 100%)',
                'typography' => ['heading' => 'Cormorant Garamond', 'body' => 'Inter'],
                'animation' => 'fade-up',
                'sections' => [
                    ['type' => 'cover', 'variant' => 'arch'],
                    ['type' => 'guest_greeting', 'variant' => 'default'],
                    ['type' => 'couple', 'variant' => 'overlap'],
                    ['type' => 'story', 'variant' => 'timeline'],
                    ['type' => 'event', 'variant' => 'ornate'],
                    ['type' => 'gallery', 'variant' => 'masonry'],
                    ['type' => 'quote', 'variant' => 'default', 'settings' => [
                        'text' => 'Kasih itu sabar, kasih itu murah hati, ia tidak cemburu, ia tidak memegahkan diri dan tidak sombong.',
                    ]],
                    ['type' => 'gift', 'variant' => 'default'],
                    ['type' => 'rsvp', 'variant' => 'form'],
                    ['type' => 'closing', 'variant' => 'default'],
                ],
            ],
            [
                'name' => 'Caramel Rustic',
                'slug' => 'caramel-rustic',
                'price' => 175_000,
                'tier' => 'standard',
                'colors' => [
                    'primary' => '#A8753A', 'secondary' => '#EBD9C3', 'background' => '#FFF9F4',
                    'surface' => '#FFFFFF', 'text' => '#4A4540', 'muted' => '#7B7570',
                ],
                'typography' => ['heading' => 'Elsie', 'body' => 'Inria Serif'],
                'radius' => ['card' => '6px', 'button' => '6px'],
                'animation' => 'fade-up',
                'sections' => [
                    ['type' => 'cover', 'variant' => 'rustic'],
                    ['type' => 'couple', 'variant' => 'rustic'],
                    ['type' => 'gallery', 'variant' => 'rustic'],
                    ['type' => 'quote', 'variant' => 'rustic', 'settings' => [
                        'text' => 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir. (Q.S. Ar-Rum: 21)',
                    ]],
                    ['type' => 'event', 'variant' => 'rustic'],
                    ['type' => 'story', 'variant' => 'timeline'],
                    ['type' => 'rsvp', 'variant' => 'rustic'],
                    ['type' => 'gift', 'variant' => 'rustic'],
                    ['type' => 'closing', 'variant' => 'rustic'],
                ],
            ],
            [
                'name' => 'Monochrome Arch',
                'slug' => 'monochrome-arch',
                'price' => 175_000,
                'tier' => 'standard',
                'colors' => [
                    'primary' => '#111111', 'secondary' => '#E6E6E6', 'background' => '#FFFFFF',
                    'surface' => '#FFFFFF', 'text' => '#111111', 'muted' => '#5C5C5C',
                ],
                'typography' => ['heading' => 'Cormorant Upright', 'body' => 'Inter'],
                'radius' => ['card' => '10px', 'button' => '2px'],
                'animation' => 'fade-up',
                'sections' => [
                    ['type' => 'cover', 'variant' => 'mono'],
                    ['type' => 'quote', 'variant' => 'mono', 'settings' => [
                        'text' => 'Dan di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir. (QS. Ar-Rum: 21)',
                    ]],
                    ['type' => 'couple', 'variant' => 'mono'],
                    ['type' => 'event', 'variant' => 'mono'],
                    ['type' => 'story', 'variant' => 'timeline'],
                    ['type' => 'gallery', 'variant' => 'mono'],
                    ['type' => 'gift', 'variant' => 'mono'],
                    ['type' => 'rsvp', 'variant' => 'mono'],
                    ['type' => 'closing', 'variant' => 'mono'],
                ],
            ],
        ];
    }

    /**
     * @param  array<string, mixed>  $definition
     */
    public static function upsert(?User $admin, array $definition): void
    {
        $template = Template::updateOrCreate(
            ['slug' => $definition['slug']],
            [
                'name' => $definition['name'],
                'is_active' => true,
                'created_by' => $admin?->id,
                // The admin's tier price, once set, wins over the catalog price.
                'price' => (Schema::hasTable('settings') ? TierPricing::for($definition['tier']) : null) ?? $definition['price'],
                'tier' => $definition['tier'],
                'thumbnail_url' => $definition['thumbnail_url'] ?? null,
            ],
        );

        $sections = array_map(
            fn (array $section) => [
                'type' => $section['type'],
                'variant' => $section['variant'],
                'enabled' => true,
                'settings' => $section['settings'] ?? [],
            ],
            $definition['sections'],
        );

        TemplateVersion::updateOrCreate(
            ['template_id' => $template->id, 'version' => 1],
            [
                'status' => 'published',
                'created_by' => $admin?->id,
                'schema' => [
                    'name' => $definition['name'],
                    'version' => 1,
                    'sections' => $sections,
                ],
            ],
        );

        $theme = Theme::firstOrCreate(
            ['slug' => $definition['slug']],
            ['name' => $definition['name'], 'is_active' => true, 'created_by' => $admin?->id],
        );

        ThemeVersion::firstOrCreate(
            ['theme_id' => $theme->id, 'version' => 1],
            [
                'status' => 'published',
                'created_by' => $admin?->id,
                'tokens' => [
                    'name' => $definition['name'],
                    'version' => 1,
                    'colors' => $definition['colors'],
                    'typography' => $definition['typography'],
                    'radius' => $definition['radius'] ?? ['card' => '16px', 'button' => '999px'],
                    'animations' => ['preset' => $definition['animation']],
                    ...(isset($definition['backgroundImage']) ? ['backgroundImage' => $definition['backgroundImage']] : []),
                ],
            ],
        );
    }
}
