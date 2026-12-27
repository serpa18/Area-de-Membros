<?php
declare(strict_types=1);

session_name('ARES_MEMBERS_SESS');
session_set_cookie_params([
    'lifetime' => 60 * 60 * 24 * 14,
    'path' => '/',
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');

const USERS_FILE = __DIR__ . '/data/users.json';
const CONTENT_FILE = __DIR__ . '/data/content.json';

function json_response(array $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    exit;
}

function read_json_file(string $path, array $fallback = []): array {
    if (!file_exists($path)) {
        return $fallback;
    }
    $raw = file_get_contents($path);
    if ($raw === false) {
        return $fallback;
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : $fallback;
}

function write_json_file(string $path, array $data): bool {
    $dir = dirname($path);
    if (!is_dir($dir)) {
        mkdir($dir, 0755, true);
    }
    $encoded = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    if ($encoded === false) {
        return false;
    }
    return file_put_contents($path, $encoded . "\n", LOCK_EX) !== false;
}

function get_json_input(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function verify_user_password(string $plain, array &$user): bool {
    $hash = (string)($user['password_hash'] ?? '');
    if ($hash === '') {
        return false;
    }
    if (strpos($hash, 'sha256:') === 0) {
        $parts = explode(':', $hash, 3);
        if (count($parts) === 3) {
            $salt = $parts[1];
            $expected = $parts[2];
            $actual = hash('sha256', $salt . $plain);
            if (hash_equals($expected, $actual)) {
                // Upgrade transparently to bcrypt on first login
                $user['password_hash'] = password_hash($plain, PASSWORD_DEFAULT);
                return true;
            }
        }
        return false;
    }
    return password_verify($plain, $hash);
}

function normalize_phone(string $raw): string {
    $digits = preg_replace('/\D+/', '', $raw);
    if ($digits === null) {
        return '';
    }
    if (strlen($digits) >= 12 && strpos($digits, '55') === 0) {
        $digits = substr($digits, 2);
    }
    return $digits;
}

function sanitize_user_public(array $u): array {
    return [
        'id' => $u['id'],
        'name' => $u['name'],
        'phone' => (string)($u['phone'] ?? ''),
        'role' => $u['role'] ?? 'student',
        'active' => (bool)($u['active'] ?? true),
        'needsPasswordSetup' => (bool)($u['needsPasswordSetup'] ?? (($u['password_hash'] ?? '') === '')),
        'progress' => $u['progress'] ?? [
            'completedLessons' => [],
            'lastLessonId' => '1-1',
            'calcMeta' => 1600,
            'calcOutras' => 600,
            'calcCustom' => []
        ],
        'createdAt' => $u['createdAt'] ?? null,
    ];
}

function require_auth(): array {
    $uid = $_SESSION['user_id'] ?? null;
    if (!$uid) {
        json_response(['ok' => false, 'error' => 'Não autenticado.'], 401);
    }
    $users = read_json_file(USERS_FILE, []);
    foreach ($users as $u) {
        if (($u['id'] ?? '') === $uid) {
            if (!($u['active'] ?? true)) {
                $_SESSION = [];
                session_destroy();
                json_response(['ok' => false, 'error' => 'Seu acesso à consultoria está inativo. Entre em contato com o suporte.'], 403);
            }
            return $u;
        }
    }
    $_SESSION = [];
    session_destroy();
    json_response(['ok' => false, 'error' => 'Sessão inválida.'], 401);
}

function require_admin(): array {
    $user = require_auth();
    if (($user['role'] ?? 'student') !== 'admin') {
        json_response(['ok' => false, 'error' => 'Acesso restrito a administradores.'], 403);
    }
    return $user;
}

$action = (string)($_GET['action'] ?? '');

switch ($action) {
    case 'login':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            json_response(['ok' => false, 'error' => 'Método não permitido.'], 405);
        }
        $input = get_json_input();
        $phone = normalize_phone((string)($input['phone'] ?? ''));
        $password = (string)($input['password'] ?? '');
        if ($phone === '') {
            json_response(['ok' => false, 'error' => 'Informe seu WhatsApp com DDD.'], 400);
        }
        $users = read_json_file(USERS_FILE, []);
        $matchedIdx = null;
        foreach ($users as $idx => $u) {
            if (normalize_phone((string)($u['phone'] ?? '')) === $phone) {
                $matchedIdx = $idx;
                break;
            }
        }
        if ($matchedIdx === null) {
            json_response(['ok' => false, 'error' => 'WhatsApp ou senha inválidos.'], 401);
        }
        $candidate = $users[$matchedIdx];
        if (!($candidate['active'] ?? true)) {
            json_response(['ok' => false, 'error' => 'Seu acesso à consultoria está desativado. Fale com a equipe Ares.'], 403);
        }
        if (($candidate['password_hash'] ?? '') === '') {
            json_response([
                'ok' => false,
                'firstAccessRequired' => true,
                'name' => $candidate['name'] ?? '',
                'error' => 'Este é seu primeiro acesso! Crie sua senha abaixo para entrar.'
            ], 200);
        }
        if ($password === '' || !verify_user_password($password, $candidate)) {
            json_response(['ok' => false, 'error' => 'WhatsApp ou senha inválidos.'], 401);
        }
        if ($candidate['password_hash'] !== ($users[$matchedIdx]['password_hash'] ?? '')) {
            $users[$matchedIdx] = $candidate;
            write_json_file(USERS_FILE, $users);
        }
        session_regenerate_id(true);
        $_SESSION['user_id'] = $candidate['id'];
        $content = read_json_file(CONTENT_FILE, []);
        json_response([
            'ok' => true,
            'user' => sanitize_user_public($candidate),
            'content' => $content,
        ]);
        break;

    case 'first_access':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            json_response(['ok' => false, 'error' => 'Método não permitido.'], 405);
        }
        $input = get_json_input();
        $phone = normalize_phone((string)($input['phone'] ?? ''));
        $password = (string)($input['password'] ?? '');
        if (strlen($phone) < 10) {
            json_response(['ok' => false, 'error' => 'Informe seu WhatsApp cadastrado com DDD.'], 400);
        }
        if (strlen($password) < 4) {
            json_response(['ok' => false, 'error' => 'Crie uma senha com pelo menos 4 caracteres.'], 400);
        }
        $users = read_json_file(USERS_FILE, []);
        $matchedIdx = null;
        foreach ($users as $idx => $u) {
            if (normalize_phone((string)($u['phone'] ?? '')) === $phone) {
                $matchedIdx = $idx;
                break;
            }
        }
        if ($matchedIdx === null) {
            json_response(['ok' => false, 'error' => 'WhatsApp não cadastrado. Fale com a equipe Ares para liberar seu acesso.'], 404);
        }
        $candidate = $users[$matchedIdx];
        if (!($candidate['active'] ?? true)) {
            json_response(['ok' => false, 'error' => 'Seu acesso à consultoria está desativado.'], 403);
        }
        if (($candidate['password_hash'] ?? '') !== '' && !($candidate['needsPasswordSetup'] ?? false)) {
            json_response(['ok' => false, 'error' => 'Você já cadastrou uma senha anteriormente. Use o login normal ou peça ao suporte para liberar novo acesso.'], 403);
        }
        $candidate['password_hash'] = password_hash($password, PASSWORD_DEFAULT);
        $candidate['needsPasswordSetup'] = false;
        $users[$matchedIdx] = $candidate;
        write_json_file(USERS_FILE, $users);
        session_regenerate_id(true);
        $_SESSION['user_id'] = $candidate['id'];
        $content = read_json_file(CONTENT_FILE, []);
        json_response([
            'ok' => true,
            'user' => sanitize_user_public($candidate),
            'content' => $content,
        ]);
        break;

    case 'set_initial_password':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            json_response(['ok' => false, 'error' => 'Método não permitido.'], 405);
        }
        $currentUser = require_auth();
        $input = get_json_input();
        $password = (string)($input['password'] ?? '');
        if (strlen($password) < 4) {
            json_response(['ok' => false, 'error' => 'Crie uma senha com pelo menos 4 caracteres.'], 400);
        }
        $users = read_json_file(USERS_FILE, []);
        foreach ($users as $idx => $u) {
            if (($u['id'] ?? '') === $currentUser['id']) {
                $users[$idx]['password_hash'] = password_hash($password, PASSWORD_DEFAULT);
                $users[$idx]['needsPasswordSetup'] = false;
                write_json_file(USERS_FILE, $users);
                json_response(['ok' => true, 'user' => sanitize_user_public($users[$idx])]);
            }
        }
        json_response(['ok' => false, 'error' => 'Usuário não encontrado.'], 404);
        break;

    case 'logout':
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
        }
        session_destroy();
        json_response(['ok' => true]);
        break;

    case 'me':
        $uid = $_SESSION['user_id'] ?? null;
        if (!$uid) {
            json_response(['ok' => true, 'authenticated' => false]);
        }
        $users = read_json_file(USERS_FILE, []);
        foreach ($users as $u) {
            if (($u['id'] ?? '') === $uid && ($u['active'] ?? true)) {
                $content = read_json_file(CONTENT_FILE, []);
                json_response([
                    'ok' => true,
                    'authenticated' => true,
                    'user' => sanitize_user_public($u),
                    'content' => $content,
                ]);
            }
        }
        $_SESSION = [];
        json_response(['ok' => true, 'authenticated' => false]);
        break;

    case 'progress':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            json_response(['ok' => false, 'error' => 'Método não permitido.'], 405);
        }
        $currentUser = require_auth();
        $input = get_json_input();
        $users = read_json_file(USERS_FILE, []);
        foreach ($users as $idx => $u) {
            if (($u['id'] ?? '') === $currentUser['id']) {
                $prog = $u['progress'] ?? [
                    'completedLessons' => [],
                    'lastLessonId' => '1-1',
                    'calcMeta' => 1600,
                    'calcOutras' => 600,
                    'calcCustom' => []
                ];
                if (isset($input['completedLessons']) && is_array($input['completedLessons'])) {
                    $prog['completedLessons'] = array_values(array_unique(array_map('strval', $input['completedLessons'])));
                }
                if (isset($input['lastLessonId']) && is_string($input['lastLessonId'])) {
                    $prog['lastLessonId'] = $input['lastLessonId'];
                }
                if (isset($input['calcMeta']) && is_numeric($input['calcMeta'])) {
                    $prog['calcMeta'] = max(0, min(9999, (float)$input['calcMeta']));
                }
                if (isset($input['calcOutras']) && is_numeric($input['calcOutras'])) {
                    $prog['calcOutras'] = max(0, min(9999, (float)$input['calcOutras']));
                }
                if (isset($input['calcCustom']) && is_array($input['calcCustom'])) {
                    $prog['calcCustom'] = array_slice($input['calcCustom'], 0, 20);
                }
                $users[$idx]['progress'] = $prog;
                write_json_file(USERS_FILE, $users);
                json_response(['ok' => true, 'progress' => $prog]);
            }
        }
        json_response(['ok' => false, 'error' => 'Usuário não encontrado.'], 404);
        break;

    case 'admin_users':
        require_admin();
        $users = read_json_file(USERS_FILE, []);
        $list = array_map('sanitize_user_public', $users);
        json_response(['ok' => true, 'users' => $list]);
        break;

    case 'admin_save_user':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            json_response(['ok' => false, 'error' => 'Método não permitido.'], 405);
        }
        $admin = require_admin();
        $input = get_json_input();
        $id = trim((string)($input['id'] ?? ''));
        $name = trim((string)($input['name'] ?? ''));
        $phone = normalize_phone((string)($input['phone'] ?? ''));
        $role = ($input['role'] ?? 'student') === 'admin' ? 'admin' : 'student';
        $active = isset($input['active']) ? (bool)$input['active'] : true;
        $password = (string)($input['password'] ?? '');
        $resetFirstAccess = !empty($input['resetFirstAccess']);

        if ($name === '' || strlen($phone) < 10 || strlen($phone) > 11) {
            json_response(['ok' => false, 'error' => 'Informe o nome e um WhatsApp válido com DDD.'], 400);
        }

        $users = read_json_file(USERS_FILE, []);
        foreach ($users as $u) {
            if (($u['id'] ?? '') !== $id && normalize_phone((string)($u['phone'] ?? '')) === $phone) {
                json_response(['ok' => false, 'error' => 'Já existe um usuário com este número de WhatsApp.'], 409);
            }
        }
        if ($id !== '') {
            $found = false;
            foreach ($users as $idx => $u) {
                if (($u['id'] ?? '') === $id) {
                    if ($id === $admin['id'] && !$active) {
                        json_response(['ok' => false, 'error' => 'Você não pode desativar o seu próprio acesso.'], 400);
                    }
                    $users[$idx]['name'] = $name;
                    $users[$idx]['phone'] = $phone;
                    $users[$idx]['role'] = $role;
                    $users[$idx]['active'] = $active;
                    if ($resetFirstAccess) {
                        $users[$idx]['password_hash'] = '';
                        $users[$idx]['needsPasswordSetup'] = true;
                    } elseif ($password !== '') {
                        $users[$idx]['password_hash'] = password_hash($password, PASSWORD_DEFAULT);
                        $users[$idx]['needsPasswordSetup'] = false;
                    }
                    $found = true;
                    break;
                }
            }
            if (!$found) {
                json_response(['ok' => false, 'error' => 'Aluno não encontrado.'], 404);
            }
        } else {
            $needsSetup = ($password === '');
            $users[] = [
                'id' => 'usr_' . bin2hex(random_bytes(6)),
                'name' => $name,
                'phone' => $phone,
                'role' => $role,
                'active' => $active,
                'needsPasswordSetup' => $needsSetup,
                'password_hash' => $needsSetup ? '' : password_hash($password, PASSWORD_DEFAULT),
                'createdAt' => date('c'),
                'progress' => [
                    'completedLessons' => [],
                    'lastLessonId' => '1-0',
                    'calcMeta' => 1600,
                    'calcOutras' => 600,
                    'calcCustom' => []
                ]
            ];
        }
        write_json_file(USERS_FILE, $users);
        json_response(['ok' => true, 'users' => array_map('sanitize_user_public', $users)]);
        break;

    case 'admin_delete_user':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            json_response(['ok' => false, 'error' => 'Método não permitido.'], 405);
        }
        $admin = require_admin();
        $input = get_json_input();
        $id = trim((string)($input['id'] ?? ''));
        if ($id === '' || $id === $admin['id']) {
            json_response(['ok' => false, 'error' => 'Operação inválida.'], 400);
        }
        $users = read_json_file(USERS_FILE, []);
        $filtered = array_values(array_filter($users, function ($u) use ($id) {
            return ($u['id'] ?? '') !== $id;
        }));
        write_json_file(USERS_FILE, $filtered);
        json_response(['ok' => true, 'users' => array_map('sanitize_user_public', $filtered)]);
        break;

    case 'admin_save_content':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            json_response(['ok' => false, 'error' => 'Método não permitido.'], 405);
        }
        require_admin();
        $input = get_json_input();
        if (!isset($input['content']) || !is_array($input['content'])) {
            json_response(['ok' => false, 'error' => 'Payload inválido.'], 400);
        }
        $content = $input['content'];
        if (!write_json_file(CONTENT_FILE, $content)) {
            json_response(['ok' => false, 'error' => 'Erro ao salvar conteúdo.'], 500);
        }
        json_response(['ok' => true, 'content' => $content]);
        break;

    default:
        json_response(['ok' => false, 'error' => 'Ação desconhecida.'], 404);
}
