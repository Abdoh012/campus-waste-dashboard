<?php
declare(strict_types=1);
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/helpers.php';

if (session_status() !== PHP_SESSION_ACTIVE) session_start();

/*
 * Standalone demo mode:
 * - If your LMS login already sets $_SESSION['student_id'], it will be used.
 * - Otherwise the demo student ID below is used for local testing only.
 */
$studentId = $_SESSION['student_id'] ?? DEMO_STUDENT_ID;

try {
    $pdo = db();
    $stmt = $pdo->prepare(
        "SELECT student_id, full_name, academic_number, program_name, department_id
         FROM students WHERE student_id = :id LIMIT 1"
    );
    $stmt->execute(['id' => $studentId]);
    $student = $stmt->fetch();

    if (!$student) {
        http_response_code(404);
        exit('Student record was not found. Check DEMO_STUDENT_ID or the LMS session.');
    }

    $walletStmt = $pdo->prepare("SELECT balance FROM wallets WHERE student_id = :id LIMIT 1");
    $walletStmt->execute(['id' => $studentId]);
    $wallet = $walletStmt->fetch();
    $points = $wallet ? (int)$wallet['balance'] : 0;

    $recyclingStmt = $pdo->prepare(
        "SELECT COUNT(*) FROM recycling_transactions
         WHERE student_id = :id AND status = 'confirmed'"
    );
    $recyclingStmt->execute(['id' => $studentId]);
    $recyclingCount = (int)$recyclingStmt->fetchColumn();

    $libraryStmt = $pdo->prepare(
        "SELECT COUNT(*) FROM material_transactions
         WHERE student_id = :id AND status = 'completed'"
    );
    $libraryStmt->execute(['id' => $studentId]);
    $libraryCount = (int)$libraryStmt->fetchColumn();

    $activityStmt = $pdo->prepare(
        "SELECT activity_type, description, points_change, created_at
         FROM points_ledger
         WHERE student_id = :id
         ORDER BY created_at DESC LIMIT 5"
    );
    $activityStmt->execute(['id' => $studentId]);
    $activities = $activityStmt->fetchAll();

    // Impact is deliberately calculated only from confirmed recycling records.
    $impactStmt = $pdo->prepare(
        "SELECT COALESCE(SUM(weight_kg), 0)
         FROM recycling_transactions
         WHERE student_id = :id AND status = 'confirmed'"
    );
    $impactStmt->execute(['id' => $studentId]);
    $recycledKg = (float)$impactStmt->fetchColumn();

} catch (PDOException $e) {
    http_response_code(500);
    exit('Database connection/query error. Check config/database.php and import database.sql. Details: ' .
        htmlspecialchars($e->getMessage(), ENT_QUOTES, 'UTF-8'));
}

