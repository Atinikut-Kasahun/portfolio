<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FooterController extends Controller
{
    public function show()
    {
        $config = $this->readConfig();
        return response()->json([
            'socialLinks' => $config['socialLinks'] ?? [],
            'footerText'  => $config['footerText']  ?? '',
        ]);
    }

    public function update(Request $request)
    {
        $request->validate([
            'socialLinks'           => 'nullable|array',
            'socialLinks.*.name'    => 'required_with:socialLinks|string',
            'socialLinks.*.href'    => 'required_with:socialLinks|string',
            'socialLinks.*.icon'    => 'required_with:socialLinks|string',
            'footerText'            => 'nullable|string|max:500',
        ]);

        $config = $this->readConfig();

        if ($request->has('socialLinks')) {
            $config['socialLinks'] = $request->socialLinks;
        }
        if ($request->has('footerText')) {
            $config['footerText'] = $request->footerText;
        }

        $this->writeConfig($config);

        return response()->json(['success' => true]);
    }
}
