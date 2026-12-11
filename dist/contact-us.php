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
<!DOCTYPE html>
<html lang="en-IN" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Contact Us | IT Serve Global</title>
<meta name="description" content="Contact IT Serve Global in Gachibowli, Hyderabad: call +91 40-39999700, email info@itserveglobal.com or support@itserveglobal.com, or send a message online.">
<link rel="canonical" href="https://www.itserveglobal.com/contact-us.php">
<meta name="theme-color" content="#0c1222">
<meta name="color-scheme" content="light">
<meta property="og:type" content="website">
<meta property="og:site_name" content="IT Serve Global">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="Contact Us | IT Serve Global">
<meta property="og:description" content="Contact IT Serve Global in Gachibowli, Hyderabad: call +91 40-39999700, email info@itserveglobal.com or support@itserveglobal.com, or send a message online.">
<meta property="og:url" content="https://www.itserveglobal.com/contact-us.php">
<meta property="og:image" content="https://www.itserveglobal.com/assets/img/hero-connect-1024.jpg">
<meta property="og:image:alt" content="Fibre-optic strands glowing with light">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="favicon.png">
<link rel="apple-touch-icon" href="favicon.png">
<link rel="preload" href="assets/fonts/space-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.af1685d19a.css">
<script>document.documentElement.classList.replace('no-js','js')</script>
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://www.itserveglobal.com/#organization","name":"IT Serve Global","legalName":"IT Serve Global Pvt. Ltd.","url":"https://www.itserveglobal.com/","logo":"https://www.itserveglobal.com/assets/brand/itserve-global-logo.png","telephone":"+91 40-39999700","email":"info@itserveglobal.com","address":{"@type":"PostalAddress","streetAddress":"1st Floor, Ramky Grandiose, Sy. No: 136/2&4, Gachibowli","addressLocality":"Hyderabad","addressRegion":"Telangana","postalCode":"500032","addressCountry":"IN"},"contactPoint":[{"@type":"ContactPoint","contactType":"customer support","telephone":"+91 40-39999700","email":"support@itserveglobal.com","areaServed":"IN","availableLanguage":"English"},{"@type":"ContactPoint","contactType":"sales","telephone":"+91 40-39999700","email":"info@itserveglobal.com","availableLanguage":"English"}]},{"@type":"WebSite","@id":"https://www.itserveglobal.com/#website","url":"https://www.itserveglobal.com/","name":"IT Serve Global","publisher":{"@id":"https://www.itserveglobal.com/#organization"},"inLanguage":"en-IN"},{"@type":"ContactPage","@id":"https://www.itserveglobal.com/contact-us.php#webpage","url":"https://www.itserveglobal.com/contact-us.php","name":"Contact Us","description":"Contact IT Serve Global in Gachibowli, Hyderabad: call +91 40-39999700, email info@itserveglobal.com or support@itserveglobal.com, or send a message online.","isPartOf":{"@id":"https://www.itserveglobal.com/#website"},"inLanguage":"en-IN","primaryImageOfPage":"https://www.itserveglobal.com/assets/img/hero-connect-1024.jpg"},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://www.itserveglobal.com/"},{"@type":"ListItem","position":2,"name":"Contact Us","item":"https://www.itserveglobal.com/contact-us.php"}]}]}</script>
</head>
<body class="page-contact-us">
<a class="skip-link" href="#main">Skip to main content</a>
<header class="site-header">
  <div class="container site-header__bar">
    <a class="brand" href="index.html"><img src="assets/brand/itserve-global-logo.png" width="340" height="60" alt="IT Serve Global — home"></a>
    <nav class="primary-nav" aria-label="Main"><ul class="primary-nav__list"><li class="primary-nav__item"><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="mega-services">Services<svg class="icon icon--chevron-down" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></button><div class="mega" id="mega-services"><div class="container mega__inner">
  <div class="mega__intro"><p class="label">Services</p><h2>Build, run and modernise software</h2><p>Six engagement models covering the whole application lifecycle, from first release to long-term support.</p><a class="link" href="services.html">All services <svg class="icon icon--arrow-right" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg></a></div>
  <ul class="mega__grid"><li><a class="mega-card" href="custom-software-development.html"><span class="mega-card__icon"><svg class="icon icon--code" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m8.5 7-5 5 5 5"/><path d="m15.5 7 5 5-5 5"/><path d="m13.5 4.5-3 15"/></svg></span><span class="mega-card__title">Custom Software Development</span><span class="mega-card__text">Tailor-made applications shaped around your needs, budget, schedule and existing infrastructure.</span></a></li><li><a class="mega-card" href="mobile-application-development.html"><span class="mega-card__icon"><svg class="icon icon--smartphone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg></span><span class="mega-card__title">Mobile Application Development</span><span class="mega-card__text">Compelling, user-friendly enterprise mobile applications for iOS, Android and Windows.</span></a></li><li><a class="mega-card" href="outsourced-product-development.html"><span class="mega-card__icon"><svg class="icon icon--layers" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 3 9 4.8-9 4.8-9-4.8Z"/><path d="m3 12 9 4.8 9-4.8"/><path d="m3 16.2 9 4.8 9-4.8"/></svg></span><span class="mega-card__title">Outsourced Product Development</span><span class="mega-card__text">Complete products, or the parts you need, engineered for start-ups and established ISVs.</span></a></li><li><a class="mega-card" href="software-maintenance-services.html"><span class="mega-card__icon"><svg class="icon icon--activity" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.5 12h4l2.5-7 5 14 2.5-7h5"/></svg></span><span class="mega-card__title">Software Maintenance Services</span><span class="mega-card__text">24x7 application tracking, incident and problem management, and release support.</span></a></li><li><a class="mega-card" href="reengineering-migration.html"><span class="mega-card__icon"><svg class="icon icon--refresh" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 11a8 8 0 0 0-14.3-4.6L3.5 9"/><path d="M3.5 4v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.6l2.2-2.6"/><path d="M20.5 20v-5h-5"/></svg></span><span class="mega-card__title">Reengineering and Migration</span><span class="mega-card__text">Reengineer every module of an application and move it to cloud, mobile and web platforms.</span></a></li><li><a class="mega-card" href="software-qa-testing.html"><span class="mega-card__icon"><svg class="icon icon--check-circle" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="m8.2 12.3 2.6 2.6 5-5.4"/></svg></span><span class="mega-card__title">Software QA and Testing</span><span class="mega-card__text">A rigorous quality structure with test strategy, design, planning and clear reporting.</span></a></li></ul>
