let colors = ["blue","green","yellow","red","orange","purple","black","brown","white"];


function colorflipper() {

  let randomnum = Math.random() * colors.length;
  randomnum = Math.round(randomnum);
  console.log(randomnum);

  let color = colors[randomnum];
  console.log(color);
  let colorname = document.getElementById("colorname");
  let body = document.getElementById("body");
  let bgcolor = document.getElementById("bgcolor");
  colorname = colorname.innerHTML = color;
  body = body.style.backgroundColor = color;
  bgcolor.style.color = color;
}
