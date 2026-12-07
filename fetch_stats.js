// **************************THIS IS FOR FECTCH PAGE ****************************************

// function to fetch the json data from devquest_stats.php
// fetchs use API
// API Application Programming Interface - a commutnication system that lets two different programs exchange info
async function fetchData() 
{
    // wrap this data in a try/catch for the fetch API 
    try
    {                                        
        // set up a responce var and give the location of the file to the fetch API
        // await pauses this function untill the request or JSON converstion finishes without freezing the rest of the  website
        let response = await fetch("devquest_stats.php");

        // if there was an error 
        if (!response.ok)
        {
            // throw an error with the status of response so we can see and handle the error
            throw new Error(`Error: ${response.status}`);
        }

        // createa var for the resoncse 
        let data = await response.json();

        // send the data to a function to display it on the page
        displayData(data);        
    }
    catch(error)
    {
        // we would log the error on the server or send an email
        console.error("Error with getting the data ", error);
    }
}

// build the function for the display the json data nicely
function displayData(data)
{
    // build a string of html to add to the div on the page and reuse my css tags
    let html =
        "<div id='leaderboard'>" +
            "<h3>Leaderboard</h3>" +
            "<ul id='ulStats'>"
    ;

    // loop through the data and format some html
    for (let i = 0; i < data.length; i++)
    {
        // add each player's information to a list item
        html +=
            "<li>" +
                data[i].player +
                " | Games: " + data[i].gamesPlayed +
                " | Score: " + data[i].totalScore +
                " | XP: " + data[i].totalXP +
                " | Level: " + data[i].level +
            "</li>";
    }

    // close the unordered list and leaderboard div
    html += "</ul>" + "</div>";

    // add the html string to the div on the page
    document.getElementById("divData").innerHTML = html;
}

// add event listener to try to fetch the json data AFTER the HTML elements have loaded
window.addEventListener("DOMContentLoaded", fetchData);