</div></div></li><li class="primary-nav__item"><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="mega-industries">Industries<svg class="icon icon--chevron-down" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></button><div class="mega" id="mega-industries"><div class="container mega__inner">
  <div class="mega__intro"><p class="label">Industries</p><h2>Software for the world’s essentials</h2><p>From citizen services to power plants: the sectors our applications support.</p><a class="link" href="industry.html">Industry overview <svg class="icon icon--arrow-right" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg></a></div>
  <ul class="mega__grid"><li><a class="mega-card" href="industry.html#egovernance"><span class="mega-card__icon"><svg class="icon icon--landmark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 9.5 12 4l9 5.5"/><path d="M4.5 10v8"/><path d="M9.5 10v8"/><path d="M14.5 10v8"/><path d="M19.5 10v8"/><path d="M3 20.5h18"/></svg></span><span class="mega-card__title">eGovernance</span><span class="mega-card__text">Custom software for the smooth, transparent delivery of public services.</span></a></li><li><a class="mega-card" href="industry.html#automobiles"><span class="mega-card__icon"><svg class="icon icon--car" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 16.5H3.5v-4l2-5A2 2 0 0 1 7.4 6h9.2a2 2 0 0 1 1.9 1.5l2 5v4H19"/><path d="M3.5 12.5h17"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/><path d="M9.5 16.5h5"/></svg></span><span class="mega-card__title">Automobiles</span><span class="mega-card__text">ERP, CRM and supply-chain applications that are simple to set up and integrate.</span></a></li><li><a class="mega-card" href="industry.html#healthcare"><span class="mega-card__icon"><svg class="icon icon--heart-pulse" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.4 12.3 12 20.5l-8.4-8.2A5 5 0 0 1 12 5.9a5 5 0 0 1 8.4 6.4Z"/><path d="M3.5 12h4l1.5-2.5 3 5 1.5-2.5h7"/></svg></span><span class="mega-card__title">Healthcare</span><span class="mega-card__text">Practice management, health records, imaging and order-entry applications.</span></a></li><li><a class="mega-card" href="industry.html#infrastructure"><span class="mega-card__icon"><svg class="icon icon--building" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4" y="3" width="11" height="18" rx="1.2"/><path d="M15 9h4a1 1 0 0 1 1 1v11"/><path d="M7.5 7h4"/><path d="M7.5 11h4"/><path d="M7.5 15h4"/><path d="M2.5 21h19"/></svg></span><span class="mega-card__title">Infrastructure</span><span class="mega-card__text">Technology infrastructure management aligned to business objectives.</span></a></li><li><a class="mega-card" href="industry.html#mining"><span class="mega-card__icon"><svg class="icon icon--mountain" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m2.5 20 7-12 4 7 2.5-4 5.5 9Z"/><path d="m7.5 11.5 2 1.5 2-1.5"/></svg></span><span class="mega-card__title">Mining</span><span class="mega-card__text">Planning, engineering and data applications for the mine and its infrastructure.</span></a></li><li><a class="mega-card" href="industry.html#power-generation-transmission"><span class="mega-card__icon"><svg class="icon icon--zap" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12Z"/></svg></span><span class="mega-card__title">Power Generation & Transmission</span><span class="mega-card__text">Lifecycle applications from design and conception to everyday operations.</span></a></li></ul>
