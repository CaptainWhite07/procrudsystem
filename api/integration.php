<?php 
header('Content-Type: application/json');
require_once '../backend.php';
$data = json_decode(file_get_contents("php://input"), true);
if (!$data || !isset($data['action'])) {
    echo json_encode(["success" => false, "error" => "No data received"]);
    exit;
}
$table = new Table();
switch($data['action']) {
    case 'create':
        $result = $table->create($data['name'], (int)$data['age']);
        if($result) echo json_encode(["success" => true, "message" => "Record created!"]);
        else echo json_encode(["success" => false, "error" => "Creation failed"]);
        break;

    case 'getAll':
        $result = $table->getAll();
        echo json_encode($result);
        break;

    case 'delete':
        $result = $table->delete((int)$data['id']);
        if($result) echo json_encode(["success" => true, "message" => "Record deleted!"]);
        else echo json_encode(["success" => false, "error" => "Delete failed"]);
        break;

    case 'update':
        $result = $table->update((int)$data['id'], (string)$data['name'], (int)$data['age']);
        if($result) echo json_encode(["success" => true, "message" => "Record updated!"]);
        else echo json_encode(["success" => false, "error" => "Update failed"]);
        break;
    case 'search':
        $result = $table->search((string)$data['name'], (int)$data['age']);
        echo json_encode($result);
        break;
}
?>