<?php
/**
 * PARAMOX PHP Installation Wizard
 * Designed for Hostinger Shared or Business Hosting
 */

error_reporting(E_ALL);
ini_set('display_errors', 1);

$step = isset($_GET['step']) ? (int)$_GET['step'] : 1;
$error = '';
$success = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $step === 2) {
    $db_host = $_POST['db_host'] ?? 'localhost';
    $db_name = $_POST['db_name'] ?? '';
    $db_user = $_POST['db_user'] ?? '';
    $db_pass = $_POST['db_pass'] ?? '';
    $admin_user = $_POST['admin_user'] ?? 'admin';
    $admin_email = $_POST['admin_email'] ?? 'admin@paramox.com';
    $admin_pass = $_POST['admin_pass'] ?? '';

    if (empty($db_name) || empty($db_user) || empty($admin_pass)) {
        $error = 'Please fill out all required fields, including database details and administrator password.';
    } else {
        try {
            // Test connection
            $pdo = new PDO("mysql:host=$db_host", $db_user, $db_pass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4"
            ]);

            // Create database if not exists
            $pdo->exec("CREATE DATABASE IF NOT EXISTS `$db_name` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
            $pdo->exec("USE `$db_name`");

            // Read database.sql schema
            $sql_file = __DIR__ . '/database.sql';
            if (!file_exists($sql_file)) {
                $error = 'The schema file "database.sql" was not found in the root directory. Please upload the file and retry.';
            } else {
                $sql_content = file_get_contents($sql_file);
                
                // Exclude SQL comments and run queries
                $queries = preg_replace('/--.*\n/', '', $sql_content);
                $queries = preg_replace('/\/\*.*?\*\//s', '', $queries);
                $queries = explode(';', $queries);

                foreach ($queries as $q) {
                    $q = trim($q);
                    if (!empty($q)) {
                        $pdo->exec($q);
                    }
                }

                // Update customized Super-admin user details
                $hashed_pass = password_hash($admin_pass, PASSWORD_BCRYPT);
                // Clean existing
                $pdo->exec("DELETE FROM `users` WHERE `username` = 'admin'");
                
                $stmt = $pdo->prepare("INSERT INTO `users` (`username`, `email`, `password`, `role_id`) VALUES (?, ?, ?, 1)");
                $stmt->execute([$admin_user, $admin_email, $hashed_pass]);

                // Generate config.php
                $config_code = "<?php\n" .
                    "// PARAMOX Hostinger Production DB Settings\n" .
                    "define('DB_HOST', " . var_export($db_host, true) . ");\n" .
                    "define('DB_NAME', " . var_export($db_name, true) . ");\n" .
                    "define('DB_USER', " . var_export($db_user, true) . ");\n" .
                    "define('DB_PASS', " . var_export($db_pass, true) . ");\n\n" .
                    "// CORS settings\n" .
                    "header('Access-Control-Allow-Origin: *');\n" .
                    "header('Access-Control-Allow-Headers: Authorization, Content-Type, Accept, X-Requested-With');\n" .
                    "header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');\n\n" .
                    "if (\$_SERVER['REQUEST_METHOD'] === 'OPTIONS') {\n" .
                    "    exit(0);\n" .
                    "}\n";

                file_write_or_force('config.php', $config_code);
                
                $step = 3;
                $success = 'Installation wizard ran successfully!';
            }

        } catch (PDOException $e) {
            $error = 'Database Connection Failed: ' . $e->getMessage() . '. Please verify your Hostinger credentials.';
        }
    }
}