</div></div></li><li class="primary-nav__item"><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="mega-company">Company<svg class="icon icon--chevron-down" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></button><div class="mega" id="mega-company"><div class="container mega__inner">
  <div class="mega__intro"><p class="label">Company</p><h2>IT Serve Global</h2><p>A Hyderabad software services company with over a decade of experience in eGovernance and enterprise applications.</p><a class="link" href="contact-us.php" aria-current="page">Contact us <svg class="icon icon--arrow-right" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg></a></div>
  <ul class="mega__grid"><li><a class="mega-card" href="about-us.html"><span class="mega-card__icon"><svg class="icon icon--compass" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/></svg></span><span class="mega-card__title">About ITSG</span><span class="mega-card__text">Who we are and what we stand for</span></a></li><li><a class="mega-card" href="teamITSG.html"><span class="mega-card__icon"><svg class="icon icon--users" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.7a3.5 3.5 0 0 1 0 6.6"/><path d="M18.5 14.2a6.5 6.5 0 0 1 3 5.8"/></svg></span><span class="mega-card__title">Team ITSG</span><span class="mega-card__text">The closely knit core team</span></a></li><li><a class="mega-card" href="clients.html"><span class="mega-card__icon"><svg class="icon icon--landmark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 9.5 12 4l9 5.5"/><path d="M4.5 10v8"/><path d="M9.5 10v8"/><path d="M14.5 10v8"/><path d="M19.5 10v8"/><path d="M3 20.5h18"/></svg></span><span class="mega-card__title">Clients</span><span class="mega-card__text">Public-sector programmes we serve</span></a></li><li><a class="mega-card" href="partners.html"><span class="mega-card__icon"><svg class="icon icon--handshake" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2"/><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a2.8 2.8 0 0 0-4 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a4 4 0 0 1 4.6-.8l.4.2a4 4 0 0 0 2.4.4L21 6"/><path d="m21 15-2-2"/><path d="M3 6l1.3.3a4 4 0 0 1 2.6 1.6L8 9.5"/><path d="m3 15 3.5 3.5a1.4 1.4 0 0 0 2-2"/></svg></span><span class="mega-card__title">Partners</span><span class="mega-card__text">Technology and business partners</span></a></li><li><a class="mega-card" href="careers.html"><span class="mega-card__icon"><svg class="icon icon--briefcase" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7"/><path d="M3 12.5h18"/></svg></span><span class="mega-card__title">Careers</span><span class="mega-card__text">Build your career with us</span></a></li>
  <li class="mega__feature"><p><strong>Join Team ITSG.</strong> Bright people, challenging work, competitive packages.</p><a class="btn btn--signal" href="careers.html">See careers <svg class="icon icon--arrow-right" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg></a></li></ul>
