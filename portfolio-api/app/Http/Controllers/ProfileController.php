<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show()
    {
        $config = $this->readConfig();

        return response()->json([
            'name'    => $config['name']    ?? '',
            'title'   => $config['title']   ?? '',
            'tagline' => $config['tagline'] ?? '',
        ]);
    }

    public function update(Request $request)
    {
        $request->validate([
            'name'    => 'required|string|max:255',
            'title'   => 'required|string|max:255',
            'tagline' => 'required|string|max:500',
        ]);

        $config            = $this->readConfig();
        $config['name']    = $request->name;
        $config['title']   = $request->title;
        $config['tagline'] = $request->tagline;
        $this->writeConfig($config);

        return response()->json([
            'name'    => $config['name'],
            'title'   => $config['title'],
            'tagline' => $config['tagline'],
        ]);
    }
}
