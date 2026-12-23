<?php

namespace App\Support;

use App\Models\Setting;
use App\Models\Template;
use Illuminate\Support\Facades\DB;

/**
 * One price per template tier, set from the admin. While a tier has no price yet,
 * its templates keep their own prices. The "exclusive" tier is shown as "Premium".
 */
class TierPricing
{
    public const TIERS = ['standard', 'exclusive'];

    /** @return array{standard: ?int, exclusive: ?int} */
    public static function all(): array
    {
        return [
            'standard' => self::for('standard'),
            'exclusive' => self::for('exclusive'),
        ];
    }

    public static function for(string $tier): ?int
    {
        $price = Setting::read("price.{$tier}");

        return is_numeric($price) ? (int) $price : null;
    }

    /** Store a tier price and apply it to every template in that tier. */
    public static function set(string $tier, ?int $price): void
    {
        DB::transaction(function () use ($tier, $price) {
            Setting::write("price.{$tier}", $price);

            if ($price !== null) {
                Template::where('tier', $tier)->update(['price' => $price]);
            }
        });
    }
}