</div></div></li><li class="primary-nav__item"><a class="nav-link" href="clients.html">Clients</a></li></ul></nav>
    <a class="btn btn--signal header-cta" href="contact-us.php" aria-current="page">Contact Us <svg class="icon icon--arrow-right" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="drawer"><span class="nav-toggle__bars" aria-hidden="true"><span></span><span></span><span></span></span><span class="nav-toggle__label">Menu</span></button>
  </div>
</header>
<nav class="drawer" id="drawer" aria-label="Mobile">
  <ul class="drawer__list">
    <li><a class="drawer__link" href="index.html">Home</a></li>
    <li><button class="drawer__trigger" type="button" aria-expanded="false" aria-controls="dsub-services">Services<svg class="icon icon--plus" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14"/><path d="M5 12h14"/></svg></button><ul class="drawer__sub" id="dsub-services"><li><a href="services.html"><svg class="icon icon--layout" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3.5" width="18" height="17" rx="2"/><path d="M3 9h18"/><path d="M9.5 9v11.5"/></svg>All services</a></li><li><a href="custom-software-development.html"><svg class="icon icon--code" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m8.5 7-5 5 5 5"/><path d="m15.5 7 5 5-5 5"/><path d="m13.5 4.5-3 15"/></svg>Custom Software Development</a></li><li><a href="mobile-application-development.html"><svg class="icon icon--smartphone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>Mobile Application Development</a></li><li><a href="outsourced-product-development.html"><svg class="icon icon--layers" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 3 9 4.8-9 4.8-9-4.8Z"/><path d="m3 12 9 4.8 9-4.8"/><path d="m3 16.2 9 4.8 9-4.8"/></svg>Outsourced Product Development</a></li><li><a href="software-maintenance-services.html"><svg class="icon icon--activity" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.5 12h4l2.5-7 5 14 2.5-7h5"/></svg>Software Maintenance Services</a></li><li><a href="reengineering-migration.html"><svg class="icon icon--refresh" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 11a8 8 0 0 0-14.3-4.6L3.5 9"/><path d="M3.5 4v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.6l2.2-2.6"/><path d="M20.5 20v-5h-5"/></svg>Reengineering and Migration</a></li><li><a href="software-qa-testing.html"><svg class="icon icon--check-circle" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="m8.2 12.3 2.6 2.6 5-5.4"/></svg>Software QA and Testing</a></li></ul></li>
    <li><button class="drawer__trigger" type="button" aria-expanded="false" aria-controls="dsub-industries">Industries<svg class="icon icon--plus" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14"/><path d="M5 12h14"/></svg></button><ul class="drawer__sub" id="dsub-industries"><li><a href="industry.html"><svg class="icon icon--globe" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13.8 13.8 0 0 1 0 18"/><path d="M12 3a13.8 13.8 0 0 0 0 18"/></svg>Industry overview</a></li><li><a href="industry.html#egovernance"><svg class="icon icon--landmark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 9.5 12 4l9 5.5"/><path d="M4.5 10v8"/><path d="M9.5 10v8"/><path d="M14.5 10v8"/><path d="M19.5 10v8"/><path d="M3 20.5h18"/></svg>eGovernance</a></li><li><a href="industry.html#automobiles"><svg class="icon icon--car" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 16.5H3.5v-4l2-5A2 2 0 0 1 7.4 6h9.2a2 2 0 0 1 1.9 1.5l2 5v4H19"/><path d="M3.5 12.5h17"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/><path d="M9.5 16.5h5"/></svg>Automobiles</a></li><li><a href="industry.html#healthcare"><svg class="icon icon--heart-pulse" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.4 12.3 12 20.5l-8.4-8.2A5 5 0 0 1 12 5.9a5 5 0 0 1 8.4 6.4Z"/><path d="M3.5 12h4l1.5-2.5 3 5 1.5-2.5h7"/></svg>Healthcare</a></li><li><a href="industry.html#infrastructure"><svg class="icon icon--building" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4" y="3" width="11" height="18" rx="1.2"/><path d="M15 9h4a1 1 0 0 1 1 1v11"/><path d="M7.5 7h4"/><path d="M7.5 11h4"/><path d="M7.5 15h4"/><path d="M2.5 21h19"/></svg>Infrastructure</a></li><li><a href="industry.html#mining"><svg class="icon icon--mountain" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m2.5 20 7-12 4 7 2.5-4 5.5 9Z"/><path d="m7.5 11.5 2 1.5 2-1.5"/></svg>Mining</a></li><li><a href="industry.html#power-generation-transmission"><svg class="icon icon--zap" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12Z"/></svg>Power Generation & Transmission</a></li></ul></li>
    <li><button class="drawer__trigger" type="button" aria-expanded="false" aria-controls="dsub-company">Company<svg class="icon icon--plus" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14"/><path d="M5 12h14"/></svg></button><ul class="drawer__sub" id="dsub-company"><li><a href="about-us.html"><svg class="icon icon--compass" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/></svg>About ITSG</a></li><li><a href="teamITSG.html"><svg class="icon icon--users" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.7a3.5 3.5 0 0 1 0 6.6"/><path d="M18.5 14.2a6.5 6.5 0 0 1 3 5.8"/></svg>Team ITSG</a></li><li><a href="partners.html"><svg class="icon icon--handshake" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2"/><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a2.8 2.8 0 0 0-4 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a4 4 0 0 1 4.6-.8l.4.2a4 4 0 0 0 2.4.4L21 6"/><path d="m21 15-2-2"/><path d="M3 6l1.3.3a4 4 0 0 1 2.6 1.6L8 9.5"/><path d="m3 15 3.5 3.5a1.4 1.4 0 0 0 2-2"/></svg>Partners</a></li><li><a href="careers.html"><svg class="icon icon--briefcase" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7"/><path d="M3 12.5h18"/></svg>Careers</a></li></ul></li>
    <li><a class="drawer__link" href="clients.html">Clients</a></li>
    <li><a class="drawer__link" href="contact-us.php" aria-current="page">Contact Us</a></li>
  </ul>
  <div class="drawer__foot">
    <a class="btn btn--signal" href="contact-us.php">Start a conversation <svg class="icon icon--arrow-right" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg></a>
    <div class="drawer__contact"><a href="tel:+914039999700">+91 40-39999700</a><a href="mailto:info@itserveglobal.com">info@itserveglobal.com</a></div>
  </div>
