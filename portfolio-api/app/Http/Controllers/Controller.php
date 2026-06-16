<?php

namespace App\Http\Controllers;

use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Bus\DispatchesJobs;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Routing\Controller as BaseController;

class Controller extends BaseController
{
    use AuthorizesRequests, DispatchesJobs, ValidatesRequests;

    // ─── Shared Config Helpers ────────────────────────────────────────────────

    protected function configPath(): string
    {
        return storage_path('app/siteConfig.json');
    }

    protected function readConfig(): array
    {
        $path = $this->configPath();

        if (! file_exists($path)) {
            // Seed with the default data from the portfolio JSON if available
            $seedPath = base_path('data/siteConfig.json');
            if (file_exists($seedPath)) {
                copy($seedPath, $path);
            } else {
                file_put_contents($path, json_encode([
                    'projects'    => [],
                    'experience'  => [],
                    'socialLinks' => [],
                    'resumePath'  => '/resume.pdf',
                    'footerText'  => '',
                    'about'       => '',
                    'name'        => '',
                    'title'       => '',
                    'tagline'     => '',
                ], JSON_PRETTY_PRINT));
            }
        }

        return json_decode(file_get_contents($path), true) ?? [];
    }

    protected function writeConfig(array $config): void
    {
        file_put_contents($this->configPath(), json_encode($config, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }
}
