<?php
/**
 * IT Serve Global — Contact form handler
 * -------------------------------------------------------------
 * The live site's form posted to contact-us.php; this keeps that URL and
 * behaviour. Plain PHP (5.6+ compatible), no libraries, no database.
 *
 * CONFIGURE BEFORE GOING LIVE:
 *   ITSG_CONTACT_TO   – mailbox that receives enquiries (please confirm)
 *   ITSG_CONTACT_FROM – an address on this domain the server may send from
 *
 * Protections: CSRF token, honeypot field, minimum fill time,
 * header-injection stripping, length limits, Post/Redirect/Get.
 */
define('ITSG_CONTACT_TO', 'info@itserveglobal.com');
define('ITSG_CONTACT_FROM', 'no-reply@itserveglobal.com');

if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}

function itsg_e($value) {
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

function itsg_clean_line($value, $max) {
    $value = trim(str_replace(array("\r", "\n", "%0a", "%0d"), ' ', (string) $value));
    return function_exists('mb_substr') ? mb_substr($value, 0, $max, 'UTF-8') : substr($value, 0, $max);
}

if (empty($_SESSION['itsg_csrf'])) {
    $_SESSION['itsg_csrf'] = bin2hex(function_exists('random_bytes') ? random_bytes(16) : openssl_random_pseudo_bytes(16));
}
$itsg_token  = $_SESSION['itsg_csrf'];
$itsg_status = isset($_GET['status']) ? $_GET['status'] : '';
$itsg_errors = array();
$itsg_old    = array('name' => '', 'email' => '', 'message' => '');

if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $itsg_old['name']    = itsg_clean_line(isset($_POST['name']) ? $_POST['name'] : '', 100);
    $itsg_old['email']   = itsg_clean_line(isset($_POST['email']) ? $_POST['email'] : '', 254);
    $itsg_old['message'] = trim(isset($_POST['message']) ? (string) $_POST['message'] : '');
    if (strlen($itsg_old['message']) > 5000) {
        $itsg_old['message'] = substr($itsg_old['message'], 0, 5000);
    }

    $token_ok = isset($_POST['csrf']) && hash_equals($itsg_token, (string) $_POST['csrf']);
    $is_bot   = !empty($_POST['website'])
             || (isset($_POST['ts']) && (time() - (int) $_POST['ts']) < 3);

    if ($is_bot) {
        // Silently pretend success so bots learn nothing.
        header('Location: contact-us.php?status=sent#contact-form', true, 303);
        exit;
    }
    if (!$token_ok) {
        $itsg_errors['form'] = 'Your session expired. Please submit the form again.';
    }
    if (strlen($itsg_old['name']) < 2) {
        $itsg_errors['name'] = 'Please enter your name.';
    }
    if (!filter_var($itsg_old['email'], FILTER_VALIDATE_EMAIL)) {
        $itsg_errors['email'] = 'Please enter a valid email address, for example name@company.com.';
    }
    if (strlen($itsg_old['message']) < 10) {
        $itsg_errors['message'] = 'Please enter a message of at least 10 characters.';
    }

    if (!$itsg_errors) {
        $subject = 'Website enquiry from ' . $itsg_old['name'];
        $body    = "New enquiry from the IT Serve Global website contact form\n"
                 . "------------------------------------------------------------\n"
                 . 'Name:    ' . $itsg_old['name'] . "\n"
                 . 'Email:   ' . $itsg_old['email'] . "\n"
                 . 'Sent:    ' . date('Y-m-d H:i:s T') . "\n"
                 . 'IP:      ' . (isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'unknown') . "\n\n"
                 . "Message:\n" . $itsg_old['message'] . "\n";
        $headers = 'From: IT Serve Global Website <' . ITSG_CONTACT_FROM . ">\r\n"
                 . 'Reply-To: ' . $itsg_old['email'] . "\r\n"
                 . "MIME-Version: 1.0\r\n"
                 . "Content-Type: text/plain; charset=UTF-8\r\n"
                 . "X-Mailer: PHP\r\n";
        $encoded_subject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $sent = @mail(ITSG_CONTACT_TO, $encoded_subject, $body, $headers, '-f' . ITSG_CONTACT_FROM);

        unset($_SESSION['itsg_csrf']);
        header('Location: contact-us.php?status=' . ($sent ? 'sent' : 'error') . '#contact-form', true, 303);
        exit;
    }
}

function itsg_field_class($name, $errors, $extra = '') {
    return trim('field ' . $extra . (isset($errors[$name]) ? ' has-error' : ''));
}
function itsg_field_error($name, $errors) {
    return isset($errors[$name]) ? itsg_e($errors[$name]) : '';
}
function itsg_invalid($name, $errors) {
    return isset($errors[$name]) ? 'true' : 'false';
}
?>
