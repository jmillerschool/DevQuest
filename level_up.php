<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>DevQuest | Level Up</title>

        <!-- links to css and js -->
        <script src="level_up.js" defer></script>
        <link rel="stylesheet" href="style.css">
    </head>

    <body>
        <header>           
             <!--link for my nav  -->
            <?php include "devquest_nav.php"; ?>   

            <h1>DEVQUEST</h1>
        </header>

        <main>
            <!-- div to hold game stats -->
            <div id="gameStats">

                <!-- div to hold score placement -->
                <div id="divScore">Score: 0</div>

                <!-- div for timer -->
                <div id="divTimer"></div>

                <!-- div to hold xp earned -->
                <div id="divXP">XP: 0</div>

            </div>
            
            <p>
                Welcome to DevQuest! Learn programming concepts, practice your skills,
                and complete challenges to earn XP.
            </p>

            <h2>Please choose a skill to sharpen</h2>

            <div id="btnTopic">
                <!-- buttons for game -->
                <button id = "btnJavaScript" onclick="jsStart()">Javascript</button>
                <button id = "btnHTML" onclick="htmlStart()">HTML</button>        
                <button id = "btnCSS" onclick="cssStart()">CSS</button>
            </div>

            <div id="btnDifficulty">
                <button id="btnEasy">Easy</button>
                <button id="btnMedium">Medium</button>
                <button id="btnHard">Hard</button>
            </div>
            
            <!-- div to hold question placement -->
            <div id = "divQuestion"></div>

            <!-- div to hold answer box -->
            <div id = "divAnswers"></div>         
         
            <!-- button for submit button -->
            <button id = "btnSubmit" onclick="submitStart()">Submit</button>        
            
        </main>
    </body>
</html>