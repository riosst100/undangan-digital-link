<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class InvitationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'status' => $this->status,
            'template_id' => $this->template_id,
            'template_version_id' => $this->template_version_id,
            'theme_id' => $this->theme_id,
            'theme_version_id' => $this->theme_version_id,
            'share_template' => $this->share_template,
            'share_message' => $this->share_message,
            'couple' => $this->whenLoaded('couple', fn () => $this->couple ? [
                'bride_name' => $this->couple->bride_name,
                'bride_nickname' => $this->couple->bride_nickname,
                'groom_name' => $this->couple->groom_name,
                'groom_nickname' => $this->couple->groom_nickname,
            ] : null),
            'template' => $this->whenLoaded('template', fn () => $this->template ? [
                'name' => $this->template->name,
                'slug' => $this->template->slug,
            ] : null),
            'rsvps_count' => $this->whenCounted('rsvps'),
            'content' => $this->whenLoaded('giftAccounts', fn () => $this->content()),
            'published_at' => $this->published_at,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }

    /** Editor form data; same shape as UpdateInvitationContentRequest plus photo URLs. */
    private function content(): array
    {
        $time = fn (?string $value) => $value ? substr($value, 0, 5) : null;

        return [
            'couple' => $this->couple ? [
                ...$this->couple->only([
                    'bride_name', 'bride_nickname', 'bride_parents', 'bride_bio', 'bride_photo_media_id',
                    'groom_name', 'groom_nickname', 'groom_parents', 'groom_bio', 'groom_photo_media_id',
                ]),
                'bride_photo_url' => $this->couple->bridePhoto?->url(),
                'groom_photo_url' => $this->couple->groomPhoto?->url(),
            ] : null,
            'events' => $this->events->map(fn ($event) => [
                ...$event->only(['type', 'title', 'venue_name', 'address', 'maps_url', 'description']),
                'date' => $event->date?->toDateString(),
                'start_time' => $time($event->start_time),
                'end_time' => $time($event->end_time),
            ]),
            'story' => [
                'title' => $this->story?->title,
                'items' => $this->story?->items->map->only(['year', 'title', 'description']) ?? [],
            ],
            'gallery' => $this->gallery?->items->map(fn ($item) => [
                'media_id' => $item->media_id,
                'caption' => $item->caption,
                'url' => $item->media?->url(),
            ]) ?? [],
            'gifts' => $this->giftAccounts->map(fn ($gift) => [
                ...$gift->only(['bank_name', 'account_number', 'account_holder', 'qris_media_id']),
                'qris_url' => $gift->qrisMedia?->url(),
            ]),
            'music' => [
                'media_id' => $this->music?->media_id,
                'url' => $this->music?->media?->url(),
                'name' => $this->music?->title,
            ],
        ];
    }
}
