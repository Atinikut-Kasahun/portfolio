<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProjectController extends Controller
{
    public function index()
    {
        $config = $this->readConfig();
        return response()->json($config['projects'] ?? []);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'year'        => 'nullable|string|max:10',
            'link'        => 'nullable|string|max:500',
            'tech'        => 'nullable|array',
            'image'       => 'nullable|string',
        ]);

        $config = $this->readConfig();

        $newProject = [
            'id'          => (string) Str::uuid(),
            'year'        => $request->input('year', (string) now()->year),
            'title'       => $request->title,
            'link'        => $request->input('link', '#'),
            'description' => $request->description,
            'tech'        => $request->input('tech', []),
            'image'       => $request->input('image', ''),
        ];

        $config['projects'][] = $newProject;
        $this->writeConfig($config);

        return response()->json($newProject, 201);
    }

    public function update(Request $request, string $id)
    {
        $request->validate([
            'title'       => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'year'        => 'nullable|string|max:10',
            'link'        => 'nullable|string|max:500',
            'tech'        => 'nullable|array',
            'image'       => 'nullable|string',
        ]);

        $config   = $this->readConfig();
        $projects = $config['projects'] ?? [];
        $index    = null;

        foreach ($projects as $i => $p) {
            if ($p['id'] === $id) { $index = $i; break; }
        }

        if ($index === null) {
            return response()->json(['error' => 'Project not found'], 404);
        }

        $projects[$index] = array_merge($projects[$index], array_filter($request->only([
            'year', 'title', 'link', 'description', 'tech', 'image',
        ]), fn($v) => $v !== null));

        $config['projects'] = $projects;
        $this->writeConfig($config);

        return response()->json($projects[$index]);
    }

    public function destroy(string $id)
    {
        $config   = $this->readConfig();
        $projects = $config['projects'] ?? [];
        $filtered = array_values(array_filter($projects, fn($p) => $p['id'] !== $id));

        if (count($filtered) === count($projects)) {
            return response()->json(['error' => 'Project not found'], 404);
        }

        $config['projects'] = $filtered;
        $this->writeConfig($config);

        return response()->json(['success' => true]);
    }
}
