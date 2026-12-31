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
     * The `isCurrent` flag marks the track that should play first. The
     * frontend reads this flag, so the default track is decided here.
     *
     * @var array<int, array{title: string, file: string, date: string, station: string, isCurrent: bool}>
     */
    private const TRACKS = [
        ['title' => 'Season 1 - Episode 1', 'file' => 'https://radio-src.lesteuai.com/s1e1.mp3', 'date' => 'Nov 1, 2024', 'station' => 'Orange Media Network, KBVR', 'isCurrent' => true],
        ['title' => 'Season 1 - Episode 2', 'file' => 'https://radio-src.lesteuai.com/s1e2.mp3', 'date' => 'Nov 8, 2024', 'station' => 'Orange Media Network, KBVR', 'isCurrent' => false],
        ['title' => 'Season 1 - Episode 3', 'file' => 'https://radio-src.lesteuai.com/s1e3.mp3', 'date' => 'Nov 15, 2024', 'station' => 'Orange Media Network, KBVR', 'isCurrent' => false],
        ['title' => 'Season 1 - Episode 4', 'file' => 'https://radio-src.lesteuai.com/s1e4.mp3', 'date' => 'Nov 22, 2024', 'station' => 'Orange Media Network, KBVR', 'isCurrent' => false],
        ['title' => 'Season 1 - Episode 5', 'file' => 'https://radio-src.lesteuai.com/s1e5.mp3', 'date' => 'Nov 29, 2024', 'station' => 'Orange Media Network, KBVR', 'isCurrent' => false],
    ];

    public function index(Request $request): Response
    {
        $tracks = array_map(
            static fn (array $track): array => [
                'title' => $track['title'],
                'url' => $track['file'],
                'date' => $track['date'],
                'station' => $track['station'],
                'isCurrent' => $track['isCurrent'] ?? false,
            ],
            self::TRACKS,
        );

        $defaultTrackIndex = 0;
        foreach (self::TRACKS as $index => $track) {
            if ($track['isCurrent'] ?? false) {
                $defaultTrackIndex = $index;
                break;
            }
        }

        return Inertia::render('Archive', [
            'tracks' => $tracks,
            'defaultTrackIndex' => $defaultTrackIndex,
            'currentTrackIndex' => $defaultTrackIndex,
            'activeTrackIndex' => $defaultTrackIndex,
            'dj' => [
                'name' => 'DJ BPX',
                'isOnAir' => true,
                'avatarUrl' => '/portrait.svg',
            ],
        ]);
    }
}
