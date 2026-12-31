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
     * Duration is read from each file by the browser, so it is not stored here.
     *
     * @var array<int, array{title: string, file: string, date: string, station: string}>
     */
    private const TRACKS = [
        ['title' => 'Season 1 - Episode 1', 'file' => 'radio/s1e1.mp3', 'date' => 'Nov 1, 2024', 'station' => 'Orange Media Network, KBVR'],
        ['title' => 'Season 1 - Episode 2', 'file' => 'radio/s1e2.mp3', 'date' => 'Nov 8, 2024', 'station' => 'Orange Media Network, KBVR'],
        ['title' => 'Season 1 - Episode 3', 'file' => 'radio/s1e3.mp3', 'date' => 'Nov 15, 2024', 'station' => 'Orange Media Network, KBVR'],
        ['title' => 'Season 1 - Episode 4', 'file' => 'radio/s1e4.mp3', 'date' => 'Nov 22, 2024', 'station' => 'Orange Media Network, KBVR'],
        ['title' => 'Season 1 - Episode 5', 'file' => 'radio/s1e5.mp3', 'date' => 'Nov 29, 2024', 'station' => 'Orange Media Network, KBVR'],
    ];

    public function index(Request $request): Response
    {
        $tracks = array_map(
            static fn (array $track): array => [
                'title' => $track['title'],
                'url' => route('radio.file', ['file' => basename($track['file'])]),
                'date' => $track['date'],
                'station' => $track['station'],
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
