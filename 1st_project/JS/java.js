let div = document.getElementsByClassName("all")[1];
let input = document.getElementsByClassName("input")[0];
let btn = document.getElementsByClassName("btn")[0];
let h1 = document.getElementById("head");

input.addEventListener("click", () => {
  if (input.value === "") {
    div.innerHTML = `<h1 class = "head">Enter a Valid Number!<h1>`;
    return;
  }

  fetch("https://api.imgflip.com/get_memes")
    .then((response) => response.json())
    .then((data) => {
      h1.innerHTML = `Enter a Number from 0 to ${data.data.memes.length - 1}`;
      if (!isNaN(+input.value) && +input.value < data.data.memes.length) {
        div.innerHTML = `<h1 class = "head">
        ${data.data.memes[+input.value].name}<h1>
        <img src = "${data.data.memes[+input.value].url}" 
        width = "${data.data.memes[+input.value].width}px" 
        height = "${data.data.memes[+input.value].height}px">
        `;
      } else {
        div.innerHTML = `<h1 class = "head">Enter a Valid Number!<h1>`;
      }
    });
});

btn.addEventListener("click", () => {
  if (input.value === "") {
    div.innerHTML = `<h1 class = "head">Enter a Valid Number!<h1>`;
    return;
  }

  fetch("https://api.imgflip.com/get_memes")
    .then((response) => response.json())
    .then((data) => {
      h1.innerHTML = `Enter a Number from 0 to ${data.data.memes.length - 1}`;
      if (!isNaN(+input.value) && +input.value < data.data.memes.length) {
        div.innerHTML = `<h1 class = "head">
        ${data.data.memes[+input.value].name}<h1>
        <img src = "${data.data.memes[+input.value].url}" 
        width = "${data.data.memes[+input.value].width}px" 
        height = "${data.data.memes[+input.value].height}px">
        `;
      } else {
        div.innerHTML = `<h1 class = "head">Enter a Valid Number!<h1>`;
      }
    });
});
