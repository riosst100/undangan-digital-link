<?php

namespace App\Http\Controllers\Admin;

use App\Http\Concerns\ApiResponses;
use App\Http\Controllers\Controller;
use App\Support\TierPricing;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PricingController extends Controller
{
    use ApiResponses;

    public function show(): JsonResponse
    {
        return $this->success($this->payload());
    }

    public function update(Request $request): JsonResponse
    {
        $data = $request->validate([
            'standard' => ['present', 'nullable', 'integer', 'min:0', 'max:100000000'],
            'premium' => ['present', 'nullable', 'integer', 'min:0', 'max:100000000'],
        ]);

        TierPricing::set('standard', $data['standard']);
        TierPricing::set('exclusive', $data['premium']);

        return $this->success($this->payload());
    }

    /** @return array{standard: ?int, premium: ?int} */
    private function payload(): array
    {
        $prices = TierPricing::all();

        return ['standard' => $prices['standard'], 'premium' => $prices['exclusive']];
    }
}
