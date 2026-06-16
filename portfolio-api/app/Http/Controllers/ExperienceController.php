<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ExperienceController extends Controller
{
    public function index()
    {
        $config = $this->readConfig();
        return response()->json($config['experience'] ?? []);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title'       => 'required|string|max:255',
            'company'     => 'required|string|max:255',
            'date'        => 'required|string|max:50',
            'description' => 'required|string',
            'tech'        => 'nullable|array',
            'link'        => 'nullable|string|max:500',
        ]);

        $config = $this->readConfig();

        $newExp = [
            'id'          => (string) Str::uuid(),
            'date'        => $request->date,
            'title'       => $request->title,
            'company'     => $request->company,
            'description' => $request->description,
            'tech'        => $request->input('tech', []),
            'link'        => $request->input('link'),
        ];

        $config['experience'][] = $newExp;
        $this->writeConfig($config);

        return response()->json($newExp, 201);
    }

    public function update(Request $request, string $id)
    {
        $request->validate([
            'title'       => 'nullable|string|max:255',
            'company'     => 'nullable|string|max:255',
            'date'        => 'nullable|string|max:50',
            'description' => 'nullable|string',
            'tech'        => 'nullable|array',
            'link'        => 'nullable|string|max:500',
        ]);

        $config     = $this->readConfig();
        $experience = $config['experience'] ?? [];
        $index      = null;

        foreach ($experience as $i => $e) {
            if ($e['id'] === $id) { $index = $i; break; }
        }

        if ($index === null) {
            return response()->json(['error' => 'Experience not found'], 404);
        }

        $experience[$index] = array_merge($experience[$index], array_filter($request->only([
            'date', 'title', 'company', 'description', 'tech', 'link',
        ]), fn($v) => $v !== null));

        $config['experience'] = $experience;
        $this->writeConfig($config);

        return response()->json($experience[$index]);
    }

    public function destroy(string $id)
    {
        $config     = $this->readConfig();
        $experience = $config['experience'] ?? [];
        $filtered   = array_values(array_filter($experience, fn($e) => $e['id'] !== $id));

        if (count($filtered) === count($experience)) {
            return response()->json(['error' => 'Experience not found'], 404);
        }

        $config['experience'] = $filtered;
        $this->writeConfig($config);

        return response()->json(['success' => true]);
    }
}
