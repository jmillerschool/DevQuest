// **************************THIS IS FOR MY YOUR STATS ****************************************
$(document).ready(function()
{
    // make the AJAX request to get the user's stats from the server
    // ajacx requires jquery 
    $.ajax(
    {
        url: "stats.json",
        method: "GET",
        dataType: "json",

        // runs when the request succeeds
        success: function(data)
        {
            // loop through the data and pass it to a function  
            data.forEach(stats => addStatToUl(stats));
        },
        error: function()
        {
            console.error("Could not load file")
        }       
    });

});

// function to add each player's stats to the unordered list
function addStatToUl(stats)
{
    // create a list item to hold the player's information
    let li = $("<li></li>");

    // add the player's information to the list item
    li.text(stats.player + " | Games: " + stats.gamesPlayed + 
            " | Score: " + stats.totalScore + 
            " | XP: " + stats.totalXP + 
            " | Level: " + stats.level);

    // add the list item to the stats unordered list
    $("#ulStats").append(li);
}
