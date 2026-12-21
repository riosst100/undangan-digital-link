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
        $request->validate(['image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120']]);

        if (Media::where('owner_id', $request->user()->id)->count() >= self::MAX_PER_USER) {
            return $this->fail('Batas jumlah foto untuk akun Anda sudah tercapai.', 422);
        }

        $file = $request->file('image');
        [$width, $height] = getimagesize($file->getRealPath()) ?: [null, null];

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
