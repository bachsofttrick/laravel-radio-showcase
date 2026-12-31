<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ArchiveController extends Controller
{
    /**
     * Constant list of the real music files served from public/radio.
     *
     * @var array<int, array{title: string, file: string, duration: string}>
     */
    private const TRACKS = [
        ['title' => 'Season 1 - Episode 1', 'file' => 'radio/s1e1.mp3', 'duration' => '03:45'],
        ['title' => 'Season 1 - Episode 2', 'file' => 'radio/s1e2.mp3', 'duration' => '04:12'],
        ['title' => 'Season 1 - Episode 3', 'file' => 'radio/s1e3.mp3', 'duration' => '03:28'],
        ['title' => 'Season 1 - Episode 4', 'file' => 'radio/s1e4.mp3', 'duration' => '04:05'],
        ['title' => 'Season 1 - Episode 5', 'file' => 'radio/s1e5.mp3', 'duration' => '03:58'],
    ];

    public function index(Request $request): Response
    {
        $tracks = array_map(
            static fn (array $track): array => [
                'title' => $track['title'],
                'url' => asset($track['file']),
                'duration' => $track['duration'],
            ],
            self::TRACKS,
        );

        return Inertia::render('Archive', [
            'tracks' => $tracks,
            'dj' => [
                'name' => 'DJ Marcus Vance',
                'isOnAir' => true,
                'avatarUrl' => 'https://api.dicebear.com/9.x/avataaars/svg?seed=Marcus',
            ],
        ]);
    }
}
