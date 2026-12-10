<?php
/**
 * Contact endpoint configuration — EXAMPLE.
 *
 * Copy this file to the cPanel home directory, OUTSIDE public_html:
 *   /home/CPANEL_USER/contact-config.php
 * public/api/contact.php reads it from __DIR__ . '/../../contact-config.php'.
 * Never commit the real file (it is gitignored).
 */

return [
    // Recipient of contact form submissions.
    'to' => 'hola@example.com',
    // Must be an address on the hosting domain, otherwise mail() is likely rejected as spoofing.
    'from' => 'LARA Studio Web <web@example.com>',
    'subject_prefix' => '[LARA Web]',
    // Leave empty to skip the Origin check.
    'allowed_origins' => ['https://larastudio.com', 'https://www.larastudio.com'],

    // Used once the endpoint switches to PHPMailer (see TODO in contact.php).
    'smtp' => [
        'host' => 'mail.example.com',
        'port' => 465,
        'secure' => 'ssl', // 'ssl' (465) or 'tls' (587)
        'username' => 'web@example.com',
        'password' => 'CHANGE_ME',
    ],
];
