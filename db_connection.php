<?php

// Database login information
$db_username = "root";
$db_password = "";
$db_servername = "localhost";

// Your new DevQuest database
$db_name = "devquest";

// MySQL port used by XAMPP
$db_port = 3307;

// Create the database connection
$db_conn = mysqli_connect(
    $db_servername,
    $db_username,
    $db_password,
    $db_name,
    $db_port
);

// Check whether the connection worked
if (!$db_conn) 
    {
       echo "db connection problem";
    }
else
    {
        //echo "db connection successful";
    }
?>