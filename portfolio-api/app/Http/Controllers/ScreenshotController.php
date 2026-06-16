<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScreenshotController extends Controller
{
    public function capture(Request $request)
    {
        $request->validate(['url' => 'required|url']);

        $url     = $request->url;
        $thumUrl = "https://image.thum.io/get/width/1200/crop/800/noanimate/{$url}";

        // Fetch screenshot from thum.io
        $response = @file_get_contents($thumUrl, false, stream_context_create([
            'http' => ['timeout' => 30],
            'ssl'  => ['verify_peer' => false],
        ]));

        if ($response === false) {
            return response()->json(['error' => 'Could not fetch screenshot from Thum.io'], 502);
        }

        // Derive a safe filename from the URL domain
        try {
            $parsed = parse_url($url);
            $domain = preg_replace('/[^a-z0-9]/i', '_', strtolower($parsed['host'] ?? 'project'));
        } catch (\Throwable $e) {
            $domain = 'project';
        }

        $filename    = $domain . '_' . time() . '.png';
        $projectsDir = public_path('projects');

        // Create the directory if it does not exist
        if (! is_dir($projectsDir)) {
            mkdir($projectsDir, 0755, true);
        }

        file_put_contents("{$projectsDir}/{$filename}", $response);

        $publicPath = "/projects/{$filename}";

        return response()->json(['screenshotUrl' => $publicPath]);
    }
}
