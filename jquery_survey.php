<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Survey</title>

        <!-- links to css -->
        <link rel="stylesheet" href="style.css">

        <!-- Load jQuery first -->
        <script src="https://code.jquery.com/jquery-4.1.0.min.js"></script>

        <!-- Then load your JavaScript -->
        <script src="jquery_survey.js" defer></script>

    </head>

    <body>
        <header>   
            <!--link for my nav  -->
            <?php include "devquest_nav.php"; ?>   

            <h1>DEVQUEST</h1>
        </header>

        <main>                     
            <div class= "survey_container">
                <!-- Survey form -->
                <h2>Survey</h2>
                <p>
                    Welcome please take our survey about your experience with DevQuest. 
                </p>

                <!-- create the form for the survey -->
                <form id="frmSurvey" name="frmSurvey">                    
                    <label for = "sat">Satisfaction Level:</label> 
                    <br>

                    <!-- create a select dropdown for the satisfaction level -->
                    <select id = "sat" name = "sat" required>
                        <option value = "" disabled selected>Select your satisfaction level</option>
                        <option value = "1">1 - Very Dissatisfied</option>
                        <option value = "2">2 - Dissatisfied</option>
                        <option value = "3">3 - Neutral</option>
                        <option value = "4">4 - Satisfied</option>
                        <option value = "5">5 - Very Satisfied</option>
                    </select>

                    <!-- line breaks to separate the elements in the form -->
                    <br>  <br>

                    <!-- Follow-up section will be active by js code -->
                    <div id = "followUp" class = "hidden">
                        <label for = "reason" class= "block">We are very sorry to hear your experience was not satisfactory. Please provide additional feedback and we will use it to improve our services:</label>
                        <br>
                        <textarea id = "reason" name = "reason" rows = "5" cols = "50"></textarea>
                    </div>

                    <!-- line breaks to separate the elements in the form -->
                    <br>  <br>

                    <!-- comments section -->
                    <div>
                        <label for = "comments" class= "block">Comments:</label>
                        <br>
                        <textarea id = "comments" name = "comments" rows = "5" cols = "50"></textarea>
                        <div id = "charCount">0/250 characters</div>
                    </div>

                    <br>
                    <!-- submit button -->                    
                    <div>
                        <button type = "submit">Submit Survey</button>
                    </div>
                </form>
            </div>
        </main>          
    </body>
</html>