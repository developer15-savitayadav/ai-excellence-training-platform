<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        @page { margin: 0; }

        html, body {
            margin: 0;
            padding: 0;
            width: 297mm;
            height: 210mm;
        }

        body {
            font-family: 'DejaVu Sans', sans-serif;
            color: #23231e;
            background: #f2efe8;
            page-break-after: avoid;
        }

        .page {
            position: relative;
            width: 297mm;
            height: 210mm;
            overflow: hidden;
            page-break-inside: avoid;
        }

        .sheet {
            position: absolute;
            left: 10mm;
            top: 10mm;
            width: 277mm;
            height: 190mm;
            background: #ffffff;
            border: 1px solid #ded7c8;
        }

        .rail {
            position: absolute;
            left: 10mm;
            top: 10mm;
            width: 10mm;
            height: 190mm;
            background: #982cdc;
        }

        .rail-gold {
            position: absolute;
            left: 20mm;
            top: 10mm;
            width: 1.4mm;
            height: 190mm;
            background: #eec369;
        }

        .corner-ring {
            position: absolute;
            right: -24mm;
            top: -26mm;
            width: 78mm;
            height: 78mm;
            border: 1px solid #f0e5cc;
            border-radius: 50%;
        }

        .corner-dot {
            position: absolute;
            right: 31mm;
            top: 31mm;
            width: 3.5mm;
            height: 3.5mm;
            background: #eec369;
            border-radius: 50%;
        }

        .logo {
            position: absolute;
            left: 32mm;
            top: 20mm;
            height: 12mm;
            max-width: 40mm;
        }

        .brand-block {
            position: absolute;
            left: 32mm;
            top: 35mm;
            width: 120mm;
        }

        .brand-name {
            font-size: 9pt;
            font-weight: bold;
            letter-spacing: 2pt;
            text-transform: uppercase;
            color: #982cdc;
        }

        .brand-line {
            margin-top: 2mm;
            font-size: 6.8pt;
            letter-spacing: 0.6pt;
            color: #77736a;
        }

        .doc-block {
            position: absolute;
            right: 32mm;
            top: 22mm;
            width: 100mm;
            text-align: right;
        }

        .doc-label {
            font-size: 7pt;
            letter-spacing: 2pt;
            text-transform: uppercase;
            color: #77736a;
        }

        .doc-code {
            margin-top: 1.8mm;
            font-size: 9.5pt;
            font-weight: bold;
            letter-spacing: 0.6pt;
            color: #23231e;
        }

        .status-badge {
            display: inline-block;
            margin-top: 2mm;
            padding: 1.2mm 2.4mm;
            font-size: 6.5pt;
            font-weight: bold;
            letter-spacing: 1.2pt;
            text-transform: uppercase;
            color: #b42318;
            background: #fef1ef;
            border: 1px solid #f3c7c1;
        }

        .header-rule {
            position: absolute;
            left: 32mm;
            top: 50mm;
            width: 233mm;
            height: 1.2mm;
            background: #eec369;
        }

        .cert-eyebrow {
            position: absolute;
            left: 40mm;
            top: 57mm;
            width: 217mm;
            text-align: center;
            font-size: 7.5pt;
            font-weight: bold;
            letter-spacing: 3.6pt;
            text-transform: uppercase;
            color: #982cdc;
        }

        .cert-title {
            position: absolute;
            left: 40mm;
            top: 61mm;
            width: 217mm;
            height: 12mm;
            text-align: center;
            font-family: 'DejaVu Serif', serif;
            font-size: 26pt;
            line-height: 1.08;
            color: #23231e;
        }

        .title-rule {
            position: absolute;
            left: 134.5mm;
            top: 74mm;
            width: 28mm;
            height: 1.2mm;
            background: #eec369;
        }

        .presented {
            position: absolute;
            left: 40mm;
            top: 78mm;
            width: 217mm;
            text-align: center;
            font-size: 8pt;
            letter-spacing: 1.4pt;
            text-transform: uppercase;
            color: #77736a;
        }

        .student {
            position: absolute;
            left: 40mm;
            top: 82mm;
            width: 217mm;
            height: 13mm;
            text-align: center;
            font-family: 'DejaVu Serif', serif;
            font-size: 22pt;
            line-height: 1.1;
            color: #982cdc;
            border-bottom: 1px solid #e9e1d2;
            overflow: hidden;
        }

        .completed {
            position: absolute;
            left: 40mm;
            top: 96mm;
            width: 217mm;
            text-align: center;
            font-size: 8.5pt;
            color: #5f5c55;
        }

        .course {
            position: absolute;
            left: 40mm;
            top: 100mm;
            width: 217mm;
            height: 16mm;
            text-align: center;
            font-family: 'DejaVu Serif', serif;
            font-size: 17pt;
            line-height: 1.15;
            color: #23231e;
            overflow: hidden;
        }

        .meta-table {
            position: absolute;
            left: 40mm;
            top: 120mm;
            width: 217mm;
            border-collapse: separate;
            border-spacing: 3mm 0;
            page-break-inside: avoid;
        }

        .meta-table td {
            min-width: 33mm;
            height: 13mm;
            padding: 2.4mm 4mm;
            text-align: center;
            vertical-align: middle;
            background: #f8f1e1;
            border-top: 1.2mm solid #eec369;
        }

        .meta-label {
            font-size: 6.4pt;
            font-weight: bold;
            letter-spacing: 1.1pt;
            text-transform: uppercase;
            color: #8a6a2a;
        }

        .meta-value {
            margin-top: 1.2mm;
            font-size: 8.5pt;
            font-weight: bold;
            color: #23231e;
        }

        .footer {
            position: absolute;
            left: 32mm;
            top: 148mm;
            width: 233mm;
            height: 42mm;
            border-top: 1px solid #eee7d8;
            padding-top: 5mm;
        }

        .footer-table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
            page-break-inside: avoid;
        }

        .footer-table td {
            vertical-align: top;
        }

        .sign-line {
            width: 48mm;
            height: 1px;
            background: #b9b3a6;
            margin-bottom: 2.2mm;
        }

        .sign-name {
            font-family: 'DejaVu Serif', serif;
            font-size: 10pt;
            font-weight: bold;
            color: #23231e;
        }

        .sign-role {
            margin-top: 1mm;
            font-size: 6.5pt;
            letter-spacing: 0.7pt;
            text-transform: uppercase;
            color: #77736a;
        }

        .seal {
            width: 21mm;
            height: 21mm;
            margin: 0 auto;
            text-align: center;
            border: 1.2mm solid #eec369;
            border-radius: 50%;
            background: #fbf7ed;
        }

        .seal-inner {
            width: 15mm;
            height: 15mm;
            margin: 1.5mm auto 0 auto;
            text-align: center;
            border: 0.5mm solid #982cdc;
            border-radius: 50%;
        }

        .seal-main {
            margin-top: 3mm;
            font-size: 5.6pt;
            font-weight: bold;
            letter-spacing: 0.7pt;
            color: #982cdc;
        }

        .seal-sub {
            margin-top: 0.8mm;
            font-size: 4.8pt;
            letter-spacing: 0.5pt;
            color: #77736a;
        }

        .qr-card {
            width: 52mm;
            margin-left: auto;
            padding: 2.4mm;
            text-align: center;
            border: 1px solid #e8e0cf;
            background: #ffffff;
        }

        .qr-card img {
            width: 20mm;
            height: 20mm;
        }

        .qr-caption {
            margin-top: 1.4mm;
            font-size: 6.2pt;
            font-weight: bold;
            letter-spacing: 0.8pt;
            text-transform: uppercase;
            color: #982cdc;
        }

        .code-line {
            margin-top: 1.2mm;
            font-size: 7pt;
            font-weight: bold;
            letter-spacing: 0.4pt;
            color: #23231e;
        }

        .verify-url {
            margin-top: 0.8mm;
            font-size: 5.5pt;
            color: #77736a;
            word-wrap: break-word;
        }
    </style>
