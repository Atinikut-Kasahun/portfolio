<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AboutController extends Controller
{
    public function show()
    {
        $config = $this->readConfig();
        return response()->json(['about' => $config['about'] ?? '']);
    }

    public function update(Request $request)
    {
        $request->validate(['about' => 'required|string']);

        $config          = $this->readConfig();
        $config['about'] = $request->about;
        $this->writeConfig($config);

        return response()->json(['about' => $config['about']]);
    }
}
