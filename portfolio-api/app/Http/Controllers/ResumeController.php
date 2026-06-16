<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeController extends Controller
{
    public function upload(Request $request)
    {
        $request->validate([
            'resume' => 'required|file|mimes:pdf|max:10240', // 10 MB max
        ]);

        $file = $request->file('resume');

        // Save to public/resume.pdf (accessible from the web root)
        $file->move(public_path(), 'resume.pdf');

        // Update config
        $config               = $this->readConfig();
        $config['resumePath'] = '/resume.pdf';
        $this->writeConfig($config);

        return response()->json(['success' => true, 'path' => '/resume.pdf']);
    }
}
