<?php

namespace App\Http\Controllers;

use App\Models\NewsletterSubscription;
use Illuminate\Http\Request;

class NewsletterController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'email' => ['required', 'string', 'email', 'max:255'],
        ]);

        $subscription = NewsletterSubscription::query()->firstWhere('email', $validated['email']);

        if (! $subscription) {
            NewsletterSubscription::create([
                'email' => $validated['email'],
                'subscribed_at' => now(),
            ]);
        }

        return back()->with('success', 'Thanks for subscribing! You\'ll receive our updates soon.');
    }
}
