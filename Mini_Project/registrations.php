<?php
// Database connection details
$servername = "localhost";
$username = "root"; // or your username for phpMyAdmin
$password = "";     // or your password for phpMyAdmin
$dbname = "eventdb";

// Create a connection to MySQL
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Check if form data has been submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get form data
    $first_name = $_POST['fName'];
    $last_name = $_POST['lName'];
    $email = $_POST['email'];
    $phone_number = $_POST['phone'];

    // Prepare SQL statement to insert data
    $stmt = $conn->prepare("INSERT INTO registrations (first_name, last_name, email, phone_number) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $first_name, $last_name, $email, $phone_number);

    // Execute the statement and check for success
    if ($stmt->execute()) {
        echo "Registration successful!";
    } else {
        echo "Error: " . $stmt->error;
    }

    // Close the statement and connection
    $stmt->close();
    $conn->close();
}
?>
