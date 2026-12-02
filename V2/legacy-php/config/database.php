<?php
declare(strict_types=1);

const DB_HOST = '127.0.0.1';
const DB_NAME = 'green_campus';
const DB_USER = 'root';
const DB_PASS = ''; // XAMPP default. Add your MySQL password if you have one.
const DEMO_STUDENT_ID = 1; // Local demo only. LMS integration should set $_SESSION['student_id'].

function db(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;

    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    return $pdo;
}