</nav>
<main id="main" tabindex="-1">

<section class="page-hero page-hero--type">
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li><li><span aria-current="page">Contact Us</span></li></ol></nav>
    <p class="label">Contact Us</p>
    <h1>Let’s <span class="mark">talk.</span></h1>
    <div class="page-hero__foot"><p class="lede">Reach IT Serve Global by phone or email, or send us a message using the form below. Tell us about the application you want to build, run or modernise.</p>
    <div class="btn-row"><a class="btn btn--signal" href="tel:+914039999700"><svg class="icon icon--phone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 16.6v2.7a1.8 1.8 0 0 1-2 1.8 17.8 17.8 0 0 1-15.1-15A1.8 1.8 0 0 1 5.7 4h2.7a1.8 1.8 0 0 1 1.8 1.5c.1.9.4 1.8.7 2.6a1.8 1.8 0 0 1-.4 1.9l-1.1 1.1a14.4 14.4 0 0 0 5.4 5.4l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.7.6 2.6.7a1.8 1.8 0 0 1 1.6 1.8Z"/></svg> +91 40-39999700</a><a class="btn btn--ghost" href="mailto:info@itserveglobal.com"><svg class="icon icon--mail" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 6.5 9 6.5 9-6.5"/></svg> info@itserveglobal.com</a></div></div>
  </div>
