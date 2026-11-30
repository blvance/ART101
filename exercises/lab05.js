function askNumber(targetNumber) {
    const userNumber = Number(prompt("Guess 1-10?"));

    if (userNumber === targetNumber) {
        $("#output").html("You got it!");
    }
    else {
        $("#output").html("Noooooope");
    }
}

$("#good-button").click(function () {
    askNumber(5);
});
