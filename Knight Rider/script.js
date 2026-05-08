let position = 0;
let direction = 1; 
let interval;

function moveLights() {

    let lights = $(".box");

    lights.css("background-color", "white");
    lights.eq(position).css("background-color", "red");

    lights.eq(position - 1).css("background-color", "#ff6666");
    lights.eq(position - 2).css("background-color", "#ff9999");

    position += direction;

    if (position === lights.length - 1) {
        direction = -1;
    }

    if (position === 0) {
        direction = 1;
    }
}

$("#btn-start").on("click", function () {

    if (!interval) {
        interval = setInterval(moveLights, 100);

        $("#audio")[0].play();
    }

});

$("#btn-stop").on("click", function () {

    clearInterval(interval);
    interval = null;

    $("#audio")[0].pause();

});