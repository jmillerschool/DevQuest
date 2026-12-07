<!-- button menu -->
<button id="btnMenu">&#9776; Menu</button>

<nav id= "navLinks">
    <ul>
        <li><a href="index.php">Home</a></li>
        <li><a href="level_up.php">Level Up</a></li>
        <li><a href="your_stats.php">Your Stats</a></li>
        <li><a href="behind_code.php">Behind the Code</a></li>
        <li><a href="jquery_survey.php">Survey</a></li>
    </ul>
</nav>

<script>
    // Wait for the DOM to be fully loaded before executing the script
    document.addEventListener("DOMContentLoaded", function() 
    {
        // Get references to the menu button and navigation links
        let btnMenu = document.getElementById("btnMenu");
        let navLinks = document.getElementById("navLinks");

        // Add a click event listener to the menu button
        btnMenu.addEventListener("click", function() 
        {
            // Toggle the "show" class on the navigation links to show/hide them        
            navLinks.classList.toggle("show");
        });
    });
</script>