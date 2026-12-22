<?php

namespace App\Http\Controllers\Customer;

use App\Http\Concerns\ApiResponses;
use App\Http\Controllers\Controller;
use App\Http\Requests\Customer\StoreInvitationRequest;
use App\Http\Requests\Customer\UpdateInvitationContentRequest;
use App\Http\Resources\InvitationResource;
use App\Models\Invitation;
use App\Models\Media;
use App\Models\Rsvp;
use App\Models\Template;
use App\Models\TemplateVersion;
use App\Models\Theme;
use App\Models\ThemeVersion;
use App\Services\Invitations\InvitationPayload;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;

class InvitationController extends Controller
{
    use ApiResponses;

    public function index(Request $request): JsonResponse
    {
        $invitations = $request->user()->invitations()->with(['couple', 'template'])->withCount('rsvps')->latest()->get();

        return $this->success(InvitationResource::collection($invitations));
    }

    public function store(StoreInvitationRequest $request): JsonResponse
    {
        if ($request->filled('template_slug')) {
            // Templates and themes are paired 1:1 by slug (see Admin\TemplateController@store).
            $slug = $request->string('template_slug')->value();
            $templateVersion = Template::where('slug', $slug)->first()?->versions()->where('status', 'published')->latest('version')->first();
            $themeVersion = Theme::where('slug', $slug)->first()?->versions()->where('status', 'published')->latest('version')->first();

            if (! $templateVersion || ! $themeVersion) {
                return $this->fail('Desain ini belum bisa dipakai. Silakan pilih desain lain.', 422);
            }
        } else {
            $templateVersion = TemplateVersion::findOrFail($request->string('template_version_id'));
            $themeVersion = ThemeVersion::findOrFail($request->string('theme_version_id'));
        }

        $invitation = $request->user()->invitations()->create([
            'slug' => $request->string('slug'),
            'template_id' => $templateVersion->template_id,
            'template_version_id' => $templateVersion->id,
            'theme_id' => $themeVersion->theme_id,
            'theme_version_id' => $themeVersion->id,
            'status' => 'draft',
        ]);

        if ($request->filled('groom_name')) {
            $invitation->couple()->create($request->only('groom_name', 'bride_name'));
        }

        return $this->success(new InvitationResource($invitation), 201);
    }

    public function show(Invitation $invitation): JsonResponse
    {
        Gate::authorize('view', $invitation);

        $this->loadContent($invitation);

        return $this->success(new InvitationResource($invitation));
    }

    public function update(Request $request, Invitation $invitation): JsonResponse
    {
        Gate::authorize('update', $invitation);

        $validated = $request->validate([
            'slug' => ['sometimes', 'required', ...Invitation::slugRules($invitation->id)],
            'share_template' => ['sometimes', 'nullable', 'string', 'max:50'],
            'share_message' => ['sometimes', 'nullable', 'string', 'max:5000'],
        ]);

        $invitation->update($validated);

        return $this->success(new InvitationResource($invitation));
    }

    public function destroy(Invitation $invitation): JsonResponse
    {
        Gate::authorize('delete', $invitation);

        $invitation->delete();

        return $this->success(null, 204);
    }

    public function publish(Invitation $invitation): JsonResponse
    {
        Gate::authorize('update', $invitation);

        if (! $invitation->couple()->exists() || ! $invitation->events()->exists()) {
            return $this->fail('Lengkapi nama mempelai dan minimal satu acara sebelum mempublikasikan undangan.', 422);
        }

        $invitation->update(['status' => 'published', 'published_at' => now()]);

        return $this->success(new InvitationResource($invitation));
    }

    public function unpublish(Invitation $invitation): JsonResponse
    {
        Gate::authorize('update', $invitation);

        $invitation->update(['status' => 'unpublished']);

        return $this->success(new InvitationResource($invitation));
    }

    /** Replaces the whole content of the invitation in one go; the editor always sends all of it. */
    public function updateContent(UpdateInvitationContentRequest $request, Invitation $invitation): JsonResponse
    {
        Gate::authorize('update', $invitation);

        $data = $request->validated();

        if ($invitation->status === 'published' && $data['events'] === []) {
            return $this->fail('Undangan yang sudah dipublikasikan harus memiliki minimal satu acara.', 422);
        }

        $ordered = fn (array $rows) => collect($rows)->values()->map(fn (array $row, int $i) => [...$row, 'sort_order' => $i])->all();

        DB::transaction(function () use ($invitation, $data, $ordered) {
            $invitation->couple()->updateOrCreate([], $data['couple']);

            $invitation->events()->delete();
            $invitation->events()->createMany($ordered($data['events']));

            $story = $invitation->story()->updateOrCreate([], ['title' => $data['story']['title'] ?? null]);
            $story->items()->delete();
            $story->items()->createMany($ordered($data['story']['items']));

            $gallery = $invitation->gallery()->firstOrCreate([]);
            $gallery->items()->delete();
            $gallery->items()->createMany($ordered($data['gallery']));

            $invitation->giftAccounts()->delete();
            $invitation->giftAccounts()->createMany($ordered($data['gifts']));

            if (array_key_exists('music_media_id', $data)) {
                $song = $data['music_media_id'] ? Media::find($data['music_media_id']) : null;
                $song
                    ? $invitation->music()->updateOrCreate([], ['media_id' => $song->id, 'title' => $song->original_filename])
                    : $invitation->music()->delete();
            }
        });

        return $this->success(new InvitationResource($this->loadContent($invitation->fresh())));
    }

    public function preview(Invitation $invitation, InvitationPayload $payload): JsonResponse
    {
        Gate::authorize('view', $invitation);

        return $this->success($payload->build($invitation));
    }

    public function rsvps(Invitation $invitation): JsonResponse
    {
        Gate::authorize('view', $invitation);

        return $this->success($invitation->rsvps()->with('guest')->latest()->get()->map(fn (Rsvp $rsvp) => [
            'id' => $rsvp->id,
            'name' => $rsvp->guest?->name ?? $rsvp->name,
            'attendance' => $rsvp->attendance,
            'guest_count' => $rsvp->guest_count,
            'message' => $rsvp->message,
            'created_at' => $rsvp->created_at,
        ]));
    }

    private function loadContent(Invitation $invitation): Invitation
    {
        return $invitation->load([
            'template', 'couple.bridePhoto', 'couple.groomPhoto', 'events', 'story.items',
            'gallery.items.media', 'giftAccounts.qrisMedia', 'music.media',
        ]);
    }
}
