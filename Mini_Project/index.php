<?php
// Database connection
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "ecommerce";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Fetch products from the database
$sql = "SELECT * FROM Products ORDER BY created_at DESC LIMIT 20";
$result = $conn->query($sql);
?>

<!DOCTYPE html>
<html>
<head>
    <title>Home - E-commerce</title>
    <style>
        .product-list { display: flex; flex-wrap: wrap; }
        .product { margin: 10px; border: 1px solid #ccc; padding: 10px; width: 200px; }
        .product img { width: 100%; height: auto; }
    </style>
</head>
<body>
    <h1>Welcome to Our Store</h1>
    <div class="product-list">
        <?php
        if ($result->num_rows > 0) {
            while ($row = $result->fetch_assoc()) {
                echo '<div class="product">';
                echo '<img src="uploads/' . htmlspecialchars($row["image_path"]) . '" alt="' . htmlspecialchars($row["name"]) . '">';
                echo '<h2>' . htmlspecialchars($row["name"]) . '</h2>';
                echo '<p>' . htmlspecialchars($row["description"]) . '</p>';
                echo '<p>Price: $' . htmlspecialchars($row["price"]) . '</p>';
                echo '<p>Stock: ' . htmlspecialchars($row["stock_quantity"]) . ' available</p>';
                echo '</div>';
            }
        } else {
            echo "No products found.";
        }
		
        ?>
		
		
    </div>
	<button type="Submit">Add to cart</button>
</body>
</html>

<?php
$conn->close();
?>
