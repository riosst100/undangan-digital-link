<?php

namespace App\Http\Requests\Customer;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateInvitationContentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $text = fn (int $max = 255) => ['nullable', 'string', "max:{$max}"];
        // Only the user's own uploads may be attached.
        $media = [
            'bail', 'uuid',
            Rule::exists('media', 'id')->where('owner_id', $this->user()->id)->whereNull('deleted_at'),
        ];

        return [
            'couple' => ['required', 'array'],
            'couple.groom_name' => ['required', 'string', 'max:255'],
            'couple.groom_nickname' => $text(),
            'couple.groom_parents' => $text(),
            'couple.groom_bio' => $text(1000),
            'couple.groom_photo_media_id' => ['nullable', ...$media],
            'couple.bride_name' => ['required', 'string', 'max:255'],
            'couple.bride_nickname' => $text(),
            'couple.bride_parents' => $text(),
            'couple.bride_bio' => $text(1000),
            'couple.bride_photo_media_id' => ['nullable', ...$media],

            'events' => ['present', 'array', 'max:10'],
            'events.*.type' => ['required', Rule::in(['akad', 'resepsi', 'engagement', 'other'])],
            'events.*.title' => ['required', 'string', 'max:255'],
            'events.*.date' => ['required', 'date_format:Y-m-d'],
            'events.*.start_time' => ['nullable', 'date_format:H:i'],
            'events.*.end_time' => ['nullable', 'date_format:H:i'],
            'events.*.venue_name' => $text(),
            'events.*.address' => $text(1000),
            'events.*.maps_url' => ['nullable', 'url:http,https', 'max:2000'],
            'events.*.description' => $text(1000),

            'story' => ['required', 'array'],
            'story.title' => $text(),
            'story.items' => ['present', 'array', 'max:30'],
            'story.items.*.year' => $text(20),
            'story.items.*.title' => ['required', 'string', 'max:255'],
            'story.items.*.description' => $text(1000),

            'gallery' => ['present', 'array', 'max:30'],
            'gallery.*.media_id' => ['required', ...$media],
            'gallery.*.caption' => $text(),

            'gifts' => ['present', 'array', 'max:10'],
            'gifts.*.bank_name' => ['required', 'string', 'max:255'],
            'gifts.*.account_number' => ['required', 'string', 'max:50'],
            'gifts.*.account_holder' => ['required', 'string', 'max:255'],
            'gifts.*.qris_media_id' => ['nullable', ...$media],

            // Optional so older editors that don't send it keep the current song.
            'music_media_id' => [
                'sometimes', 'nullable', 'bail', 'uuid',
                Rule::exists('media', 'id')->where('owner_id', $this->user()->id)->whereNull('deleted_at')
                    ->where(fn ($query) => $query->where('mime_type', 'like', 'audio/%')->orWhere('mime_type', 'video/mp4')),
            ],
        ];
    }
}
