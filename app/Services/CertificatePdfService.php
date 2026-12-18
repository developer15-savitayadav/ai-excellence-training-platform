<?php

namespace App\Services;

use App\Models\Certificate;
use Barryvdh\DomPDF\Facade\Pdf;
use Endroid\QrCode\Builder\Builder;
use Endroid\QrCode\Writer\PngWriter;
use Symfony\Component\HttpFoundation\Response;

class CertificatePdfService
{
    public function download(Certificate $certificate): Response
    {
        $url = route('certificate.verify', ['code' => $certificate->code]);

        $qr = (new Builder(
            writer: new PngWriter(),
            data: $url,
            size: 240,
            margin: 0,
        ))->build()->getDataUri();

        $logoPath = public_path('assets/images/logoExtra1.png');
        $logo = is_file($logoPath)
            ? 'data:image/png;base64,'.base64_encode((string) file_get_contents($logoPath))
            : null;

        return Pdf::loadView('certificates.pdf', [
            'c' => $certificate,
            'qr' => $qr,
            'url' => $url,
            'verify_host' => parse_url($url, PHP_URL_HOST) ?: $url,
            'issuer' => config('certificates.issuer_name'),
            'logo' => $logo,
        ])->setPaper('a4', 'landscape')
          ->download("certificate-{$certificate->code}.pdf");
    }
}