</section>

<section class="section section--tight" aria-label="Contact form and details" style="padding-top:0">
  <div class="container contact-grid">
    <div class="form-card" id="contact-form">
      <h2>Send us a message</h2>
      <p class="form-note">All fields are required. We use your details only to reply to your enquiry.</p>
<?php if ($itsg_status === 'sent'):  ?>
      <div class="alert alert--success" role="status"><svg class="icon icon--check-circle" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="m8.2 12.3 2.6 2.6 5-5.4"/></svg><p>Thank you. Your message has been sent to IT Serve Global.</p></div>
<?php elseif ($itsg_status === 'error'):  ?>
      <div class="alert alert--error" role="alert"><svg class="icon icon--alert-circle" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/></svg><p>Sorry, your message could not be sent. Please email <a href="mailto:support@itserveglobal.com">support@itserveglobal.com</a> or call <a href="tel:+914039999700">+91 40-39999700</a>.</p></div>
<?php endif;  ?>
<?php if (isset($itsg_errors['form'])):  ?>
      <div class="alert alert--error" role="alert"><svg class="icon icon--alert-circle" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/></svg><p><?php echo itsg_e($itsg_errors['form']); ?></p></div>
<?php elseif ($itsg_errors):  ?>
      <div class="alert alert--error" role="alert"><svg class="icon icon--alert-circle" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/></svg><p>Please correct the highlighted fields and try again.</p></div>
