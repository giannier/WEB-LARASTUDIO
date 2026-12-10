<?php
/**
 * Contact form endpoint (stub) — POST /api/contact.php
 *
 * Request: application/x-www-form-urlencoded, multipart/form-data or application/json with
 *   name, email, message (required), company, project_type, budget, timeline (optional),
 *   website (honeypot: must be empty).
 * Response: JSON { ok: bool, error?: string, fields?: {field: message} }
 *
 * Configuration lives OUTSIDE the web root: on cPanel this file is deployed to
 * ~/public_html/api/contact.php, so the config is read from ~/contact-config.php.
 * Copy contact-config.example.php from the repo to that location and fill it in.
 * Never hardcode credentials in this file.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const MAX_REQUESTS_PER_WINDOW = 5;
const RATE_LIMIT_WINDOW_SECONDS = 600;

/** @param array<string, mixed> $payload */
function respond(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/** Strips control characters (including CR/LF, preventing header injection) and trims. */
function clean_line(mixed $value, int $maxLength): string
{
    $value = is_string($value) ? $value : '';
    $value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    return mb_substr(trim($value), 0, $maxLength);
}

/** Like clean_line but keeps line breaks for the message body. */
function clean_text(mixed $value, int $maxLength): string
{
    $value = is_string($value) ? $value : '';
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    $value = preg_replace('/[\x00-\x09\x0B-\x1F\x7F]+/u', ' ', $value) ?? '';
    return mb_substr(trim($value), 0, $maxLength);
}

/** Simple fixed-window rate limit per IP, stored in the system temp dir. */
function rate_limited(string $ip): bool
{
    $file = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR
        . 'lara_contact_' . hash('sha256', $ip) . '.json';
    $now = time();
    $hits = [];

    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        return false; // Fail open: never block real users because temp storage is unavailable.
    }

    try {
        flock($handle, LOCK_EX);
        $raw = stream_get_contents($handle);
        $decoded = $raw ? json_decode($raw, true) : [];
        if (is_array($decoded)) {
            $hits = array_values(array_filter(
                $decoded,
                static fn ($t): bool => is_int($t) && $t > $now - RATE_LIMIT_WINDOW_SECONDS
            ));
        }

        if (count($hits) >= MAX_REQUESTS_PER_WINDOW) {
            return true;
        }

        $hits[] = $now;
        ftruncate($handle, 0);
        rewind($handle);
        fwrite($handle, json_encode($hits));
        return false;
    } finally {
        flock($handle, LOCK_UN);
        fclose($handle);
    }
}

// ---------------------------------------------------------------------------

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Método no permitido.']);
}

$configPath = __DIR__ . '/../../contact-config.php';
if (!is_file($configPath)) {
    error_log('[contact] Missing config file outside web root: ' . $configPath);
    respond(500, ['ok' => false, 'error' => 'El formulario no está disponible en este momento.']);
}
/** @var array{to: string, from: string, subject_prefix?: string, allowed_origins?: list<string>, smtp?: array<string, mixed>} $config */
$config = require $configPath;

// Optional same-origin check (browsers send Origin on cross-site POSTs).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = $config['allowed_origins'] ?? [];
if ($origin !== '' && $allowedOrigins !== [] && !in_array($origin, $allowedOrigins, true)) {
    respond(403, ['ok' => false, 'error' => 'Origen no permitido.']);
}

// Accept JSON or form-encoded bodies.
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (str_starts_with($contentType, 'application/json')) {
    $body = json_decode((string) file_get_contents('php://input', false, null, 0, 65536), true);
    $input = is_array($body) ? $body : [];
} else {
    $input = $_POST;
}

// Honeypot: bots fill every field. Pretend success so they do not retry.
if (clean_line($input['website'] ?? '', 200) !== '') {
    respond(200, ['ok' => true]);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
if (rate_limited($ip)) {
    header('Retry-After: ' . RATE_LIMIT_WINDOW_SECONDS);
    respond(429, ['ok' => false, 'error' => 'Demasiados envíos. Inténtalo de nuevo en unos minutos.']);
}

$data = [
    'name' => clean_line($input['name'] ?? '', 120),
    'email' => clean_line($input['email'] ?? '', 254),
    'company' => clean_line($input['company'] ?? '', 160),
    'project_type' => clean_line($input['project_type'] ?? '', 120),
    'budget' => clean_line($input['budget'] ?? '', 120),
    'timeline' => clean_line($input['timeline'] ?? '', 120),
    'message' => clean_text($input['message'] ?? '', 5000),
];

$errors = [];
if (mb_strlen($data['name']) < 2) {
    $errors['name'] = 'Indica tu nombre.';
}
if (filter_var($data['email'], FILTER_VALIDATE_EMAIL) === false) {
    $errors['email'] = 'Indica un correo electrónico válido.';
}
if (mb_strlen($data['message']) < 10) {
    $errors['message'] = 'Cuéntanos un poco más sobre el proyecto.';
}
if ($errors !== []) {
    respond(422, ['ok' => false, 'error' => 'Revisa los campos marcados.', 'fields' => $errors]);
}

$subject = ($config['subject_prefix'] ?? '[Web]') . ' Nuevo contacto: ' . $data['name'];
$lines = [
    'Nombre: ' . $data['name'],
    'Email: ' . $data['email'],
    'Empresa: ' . ($data['company'] ?: '-'),
    'Tipo de proyecto: ' . ($data['project_type'] ?: '-'),
    'Presupuesto: ' . ($data['budget'] ?: '-'),
    'Plazo: ' . ($data['timeline'] ?: '-'),
    '',
    $data['message'],
];
$body = implode("\n", $lines);

// TODO: switch to SMTP with PHPMailer using $config['smtp'] (host, port, user, pass, secure).
// mail() is a temporary transport: deliverability on shared hosting is poor (SPF/DKIM).
$headers = [
    'From' => $config['from'],
    'Reply-To' => $data['email'],
    'Content-Type' => 'text/plain; charset=UTF-8',
    'X-Mailer' => 'LARA-Web',
];
$sent = mail(
    $config['to'],
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    $body,
    $headers
);

if (!$sent) {
    error_log('[contact] mail() failed');
    respond(502, ['ok' => false, 'error' => 'No se pudo enviar el mensaje. Escríbenos directamente por correo.']);
}

respond(200, ['ok' => true]);