$name = $student['full_name'];
$firstName = preg_split('/\s+/', trim($name))[0] ?? $name;
$academicNumber = $student['academic_number'];
$program = $student['program_name'];
?>
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Green Campus | BATU</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <script defer src="assets/js/app.js"></script>
</head>
<body>
<div class="app-shell">
    <aside class="sidebar" id="sidebar">
        <div class="brand">
            <div class="brand-mark">B</div>
            <div class="brand-name">BORG EL ARAB<br><small>TECHNOLOGICAL UNIVERSITY</small></div>
        </div>

        <div class="student-card">
            <div class="avatar"><?= e(mb_substr($firstName, 0, 1, 'UTF-8')) ?></div>
            <div class="student-info">
                <strong><?= e($name) ?></strong>
                <span>Student · <?= e($academicNumber) ?></span>
                <small><?= e($program) ?></small>
            </div>
        </div>

        <nav class="side-nav" aria-label="Main navigation">
            <div class="nav-heading">LEARN</div>
            <a class="nav-link" href="#" aria-label="Home"><span class="nav-icon">⌂</span>Home</a>
            <a class="nav-link" href="#"><span class="nav-icon">▤</span>Courses</a>
            <a class="nav-link" href="#"><span class="nav-icon">▧</span>Notes</a>
            <a class="nav-link" href="#"><span class="nav-icon">✓</span>Assignments</a>
            <a class="nav-link" href="#"><span class="nav-icon">◷</span>Online exams</a>
            <a class="nav-link" href="#"><span class="nav-icon">▣</span>Results</a>

            <div class="nav-heading green-heading">GREEN CAMPUS</div>
            <a class="nav-link active" href="index.php"><span class="nav-icon">▦</span>Green Dashboard</a>
            <a class="nav-link" href="javascript:void(0)" title="This page will be built next"><span class="nav-icon">♻</span>Smart Recycling <em>Next</em></a>
            <a class="nav-link" href="javascript:void(0)" title="This page will be built later"><span class="nav-icon">▤</span>Green Library</a>
            <a class="nav-link" href="javascript:void(0)"><span class="nav-icon">◉</span>My Green Wallet</a>
            <a class="nav-link" href="javascript:void(0)"><span class="nav-icon">◇</span>Rewards Store</a>
            <a class="nav-link" href="javascript:void(0)"><span class="nav-icon">♜</span>Leaderboard</a>
            <a class="nav-link" href="javascript:void(0)"><span class="nav-icon">◷</span>My History</a>
        </nav>

        <div class="sidebar-bottom">
            <div class="theme-switch" aria-label="Theme selection">
                <button class="theme-option selected" data-theme="light">☼ <span>Light</span></button>
                <button class="theme-option" data-theme="dark">☾ <span>Dark</span></button>
                <button class="theme-option" data-theme="auto">▣ <span>Auto</span></button>
            </div>
            <a class="signout" href="javascript:void(0)">⇥ <span>Sign out</span></a>
        </div>
    </aside>

    <main class="main-area">
        <header class="topbar">
            <button class="mobile-menu" id="mobileMenu" aria-label="Open menu">☰</button>
            <div class="greeting"><span>Good evening</span><strong><?= e($name) ?></strong></div>
            <div class="top-actions">
                <div class="date-pill">▦ <span id="todayDate"></span></div>
                <button class="icon-button" id="themeToggle" aria-label="Toggle theme">☾</button>
                <button class="language-pill" type="button"><strong>English</strong><span>◎ العربية</span></button>
                <button class="icon-button" aria-label="Notifications">♧</button>
                <button class="profile-button" aria-label="Profile"><span class="avatar small"><?= e(mb_substr($firstName, 0, 1, 'UTF-8')) ?></span>⌄</button>
            </div>
        </header>

        <section class="content">
            <div class="welcome-panel">
                <div class="welcome-main">
                    <span class="eyebrow">GREEN CAMPUS · STUDENT DASHBOARD</span>
                    <h1>Welcome to Green Campus</h1>
                    <h2><?= e($name) ?></h2>
                    <p class="welcome-copy">Small actions, greener campus. Track your contribution and make every point count.</p>

                    <div class="student-meta">
                        <div><span>Academic ID</span><strong><?= e($academicNumber) ?></strong></div>
                        <div><span>Program</span><strong><?= e($program) ?></strong></div>
                    </div>
                    <div class="quick-actions">
                        <a class="primary-action" href="javascript:void(0)">♻ &nbsp; Start recycling</a>
                        <a class="secondary-action" href="javascript:void(0)">▤ &nbsp; Explore Green Library</a>
                    </div>
                </div>
                <div class="welcome-side">
                    <span class="eyebrow">YOUR GREEN SNAPSHOT</span>
                    <div class="snapshot-row"><span>♧ &nbsp; Green points</span><strong><?= number_format($points) ?></strong></div>
                    <div class="snapshot-row"><span>♻ &nbsp; Recycling activities</span><strong><?= number_format($recyclingCount) ?></strong></div>
                    <div class="snapshot-row"><span>▤ &nbsp; Library exchanges</span><strong><?= number_format($libraryCount) ?></strong></div>
                </div>
            </div>

            <div class="section-title">
                <div><span class="eyebrow dark-eyebrow">YOUR PROGRESS</span><h3>Your Green Activities</h3></div>
                <span class="muted">Updated from your account</span>
            </div>

            <div class="stats-grid">
                <article class="stat-card">
                    <div class="stat-icon">◉</div><span class="stat-label">Available points</span>
                    <strong class="stat-value"><?= number_format($points) ?></strong><span class="stat-foot">Ready to redeem</span>
                </article>
                <article class="stat-card">
                    <div class="stat-icon">♻</div><span class="stat-label">Recycling activities</span>
                    <strong class="stat-value"><?= number_format($recyclingCount) ?></strong><span class="stat-foot">Confirmed deposits</span>
                </article>
                <article class="stat-card">
                    <div class="stat-icon">▤</div><span class="stat-label">Library transactions</span>
                    <strong class="stat-value"><?= number_format($libraryCount) ?></strong><span class="stat-foot">Completed exchanges</span>
                </article>
                <article class="stat-card">
                    <div class="stat-icon">☘</div><span class="stat-label">Recycled weight</span>
                    <strong class="stat-value"><?= number_format($recycledKg, 1) ?> <small>kg</small></strong><span class="stat-foot">Confirmed recycling only</span>
                </article>
            </div>

            <div class="lower-grid">
                <section class="content-card impact-card">
                    <div class="card-heading"><div><span class="eyebrow dark-eyebrow">ENVIRONMENTAL IMPACT</span><h3>Your contribution</h3></div><span class="leaf-badge">☘ Green action</span></div>
                    <div class="impact-content">
                        <div class="impact-illustration">♻</div>
                        <div><strong><?= number_format($recycledKg, 1) ?> kg</strong><p>of materials recycled through confirmed transactions.</p></div>
                    </div>
                    <div class="progress-track"><span style="width:<?= min(100, max(0, $recycledKg / 10 * 100)) ?>%"></span></div>
                    <div class="progress-caption"><span>Progress toward 10 kg goal</span><strong><?= number_format(min(100, $recycledKg / 10 * 100), 0) ?>%</strong></div>
                </section>

                <section class="content-card activity-card">
                    <div class="card-heading"><div><span class="eyebrow dark-eyebrow">RECENT ACTIVITY</span><h3>Latest transactions</h3></div><a href="javascript:void(0)" class="text-link">View all</a></div>
                    <?php if (!$activities): ?>
                        <div class="empty-state"><span>☘</span><strong>No activity yet</strong><p>Your recycling and library transactions will appear here.</p></div>
                    <?php else: ?>
                        <div class="activity-list">
                            <?php foreach ($activities as $activity): ?>
                                <div class="activity-item">
                                    <span class="activity-dot">•</span>
                                    <div class="activity-description"><strong><?= e($activity['description'] ?: $activity['activity_type']) ?></strong><small><?= e(date('d M Y, h:i A', strtotime($activity['created_at']))) ?></small></div>
                                    <b class="<?= (int)$activity['points_change'] >= 0 ? 'positive' : 'negative' ?>"><?= ((int)$activity['points_change'] > 0 ? '+' : '') . number_format((int)$activity['points_change']) ?> pts</b>
                                </div>
                            <?php endforeach; ?>
                        </div>
                    <?php endif; ?>
                </section>
            </div>

            <footer class="page-footer">Green Campus · Borg El Arab Technological University <span>Building a more sustainable campus</span></footer>
        </section>
    </main>
</div>
</body>
</html>
