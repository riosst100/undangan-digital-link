<?php

namespace App\Http\Requests\Customer;

use App\Models\Invitation;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreInvitationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'slug' => ['required', ...Invitation::slugRules()],
            // Either a template (its latest published design is used) or an explicit version pair.
            'template_slug' => ['nullable', 'string', Rule::exists('templates', 'slug')->where('is_active', true)->whereNull('deleted_at')],
            'groom_name' => ['nullable', 'required_with:bride_name', 'string', 'max:255'],
            'bride_name' => ['nullable', 'required_with:groom_name', 'string', 'max:255'],
            'template_version_id' => [
                'required_without:template_slug', 'nullable', 'uuid',
                Rule::exists('template_versions', 'id')->where('status', 'published'),
            ],
            'theme_version_id' => [
                'required_without:template_slug', 'nullable', 'uuid',
                Rule::exists('theme_versions', 'id')->where('status', 'published'),
            ],
        ];
    }
}
