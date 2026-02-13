$(document).ready(() => {
  $("#pagepiling").pagepiling();

  $("#play-music").click(() => {
    const audio = document.querySelector("audio");
    audio.play();
  });
});