<?php endif;  ?>
      <div class="alert alert--error" role="alert" data-form-summary hidden><svg class="icon icon--alert-circle" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/></svg><span></span></div>
      <form method="post" action="contact-us.php#contact-form" data-validate novalidate>
        <input type="hidden" name="csrf" value="<?php echo itsg_e($itsg_token); ?>">
        <input type="hidden" name="ts" value="<?php echo time(); ?>">
        <div class="hp-field" aria-hidden="true"><label for="website">Leave this field empty</label><input type="text" id="website" name="website" tabindex="-1" autocomplete="off"></div>
        <div class="form-grid">
        <div class="<?php echo itsg_field_class('name', $itsg_errors, ''); ?>">
          <label for="name">Your name <span class="req" aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <input type="text" id="name" name="name" data-label="Name" autocomplete="name" required maxlength="100" aria-describedby="name-error" aria-invalid="<?php echo itsg_invalid('name', $itsg_errors); ?>" value="<?php echo itsg_e($itsg_old['name']); ?>">
          <p class="field-error" id="name-error"><?php echo itsg_field_error('name', $itsg_errors); ?></p>
        </div>
        <div class="<?php echo itsg_field_class('email', $itsg_errors, ''); ?>">
          <label for="email">Email <span class="req" aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <input type="email" id="email" name="email" data-label="Email address" autocomplete="email" inputmode="email" required maxlength="254" aria-describedby="email-error" aria-invalid="<?php echo itsg_invalid('email', $itsg_errors); ?>" value="<?php echo itsg_e($itsg_old['email']); ?>">
          <p class="field-error" id="email-error"><?php echo itsg_field_error('email', $itsg_errors); ?></p>
        </div>
        <div class="<?php echo itsg_field_class('message', $itsg_errors, 'field--full'); ?>">
          <label for="message">Your message <span class="req" aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <textarea id="message" name="message" data-label="Message" rows="7" required maxlength="5000" aria-describedby="message-error" aria-invalid="<?php echo itsg_invalid('message', $itsg_errors); ?>"><?php echo itsg_e($itsg_old['message']); ?></textarea>
          <p class="field-error" id="message-error"><?php echo itsg_field_error('message', $itsg_errors); ?></p>
        </div>
        </div>
        <div class="form-actions">
          <button class="btn btn--signal" type="submit" name="submit">Send message <svg class="icon icon--arrow-right" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg></button>
          <small>Or email <a href="mailto:info@itserveglobal.com">info@itserveglobal.com</a></small>
        </div>
      </form>
    </div>

    <aside class="reach" aria-labelledby="reach-title">
      <h2 id="reach-title" class="sr-only">IT Serve Global Pvt. Ltd. contact details</h2>
      <div class="reach-card"><svg class="icon icon--map-pin" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19.5 10c0 5.5-7.5 11-7.5 11s-7.5-5.5-7.5-11a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/></svg><div><h3>Office</h3><address><strong style="color:var(--on-dark)">IT Serve Global Pvt. Ltd.</strong><br>1st Floor, Ramky Grandiose<br>Sy. No: 136/2&4, Gachibowli<br>Hyderabad – 500032</address></div></div>
      <div class="reach-card"><svg class="icon icon--phone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 16.6v2.7a1.8 1.8 0 0 1-2 1.8 17.8 17.8 0 0 1-15.1-15A1.8 1.8 0 0 1 5.7 4h2.7a1.8 1.8 0 0 1 1.8 1.5c.1.9.4 1.8.7 2.6a1.8 1.8 0 0 1-.4 1.9l-1.1 1.1a14.4 14.4 0 0 0 5.4 5.4l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.7.6 2.6.7a1.8 1.8 0 0 1 1.6 1.8Z"/></svg><div><h3>Phone</h3><a href="tel:+914039999700">+91 40-39999700</a></div></div>
      <div class="reach-card"><svg class="icon icon--mail" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 6.5 9 6.5 9-6.5"/></svg><div><h3>Email</h3><ul><li><a href="mailto:info@itserveglobal.com">info@itserveglobal.com</a></li><li><a href="mailto:support@itserveglobal.com">support@itserveglobal.com</a></li></ul></div></div>
      <div class="reach-card"><svg class="icon icon--globe" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13.8 13.8 0 0 1 0 18"/><path d="M12 3a13.8 13.8 0 0 0 0 18"/></svg><div><h3>Website</h3><a href="https://www.itserveglobal.com/">www.itserveglobal.com</a></div></div>
    </aside>
  </div>
</section>

<section class="section section--tight" aria-labelledby="map-title" style="padding-top:0">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">Location</p><h2 id="map-title">Find us in Gachibowli, Hyderabad</h2></div><p><a href="https://www.google.com/maps/search/?api=1&amp;query=IT+Serve+Global+Pvt.+Ltd.+Ramky+Grandiose+Gachibowli+Hyderabad" class="link" target="_blank" rel="noopener noreferrer">Open in Google Maps <svg class="icon icon--arrow-up-right" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg><span class="sr-only"> (opens in a new tab)</span></a></p></div>
    <div class="map">
      <div class="map__facade">
        <div class="gridlines" aria-hidden="true"></div>
        <span class="map__pin"><svg class="icon icon--map-pin" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19.5 10c0 5.5-7.5 11-7.5 11s-7.5-5.5-7.5-11a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/></svg></span>
        <address>1st Floor, Ramky Grandiose, Sy. No: 136/2&4, Gachibowli, Hyderabad – 500032</address>
        <div class="btn-row"><button class="btn btn--light" type="button" data-map-src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.297861712626!2d78.36359831448729!3d17.445451988043892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93c1bebfdb61%3A0x20261759b77355b1!2sIT+Serve+Global+Pvt.+Ltd.!5e0!3m2!1sen!2sin!4v1477485414761">Show interactive map</button></div>
        <p>Loading the map connects to Google Maps.</p>
      </div>
    </div>
  </div>
