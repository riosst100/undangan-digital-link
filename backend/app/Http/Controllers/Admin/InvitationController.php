<?php

namespace App\Http\Controllers\Admin;

use App\Http\Concerns\ApiResponses;
use App\Http\Controllers\Controller;
use App\Http\Resources\InvitationResource;
use App\Models\Invitation;
use Illuminate\Http\JsonResponse;

class InvitationController extends Controller
{
    use ApiResponses;

    public function index(): JsonResponse
    {
        $invitations = Invitation::with(['couple', 'template', 'user'])->withCount('rsvps')->latest()->get();

        return $this->success($invitations->map(fn (Invitation $invitation) => [
            ...(new InvitationResource($invitation))->resolve(),
            'customer' => $invitation->user?->only(['name', 'email']),
        ]));
    }
}
