<?php
declare(strict_types=1);
abstract class Repo{
    protected $conn; 
    abstract protected function getTable(): string;
    public function __construct()
    {
        $this->conn = mysqli_connect("localhost", "root", "", "procrudsystem");
        if (!$this->conn) die("Connection failed: " . mysqli_connect_error());
    }
    
    public function create(string $name, int $age){
        $table = $this->getTable();
        $stm = $this->conn->prepare("INSERT INTO $table(name, age) VALUES(?, ?)");
        if (!$stm)die("Prepare failed: " . $this->conn->error);
        $stm->bind_param("si", $name, $age);
        return $stm->execute();
    } 
    public function getAll(){
        $table = $this->getTable();
        return $this->conn->query("SELECT * FROM $table")->fetch_all(MYSQLI_ASSOC);
    }
    public function delete(int $id){
        $table = $this->getTable();
        $stm = $this->conn->prepare("DELETE FROM $table WHERE id = ?");
        if (!$stm)die("Prepare failed: " . $this->conn->error);
        $stm->bind_param("i", $id);
        return $stm->execute();
    }
    public function update(int $id, string $name, int $age){
        $table = $this->getTable();
        $stm = $this->conn->prepare("UPDATE $table SET name = ?, age = ? WHERE id = ?");
        if (!$stm)die("Prepare failed: " . $this->conn->error);
        $stm->bind_param("sii", $name, $age, $id);
        return $stm->execute();
    }
    public function search(string $name, int $age){
        $table = $this->getTable();
        $stm = $this->conn->prepare("SELECT * FROM $table WHERE name LIKE ? AND age = ?");
        $nameSearch = "%" . $name . "%";
        $stm->bind_param("si", $nameSearch, $age);
        $stm->execute();
        return $stm->get_result()->fetch_all(MYSQLI_ASSOC);
    }
}
class Table extends Repo{
    protected function getTable(): string {
        return "users"; 
    }
}
?>