</section>

</main>
<footer class="site-footer">
  
  <div class="container footer-main">
    <div class="footer-brand"><img src="assets/brand/itserve-global-logo.png" width="340" height="60" alt="IT Serve Global" loading="lazy"><p>Software solutions and managed applications: development, maintenance and support, migration and QA, for eGovernance and enterprise clients.</p></div>
    <div class="footer-col"><h2>Services</h2><ul><li><a href="custom-software-development.html">Custom Software Development</a></li><li><a href="mobile-application-development.html">Mobile Application Development</a></li><li><a href="outsourced-product-development.html">Outsourced Product Development</a></li><li><a href="software-maintenance-services.html">Software Maintenance Services</a></li><li><a href="reengineering-migration.html">Reengineering and Migration</a></li><li><a href="software-qa-testing.html">Software QA and Testing</a></li></ul></div>
    <div class="footer-col"><h2>Company</h2><ul><li><a href="about-us.html">About ITSG</a></li><li><a href="teamITSG.html">Team ITSG</a></li><li><a href="careers.html">Careers</a></li><li><a href="partners.html">Partners</a></li><li><a href="industry.html">Industry</a></li><li><a href="clients.html">Clients</a></li><li><a href="contact-us.php">Contact Us</a></li></ul></div>
    <div class="footer-col"><h2>Reach us</h2><address class="footer-contact">
      <div><svg class="icon icon--map-pin" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19.5 10c0 5.5-7.5 11-7.5 11s-7.5-5.5-7.5-11a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/></svg><span>1st Floor, Ramky Grandiose<br>Sy. No: 136/2&4, Gachibowli<br>Hyderabad – 500032</span></div>
      <div><svg class="icon icon--phone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 16.6v2.7a1.8 1.8 0 0 1-2 1.8 17.8 17.8 0 0 1-15.1-15A1.8 1.8 0 0 1 5.7 4h2.7a1.8 1.8 0 0 1 1.8 1.5c.1.9.4 1.8.7 2.6a1.8 1.8 0 0 1-.4 1.9l-1.1 1.1a14.4 14.4 0 0 0 5.4 5.4l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.7.6 2.6.7a1.8 1.8 0 0 1 1.6 1.8Z"/></svg><a href="tel:+914039999700">+91 40-39999700</a></div>
      <div><svg class="icon icon--mail" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 6.5 9 6.5 9-6.5"/></svg><span><a href="mailto:info@itserveglobal.com">info@itserveglobal.com</a><br><a href="mailto:support@itserveglobal.com">support@itserveglobal.com</a></span></div>
    </address></div>
  </div>
  <div class="container footer-bottom">
    <p>© 2026 IT Serve Global Pvt. Ltd. All rights reserved.</p>
    <ul><li><a href="credits.html">Image credits</a></li><li><a href="sitemap.xml">Sitemap</a></li></ul>
  </div>
  <div class="container" aria-hidden="true"><div class="footer-word"></div></div>
</footer>
<button class="to-top" type="button" aria-label="Back to top"><svg class="icon icon--arrow-up" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20V5"/><path d="m6 11 6-6 6 6"/></svg></button>
<script src="assets/js/site.3db1068248.js" defer></script>
</body>
</html>
