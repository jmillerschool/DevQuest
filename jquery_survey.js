// **************************THIS IS FOR SURVEY ****************************************
// make sure that the html elements are loaded before running the script
$(document).ready(function() 
{
    // add an event listener to the form submission for when the value is changed
    $("#sat").change(function()
    {
        // check if the value of the select element is 2 or 1
        if ($(this).val() == "2"|| $(this).val() == "1")
        {
            // show the follow-up question with a slide down animation if the value is 2 or 1
            $("#followUp").slideDown();
        }
        else
        {
            // hide the follow-up question with a slide up animation if the value is not 2 or 1
            $("#followUp").slideUp();
        }       
    });

    // count how many char the user has typed in the textarea 
    $("#comments").on("input", function()
    {
        // var to store the current length of the textarea value
        let maxLength = 250;

        // var to track the current length of the textarea value
        let currChar = $(this).val().length;

        // update the character count display
        $("#charCount").text(`${currChar}/${maxLength}`);
    });
})