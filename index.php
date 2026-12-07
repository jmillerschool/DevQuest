<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>DevQuest</title>
        
        <!-- links to css -->
        <link rel="stylesheet" href="style.css">
    </head>

    <body>
        <header>
            <!--link for my nav  -->
            <?php include "devquest_nav.php"; ?>   

            <h1>DEVQUEST</h1>
           
        </header>

        <main>
            <h2>Learn • Practice • Master</h2>

            <p>
                Welcome to DevQuest! Learn programming concepts, practice your skills,
                and complete challenges to earn XP.
            </p>

            <div id="btnStart">
                <button id = "btnStartGame" onclick="window.location.href='level_up.php'">Start Game</button>
            </div>
        </main>
        
    </body>
</html>