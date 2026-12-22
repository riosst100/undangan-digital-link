<?php

namespace App\Models;

use App\Models\Concerns\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Validation\Rule;

class Invitation extends Model
{
    use HasFactory, HasUuid, SoftDeletes;

    /** First path segments used by the site and API; an invitation there would be unreachable. */
    private const RESERVED_SLUGS = [
        'admin', 'api', 'buku-tamu', 'dashboard', 'form', 'login', 'register', 'sanctum',
        'storage', 'templates', 'up', '_next', 'favicon', 'produk', 'harga', 'reseller', 'tentang-kami',
    ];

    public static function slugRules(?string $ignoreId = null): array
    {
        return [
            'string', 'max:100', 'regex:/^[a-z0-9]+(-[a-z0-9]+)*$/',
            Rule::notIn(self::RESERVED_SLUGS),
            Rule::unique('invitations', 'slug')->ignore($ignoreId),
        ];
    }

    protected $fillable = [
        'user_id', 'slug', 'template_id', 'template_version_id',
        'theme_id', 'theme_version_id', 'status', 'published_at',
        'share_template', 'share_message',
    ];

    protected function casts(): array
    {
        return ['published_at' => 'datetime'];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function template(): BelongsTo
    {
        return $this->belongsTo(Template::class);
    }

    public function templateVersion(): BelongsTo
    {
        return $this->belongsTo(TemplateVersion::class);
    }

    public function theme(): BelongsTo
    {
        return $this->belongsTo(Theme::class);
    }

    public function themeVersion(): BelongsTo
    {
        return $this->belongsTo(ThemeVersion::class);
    }

    public function couple(): HasOne
    {
        return $this->hasOne(Couple::class);
    }

    public function events(): HasMany
    {
        return $this->hasMany(Event::class)->orderBy('sort_order');
    }

    public function story(): HasOne
    {
        return $this->hasOne(Story::class);
    }

    public function gallery(): HasOne
    {
        return $this->hasOne(Gallery::class);
    }

    public function guests(): HasMany
    {
        return $this->hasMany(Guest::class);
    }

    public function rsvps(): HasMany
    {
        return $this->hasMany(Rsvp::class);
    }

    public function giftAccounts(): HasMany
    {
        return $this->hasMany(GiftAccount::class)->orderBy('sort_order');
    }

    /** Background song played after the guest opens the invitation. */
    public function music(): HasOne
    {
        return $this->hasOne(Music::class);
    }

    public function analyticsEvents(): HasMany
    {
        return $this->hasMany(AnalyticsEvent::class);
    }
}
