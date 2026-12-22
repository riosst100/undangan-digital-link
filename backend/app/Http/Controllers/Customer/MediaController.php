<?php

namespace App\Http\Controllers\Customer;

use App\Http\Concerns\ApiResponses;
use App\Http\Controllers\Controller;
use App\Models\Media;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MediaController extends Controller
{
    use ApiResponses;

    private const MAX_PER_USER = 300;

    public function store(Request $request): JsonResponse
    {
        // A photo (`image`) or a background song (`audio`).
        $request->validate([
            'image' => ['required_without:audio', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'audio' => ['required_without:image', 'file', 'mimes:mp3,mpga,m4a,mp4,aac,ogg,oga', 'max:10240'],
        ], [
            'audio.mimes' => 'Format lagu harus MP3, M4A, AAC, atau OGG.',
            'audio.max' => 'Ukuran lagu maksimal 10 MB.',
        ]);

        if (Media::where('owner_id', $request->user()->id)->count() >= self::MAX_PER_USER) {
            return $this->fail('Batas jumlah file untuk akun Anda sudah tercapai.', 422);
        }

        $file = $request->file('image') ?? $request->file('audio');
        [$width, $height] = $request->hasFile('image') ? (getimagesize($file->getRealPath()) ?: [null, null]) : [null, null];

        $media = Media::create([
            'owner_id' => $request->user()->id,
            'disk' => 'public',
            'path' => $file->store("media/{$request->user()->id}", 'public'),
            'original_filename' => mb_substr($file->getClientOriginalName(), 0, 255),
            'mime_type' => $file->getMimeType(),
            'size_bytes' => $file->getSize(),
            'width' => $width,
            'height' => $height,
        ]);

        return $this->success(['id' => $media->id, 'url' => $media->url()], 201);
    }
}
