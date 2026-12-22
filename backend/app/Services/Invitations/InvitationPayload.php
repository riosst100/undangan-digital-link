<?php

namespace App\Services\Invitations;

use App\Models\Guest;
use App\Models\Invitation;

/** Everything the frontend needs to render an invitation: public page and owner preview. */
class InvitationPayload
{
    public function build(Invitation $invitation, ?Guest $guest = null): array
    {
        $invitation->loadMissing([
            'couple.bridePhoto', 'couple.groomPhoto', 'events', 'story.items', 'gallery.items.media',
            'giftAccounts.qrisMedia', 'templateVersion', 'themeVersion', 'music.media',
        ]);

        $couple = $invitation->couple;
        $firstEvent = $invitation->events->first();
        $sections = $invitation->templateVersion->schema['sections'] ?? [];
        $quoteSection = collect($sections)->firstWhere('type', 'quote');
        // The first gallery photo doubles as the cover and link-preview image.
        $coverPhotoUrl = $invitation->gallery?->items->first()?->media?->url();
        $names = collect([
            $couple?->groom_nickname ?: $couple?->groom_name,
            $couple?->bride_nickname ?: $couple?->bride_name,
        ])->filter()->implode(' & ');

        return [
            'slug' => $invitation->slug,
            'status' => $invitation->status,
            'sections' => $sections,
            'theme' => $invitation->themeVersion->tokens,
            'content' => [
                'cover' => [
                    'brideNickname' => $couple?->bride_nickname ?? $couple?->bride_name ?? '',
                    'groomNickname' => $couple?->groom_nickname ?? $couple?->groom_name ?? '',
                    'eventDate' => $firstEvent?->date?->toDateString() ?? '',
                    'guestName' => $guest?->name,
                    'coverPhotoUrl' => $coverPhotoUrl,
                ],
                'couple' => [
                    'bride' => [
                        'name' => $couple?->bride_name ?? '',
                        'nickname' => $couple?->bride_nickname,
                        'parents' => $couple?->bride_parents,
                        'bio' => $couple?->bride_bio,
                        'photoUrl' => $couple?->bridePhoto?->url(),
                    ],
                    'groom' => [
                        'name' => $couple?->groom_name ?? '',
                        'nickname' => $couple?->groom_nickname,
                        'parents' => $couple?->groom_parents,
                        'bio' => $couple?->groom_bio,
                        'photoUrl' => $couple?->groomPhoto?->url(),
                    ],
                ],
                'event' => [
                    'events' => $invitation->events->map(fn ($event) => [
                        'type' => $event->type,
                        'title' => $event->title,
                        'date' => $event->date?->toDateString(),
                        'startTime' => $event->start_time ? substr($event->start_time, 0, 5) : null,
                        'endTime' => $event->end_time ? substr($event->end_time, 0, 5) : null,
                        'venueName' => $event->venue_name,
                        'address' => $event->address,
                        'mapsUrl' => $event->maps_url,
                        'description' => $event->description,
                    ])->values(),
                ],
                'story' => [
                    'title' => $invitation->story?->title,
                    'items' => $invitation->story?->items->map(fn ($item) => [
                        'year' => $item->year,
                        'title' => $item->title,
                        'description' => $item->description,
                    ])->values() ?? [],
                ],
                'gallery' => [
                    'items' => $invitation->gallery?->items->map(fn ($item) => [
                        'url' => $item->media?->url(),
                        'caption' => $item->caption,
                    ])->values() ?? [],
                ],
                'rsvp' => [
                    'invitationSlug' => $invitation->slug,
                    'guestToken' => $guest?->token,
                ],
                'gift' => [
                    'accounts' => $invitation->giftAccounts->map(fn ($account) => [
                        'bankName' => $account->bank_name,
                        'accountNumber' => $account->account_number,
                        'accountHolder' => $account->account_holder,
                        'qrisUrl' => $account->qrisMedia?->url(),
                    ])->values(),
                ],
                'quote' => [
                    'text' => $quoteSection['settings']['text'] ?? null,
                ],
                'guest_greeting' => [
                    'guestName' => $guest?->name,
                ],
                'closing' => [
                    'brideNickname' => $couple?->bride_nickname ?? $couple?->bride_name ?? '',
                    'groomNickname' => $couple?->groom_nickname ?? $couple?->groom_name ?? '',
                    'photoUrl' => $coverPhotoUrl,
                ],
            ],
            'music' => $invitation->music?->media ? ['url' => $invitation->music->media->url()] : null,
            'seo' => [
                'title' => $names ? "Undangan Pernikahan {$names}" : 'Undangan Pernikahan',
                'description' => $names ? "Kami mengundang Anda ke pernikahan {$names}." : 'Undangan pernikahan digital',
                'ogImageUrl' => $coverPhotoUrl,
            ],
        ];
    }
}
