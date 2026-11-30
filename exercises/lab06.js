let following = false;

$("#creature").click(function () {
  $(this).toggleClass("transformed");
  $("#status").text("The creature changed shape.");
});

$("#creature").hover(
  function () {
    $("#thought").stop(true, true).slideDown(300);
    $("#status").text("The creature revealed a thought.");
  },
  function () {
    $("#thought").stop(true, true).slideUp(300);
    $("#status").text("The thought disappeared.");
  }
);

$(document).keydown(function (event) {
  if (event.key === " " || event.code === "Space") {
    event.preventDefault();

    following = !following;
    $("#creature").toggleClass("following");

    if (following === true) {
      $("#status").text("The creature is following your cursor.");
    } else {
      $("#status").text("The creature stopped following you.");
    }
  }
});

$(document).mousemove(function (event) {
  if (following === true) {
    const $scene = $("#scene");
    const sceneOffset = $scene.offset();
    const creatureSize = $("#creature").outerWidth();
    const borderLeft = parseFloat($scene.css("border-left-width"));
    const borderTop = parseFloat($scene.css("border-top-width"));
    const maxLeft = $scene.innerWidth() - creatureSize;
    const maxTop = $scene.innerHeight() - creatureSize;
    const left = event.pageX - sceneOffset.left - borderLeft - creatureSize / 2;
    const top = event.pageY - sceneOffset.top - borderTop - creatureSize / 2;

    $("#creature").css({
      left: Math.max(0, Math.min(left, maxLeft)),
      top: Math.max(0, Math.min(top, maxTop))
    });
  }
});
