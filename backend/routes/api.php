<?php

use App\Http\Controllers\Admin\PricingController as AdminPricingController;
use App\Http\Controllers\Admin\CustomerController as AdminCustomerController;
use App\Http\Controllers\Admin\InvitationController as AdminInvitationController;
use App\Http\Controllers\Admin\TemplateController as AdminTemplateController;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Customer\GuestController as CustomerGuestController;
use App\Http\Controllers\Customer\InvitationController as CustomerInvitationController;
use App\Http\Controllers\Customer\MediaController as CustomerMediaController;
use App\Http\Controllers\Public\InvitationController as PublicInvitationController;
use App\Http\Controllers\Public\TemplateCatalogController;
use App\Http\Controllers\Public\TemplatePreviewController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    Route::prefix('customer')->group(function () {
        Route::get('invitations', [CustomerInvitationController::class, 'index']);
        Route::post('invitations', [CustomerInvitationController::class, 'store']);
        Route::get('invitations/{invitation}', [CustomerInvitationController::class, 'show']);
        Route::patch('invitations/{invitation}', [CustomerInvitationController::class, 'update']);
        Route::delete('invitations/{invitation}', [CustomerInvitationController::class, 'destroy']);
        Route::post('invitations/{invitation}/publish', [CustomerInvitationController::class, 'publish']);
        Route::post('invitations/{invitation}/unpublish', [CustomerInvitationController::class, 'unpublish']);

        Route::put('invitations/{invitation}/content', [CustomerInvitationController::class, 'updateContent']);
        Route::get('invitations/{invitation}/preview', [CustomerInvitationController::class, 'preview']);
        Route::get('invitations/{invitation}/rsvps', [CustomerInvitationController::class, 'rsvps']);

        Route::post('media', [CustomerMediaController::class, 'store'])->middleware('throttle:60,1');

        Route::scopeBindings()->group(function () {
            Route::get('invitations/{invitation}/guests', [CustomerGuestController::class, 'index']);
            Route::post('invitations/{invitation}/guests', [CustomerGuestController::class, 'store']);
            Route::patch('invitations/{invitation}/guests/{guest}', [CustomerGuestController::class, 'update']);
            Route::delete('invitations/{invitation}/guests/{guest}', [CustomerGuestController::class, 'destroy']);
        });

        // Music is not implemented yet.
    });

    Route::middleware('can:admin')->prefix('admin')->group(function () {
        Route::get('templates', [AdminTemplateController::class, 'index']);
        Route::post('templates', [AdminTemplateController::class, 'store']);
        Route::get('templates/{template}', [AdminTemplateController::class, 'show']);
        Route::patch('templates/{template}', [AdminTemplateController::class, 'update']);
        Route::put('templates/{template}/design', [AdminTemplateController::class, 'saveDesign']);
        Route::post('templates/{template}/images', [AdminTemplateController::class, 'addImages']);
        Route::post('templates/{template}/assets', [AdminTemplateController::class, 'uploadAsset'])->middleware('throttle:60,1');
        Route::post('templates/{template}/duplicate', [AdminTemplateController::class, 'duplicate']);
        Route::delete('templates/{template}/images', [AdminTemplateController::class, 'removeImage']);
        Route::delete('templates/{template}', [AdminTemplateController::class, 'destroy']);

        Route::get('invitations', [AdminInvitationController::class, 'index']);
        Route::get('customers', [AdminCustomerController::class, 'index']);
        Route::get('pricing', [AdminPricingController::class, 'show']);
        Route::put('pricing', [AdminPricingController::class, 'update']);

        // Theme management. See docs/api.md — implemented incrementally in Phase 6.
    });
});

Route::prefix('public')->group(function () {
    Route::get('templates/catalog', [TemplateCatalogController::class, 'index']);
    Route::get('templates/{slug}', [TemplatePreviewController::class, 'show']);
    Route::get('invitations/{slug}', [PublicInvitationController::class, 'show']);
    Route::post('invitations/{slug}/rsvp', [PublicInvitationController::class, 'rsvp']);
    Route::post('invitations/{slug}/track-view', [PublicInvitationController::class, 'trackView']);
});
