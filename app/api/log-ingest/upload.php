?php
// upload.php - Place this in your PHP server's root
$uploadDir = 'uploads/';
if (!file_exists($uploadDir)) {
mkdir($uploadDir, 0777, true);
}

if ($_FILES['file']['error'] === UPLOAD_ERR_OK) {
$tmp_name = $_FILES['file']['tmp_name'];
$name = basename($_FILES['file']['name']);
move_uploaded_file($tmp_name, "$uploadDir/$name");

// Log the params if needed
$logParams = $_POST['logParams'] ?? '';
file_put_contents("$uploadDir/log.txt", $logParams . PHP_EOL, FILE_APPEND);

echo json_encode(["success" => true]);
} else {
http_response_code(400); // Bad Request
echo json_encode(["success" => false, "error" => "Upload failed"]);
}
?>