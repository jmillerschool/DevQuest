<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>DevQuest | Behind the Code</title>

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
            <h2>How DevQuest Works</h2>

            <p>
                DevQuest is an interactive learning game designed to help players practice HTML, CSS, and JavaScript through quizzes.
                Players earn points and XP as they answer questions and improve their programming knowledge.
            </p>

            <h2>Technologies Used</h2>

            <!-- set up the techCards for css -->
            <div id = "techCards">
                <div class="codeCard">
                    <h3>HTML</h3>
                    <p>Creates the structure and content of each page.</p>
                </div>

                <div class="codeCard">
                    <h3>CSS</h3>
                    <p>Controls the appearance, layout, colors, and styling.</p>
                </div>

                <div class="codeCard">
                    <h3>JavaScript</h3>
                    <p>Controls the quiz, answer selection, scoring, and timer.</p>
                </div>

                <div class="codeCard">
                    <h3>jQuery</h3>
                    <p>Helps handle page interactions and retrieve information.</p>
                </div>

                <div class="codeCard">
                    <h3>PHP</h3>
                    <p>Handles server side processing and connects the application to data.</p>
                </div>

                <div class="codeCard">
                    <h3>JSON</h3>
                    <p>Stores quiz questions and allows information to be loaded into JavaScript.</p>
                </div>
            </div>
            
            <h2>My Goal</h2>

            <p>
                My goal with DevQuest is to make learning programming more interactive and enjoyable. Instead of only reading
                about programming concepts players can test their knowledge and learn from their mistakes.
            </p>
        </main>        
    </body>
</html>