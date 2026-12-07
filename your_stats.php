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

            <div id = leaderboard>
                <h3>Leaderboard</h3>
                
                <!-- set up the unordered list for stats  -->
                <ul id = "ulStats"></ul>
            </div>            
        </main>
        
    </body>
</html>