</head>
<body>
<div class="page">
    <div class="sheet"></div>
    <div class="rail"></div>
    <div class="rail-gold"></div>
    <div class="corner-ring"></div>
    <div class="corner-dot"></div>

    @if($logo)
        <img class="logo" src="{{ $logo }}" alt="">
    @endif

    <div class="brand-block">
        <div class="brand-name">{{ $issuer }}</div>
        <div class="brand-line">Skill-forward learning · Verified achievement</div>
    </div>

    <div class="doc-block">
        <div class="doc-label">Certificate of Completion</div>
        <div class="doc-code">{{ $c->code }}</div>
        @if($c->isRevoked())
            <div class="status-badge">Revoked</div>
        @elseif($c->isExpired())
            <div class="status-badge">Expired</div>
        @endif
    </div>

    <div class="header-rule"></div>

    <div class="cert-eyebrow">Certificate of Completion</div>
    <div class="cert-title">This is to certify</div>
    <div class="title-rule"></div>

    <div class="presented">Proudly presented to</div>
    <div class="student">{{ $c->student_name }}</div>

    <div class="completed">for successfully completing the course</div>
    <div class="course">{{ $c->course_title }}</div>

    @php
        $meta = [
            ['label' => 'Issued', 'value' => $c->issued_at->format('d M Y')],
        ];
        if ($c->duration) {
            $meta[] = ['label' => 'Duration', 'value' => $c->duration];
        }
        if ($c->score !== null) {
            $meta[] = ['label' => 'Score', 'value' => $c->score.'%'];
        }
        if ($c->grade) {
            $meta[] = ['label' => 'Grade', 'value' => $c->grade];
        }
        if ($c->expires_at) {
            $meta[] = ['label' => 'Valid until', 'value' => $c->expires_at->format('d M Y')];
        }
    @endphp

    <table class="meta-table">
        <tr>
            @foreach($meta as $item)
                <td>
                    <div class="meta-label">{{ $item['label'] }}</div>
                    <div class="meta-value">{{ $item['value'] }}</div>
                </td>
            @endforeach
        </tr>
    </table>

    <div class="footer">
        <table class="footer-table">
            <tr>
                <td style="width: 38%;">
                    <div class="sign-line"></div>
                    <div class="sign-name">{{ $c->instructor_name ?: $issuer }}</div>
                    <div class="sign-role">Instructor / authorised signatory</div>
                </td>
                <td style="width: 24%; text-align: center;">
                    <div class="seal">
                        <div class="seal-inner">
                            <div class="seal-main">VERIFIED</div>
                            <div class="seal-sub">ACADEMY</div>
                        </div>
                    </div>
                </td>
                <td style="width: 38%;">
                    <div class="qr-card">
                        <img src="{{ $qr }}" alt="Verification QR code">
                        <div class="qr-caption">Scan to verify</div>
                        <div class="code-line">{{ $c->code }}</div>
                        <div class="verify-url">{{ $verify_host }}</div>
                    </div>
                </td>
            </tr>
        </table>
    </div>
</div>
</body>
</html>
