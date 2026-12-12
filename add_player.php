<?php

// Connect to the DevQuest database
require_once "db_connection.php";

// Get the player's name from the form
$player_name = $_POST["player_name"];

// SQL statement to add the new player
$sql = "INSERT INTO quiz_results (player_name) VALUES (?)";

// Prepare the SQL statement
$stmt = mysqli_prepare($db_conn, $sql);

// Connect the player's name to the SQL statement
mysqli_stmt_bind_param($stmt, "s", $player_name);

// Run the SQL statement
if (mysqli_stmt_execute($stmt))
{
    // Return to the Your Stats page
    header("Location: your_stats.php");
    exit;
}
else
{
    echo "Error adding player: " . mysqli_error($db_conn);
}

// Close the statement and database connection
mysqli_stmt_close($stmt);
mysqli_close($db_conn);

?>