<?php
    // build a 2 dimensianal array that will be converted to JSON format
    $data = 
    [
        ["player" =>"Franky", "gamesPlayed" => 5, "totalScore" => 410, "totalXP" => 850, "level" => 3],
        ["player" =>"Anna", "gamesPlayed" => 8, "totalScore" => 670, "totalXP" => 1200, "level" => 5],
        ["player" =>"Kim", "gamesPlayed" => 3, "totalScore" => 250, "totalXP" => 500, "level" => 2],       
    ];

    // set the header to json format - this is so the browser can treat the file properly
    header("Content-Type: application/json");

    // convert the two d array i built into json formatted data 
    echo json_encode($data);

?>