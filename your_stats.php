<?php

// Include the database connection
require_once "db_connection.php";

// SQL statement to retrieve all player information
$sql = "SELECT player_id, player_name, score, xp FROM quiz_results";

// Run query
$result = mysqli_query($db_conn, $sql);

// Convert the query results into an array
$arrPlayers = mysqli_fetch_all($result, MYSQLI_ASSOC);
?>

<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>DevQuest | Your Stats</title>
        <!-- links to css -->
        <link rel="stylesheet" href="style.css">

        <!-- link to jquery -->
        <script src="https://code.jquery.com/jquery-4.1.0.min.js"></script>

        <!-- link to js -->
        <script src="your_stats.js" defer></script>
    </head>

    <body>
        <header> 
            <!--link for my nav  -->
            <?php include "devquest_nav.php"; ?>   

            <h1>DEVQUEST</h1>
        </header>

        <main>
            <h2>Your Stats</h2>

            <p>
                Welcome to DevQuest! Here you can view your stats and progress.
            </p>

            <!-- set up the leaderboard div -->
            <div id = leaderboard>
                <h3>Leaderboard</h3>
                
                <!-- set up the unordered list for stats  -->
                <ul id = "ulStats"></ul>
            </div>    
            
            <!-- set up the new player info  -->
            <h2>Add a New Player</h2>

            <!-- create the form for the player to fill out  -->
            <form action="add_player.php" method="post" id="frmAdd" name="frmAdd">

                <label for="player_name">Player Name:</label>
                <input type="text" id="player_name" name="player_name" required>

                <input type="submit" value="Submit Score">
            </form>

            <!-- MySQL Database Records -->
            <section class="mysql-records">

                <h2>MySQL Database - Player Records</h2>

                <p>These records are retrieved directly from the DevQuest MySQL database.</p>

                <!-- Start of my table for MYSQL -->
                <table class="mysql-table">

                    <!-- thead is a table head  -->
                    <thead>
                        <!-- tr is table row -->
                        <tr>
                            <!-- th is table header -->
                            <th>Player ID</th>
                            <th>Player Name</th>
                            <th>Score</th>
                            <th>XP</th>
                        </tr>
                    </thead>

                    <!-- tbody is the table body -->
                    <tbody>

                        <?php foreach ($arrPlayers as $player) { ?>
                            <!-- tr is table row -->
                            <tr>
                                <!-- td is the table data  -->
                                <!-- useing <php> here to display the data that comes from mysql database not what is in the html -->
                                <td><?php echo $player["player_id"]; ?></td>
                                <td><?php echo htmlspecialchars($player["player_name"]); ?></td>
                                <td><?php echo $player["score"]; ?></td>
                                <td><?php echo $player["xp"]; ?></td>
                            </tr>
                        <?php } ?>
                    </tbody>
                </table>
            </section>
        </main>        
    </body>
</html>