function file_write_or_force($file, $content) {
    file_put_contents(__DIR__ . '/' . $file, $content);
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PARAMOX | Deployment & Installation Wizard</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; background-color: #0b0f19; color: #f3f4f6; }
    </style>
</head>
<body class="flex flex-col min-h-screen justify-center items-center p-4">

    <div class="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <div class="flex items-center gap-3 mb-6">
            <div class="bg-amber-500 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-sm tracking-widest">PARAMOX</div>
            <h1 class="text-xl font-bold tracking-tight text-white">Database Core Installation</h1>
        </div>

        <?php if (!empty($error)): ?>
            <div class="bg-red-950/50 border border-red-800/60 text-red-100 rounded-xl p-4 mb-6 text-sm">
                <strong>Error:</strong> <?php echo htmlspecialchars($error); ?>
            </div>
        <?php endif; ?>

        <?php if ($step === 1): ?>
            <div class="space-y-4">
                <p class="text-slate-400 text-sm leading-relaxed">
                    Welcome to the PARAMOX installation utility. This script automatically provisions your MySQL database tables, registers your unique Super Administrator user credentials, and outputs the production configuration files.
                </p>
                <div class="border-t border-slate-800 my-4 pt-4">
                    <h3 class="text-white font-medium mb-2 text-sm">Pre-Installation Checklist:</h3>
                    <ul class="text-xs text-slate-400 list-disc list-inside space-y-1.5">
                        <li>Hostinger MySQL Database has been created in your hPanel dashboard.</li>
                        <li>Database name, user credentials, and password are at hand.</li>
                        <li>The write permissions are approved in your hosting directory.</li>
                    </ul>
                </div>
                <div class="flex justify-end pt-4">
                    <a href="?step=2" class="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-6 py-2.5 rounded-xl transition duration-150 text-sm">
                        Proceed to Setup
                    </a>
                </div>
            </div>
        <?php elseif ($step === 2): ?>
            <form action="?step=2" method="POST" class="space-y-6">
                <!-- Database settings -->
                <div>
                    <h3 class="text-white text-sm font-semibold mb-4 border-b border-slate-800 pb-1">1. MySQL Database Settings</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-slate-400 text-xs font-semibold mb-2">DB Host</label>
                            <input type="text" name="db_host" value="localhost" required class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:border-amber-500 focus:outline-none">
                            <span class="text-[10px] text-slate-500">Usually 'mysql.hostinger.com' or 'localhost'</span>
                        </div>
                        <div>
                            <label class="block text-slate-400 text-xs font-semibold mb-2">DB Name</label>
                            <input type="text" name="db_name" required placeholder="e.g. u123456_paramox" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:border-amber-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-slate-400 text-xs font-semibold mb-2">DB User</label>
                            <input type="text" name="db_user" required placeholder="e.g. u123456_admin" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:border-amber-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-slate-400 text-xs font-semibold mb-2">DB Password</label>
                            <input type="password" name="db_pass" placeholder="••••••••••••" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:border-amber-500 focus:outline-none">
                        </div>
                    </div>
                </div>

                <!-- Admin settings -->
                <div>
                    <h3 class="text-white text-sm font-semibold mb-4 border-b border-slate-800 pb-1">2. Super Admin Credentials</h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label class="block text-slate-400 text-xs font-semibold mb-2">Admin Username</label>
                            <input type="text" name="admin_user" value="admin" required class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:border-amber-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-slate-400 text-xs font-semibold mb-2">Admin Email</label>
                            <input type="email" name="admin_email" value="admin@paramox.com" required class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:border-amber-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-slate-400 text-xs font-semibold mb-2">Admin Password</label>
                            <input type="password" name="admin_pass" required placeholder="Set portal password" class="w-full bg-slate-950 border border-amber-500/50 rounded-xl px-4 py-2.5 text-white text-sm focus:group-border-amber-500 focus:outline-none">
                        </div>
                    </div>
                </div>

                <div class="flex justify-between items-center pt-4 border-t border-slate-800">
                    <a href="?step=1" class="text-slate-400 hover:text-white text-sm">Cancel</a>
                    <button type="submit" class="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-6 py-2.5 rounded-xl transition duration-150 text-sm">
                        Run Installer
                    </button>
                </div>
            </form>
        <?php elseif ($step === 3): ?>
            <div class="text-center py-6 space-y-4">
                <div class="w-16 h-16 bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">✓</div>
                <h2 class="text-white text-lg font-bold">Installation Succeeded!</h2>
                <p class="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
                    Database tables have been created, mock-free records imported, and <code class="bg-slate-950 text-amber-500 px-1.5 py-0.5 rounded text-xs leading-normal font-mono">config.php</code> generated successfully.
                </p>
                
                <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 text-left max-w-sm mx-auto text-xs space-y-2">
                    <div class="text-slate-400">Database Name: <span class="text-white font-medium"><?php echo htmlspecialchars($db_name); ?></span></div>
                    <div class="text-slate-400">Admin Username: <span class="text-white font-medium"><?php echo htmlspecialchars($admin_user); ?></span></div>
                </div>

                <div class="border-t border-slate-800 mt-6 pt-6">
                    <p class="text-xs text-amber-500/70 mb-4 italic">
                        Security Notice: Highly recommended to delete "install.php" and "database.sql" directories from public_html folders using File Manager or FTP client to secure directory listings.
                    </p>
                    <a href="/" class="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-6 py-2.5 rounded-xl transition duration-150 inline-block text-sm">
                        Go to PARAMOX Website
                    </a>
                </div>
            </div>
        <?php endif; ?>
    </div>

</body>
</html>
