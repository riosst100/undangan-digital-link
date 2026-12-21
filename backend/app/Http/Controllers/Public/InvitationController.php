<?php

namespace App\Http\Controllers\Public;

use App\Http\Concerns\ApiResponses;
use App\Http\Controllers\Controller;
use App\Models\AnalyticsEvent;
use App\Models\Guest;
use App\Models\Invitation;
use App\Models\Rsvp;
use App\Services\Invitations\InvitationPayload;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InvitationController extends Controller
{
    use ApiResponses;

    public function show(Request $request, InvitationPayload $payload, string $slug): JsonResponse
    {
        $invitation = Invitation::where('slug', $slug)
            ->where('status', 'published')
            ->first();

        if (! $invitation) {
            return $this->fail('Undangan tidak ditemukan.', 404);
        }

        $guest = null;

        if ($token = $request->query('to')) {
            $guest = Guest::where('invitation_id', $invitation->id)->where('token', $token)->first();

            if ($guest) {
                $guest->update(['opened_at' => $guest->opened_at ?? now()]);
            }
        }

        return $this->success($payload->build($invitation, $guest));
    }

    public function rsvp(Request $request, string $slug): JsonResponse
    {
        $invitation = Invitation::where('slug', $slug)->where('status', 'published')->firstOrFail();

        $validated = $request->validate([
            'guest_token' => ['nullable', 'string'],
            'name' => ['nullable', 'string', 'max:255'],
            'attendance' => ['required', 'in:attending,not_attending,maybe'],
            'guest_count' => ['required', 'integer', 'min:1', 'max:20'],
            'message' => ['nullable', 'string', 'max:1000'],
        ]);

        $guest = ($validated['guest_token'] ?? null)
            ? Guest::where('invitation_id', $invitation->id)->where('token', $validated['guest_token'])->first()
            : null;

        if (! $guest && blank($validated['name'] ?? null)) {
            return $this->fail('Isi nama Anda terlebih dahulu.', 422);
        }

        $answer = [
            'name' => $guest?->name ?? $validated['name'],
            'attendance' => $validated['attendance'],
            'guest_count' => $validated['guest_count'],
            'message' => $validated['message'] ?? null,
        ];

        // A personal link belongs to one guest: answering again replaces the earlier answer.
        $rsvp = $guest
            ? Rsvp::updateOrCreate(['invitation_id' => $invitation->id, 'guest_id' => $guest->id], $answer)
            : Rsvp::create(['invitation_id' => $invitation->id, ...$answer]);

        AnalyticsEvent::create([
            'invitation_id' => $invitation->id,
            'guest_id' => $guest?->id,
            'type' => 'rsvp_submit',
        ]);

        return $this->success(['id' => $rsvp->id], 201);
    }

    public function trackView(Request $request, string $slug): JsonResponse
    {
        $invitation = Invitation::where('slug', $slug)->where('status', 'published')->firstOrFail();

        AnalyticsEvent::create([
            'invitation_id' => $invitation->id,
            'type' => 'view',
            'device' => $request->header('Sec-Ch-Ua-Platform'),
            'browser' => $request->userAgent(),
            'referrer' => $request->header('referer'),
        ]);

        return $this->success(null, 204);
    }
}
