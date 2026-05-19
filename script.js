var pageHeight = 450 * 2;
var pageWidth = 1000 - 100;
var lineSize = 5 + 10; 
var halfLine = lineSize / 1.5; 

var canvas = document.getElementById('creativeCoding');
var ctx = canvas.getContext('2d');

function draw() {
    var canvas = document.getElementById("creativeCoding");
    canvas.width = pageWidth;
    canvas.height = pageHeight;
    var ctx = canvas.getContext("2d");
    // background
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // colored blocks
    ctx.fillStyle = "red";
    ctx.fillRect(0, 0, 300, 200);
    ctx.fillRect(0, 700, 200, 200);
    ctx.fillRect(600, 375, 300, 325);

    ctx.fillStyle = "yellow";
    ctx.fillRect(300, 0, 300, 200);
    ctx.fillRect(750, 200, 150, 175);
    ctx.fillRect(200, 450, 200, 250);
    ctx.fillRect(600, 700, 300, 200);

    ctx.fillStyle = "blue";
    ctx.fillRect(600, 0, 300, 200);
    ctx.fillRect(200, 200, 400, 250);
    ctx.fillRect(200, 700, 400, 200);

    ctx.fillStyle = "white";
    ctx.fillRect(0, 200, 200, 500);
    ctx.fillRect(600, 200, 150, 175);
    ctx.fillRect(400, 450, 200, 250);

    // black grid lines
    ctx.fillStyle = "black";

    ctx.fillRect(300, 0, halfLine, 200);   // vertical line
    ctx.fillRect(200, 200, halfLine, 700);   // vertical line
    ctx.fillRect(600, 0, halfLine, pageHeight);   // vertical line
    ctx.fillRect(750, 200, halfLine, 175);   // vertical line
    ctx.fillRect(400, 450, halfLine, 250);   // vertical line
    ctx.fillRect(0, 200, pageWidth, lineSize);   // horizontal line
    ctx.fillRect(200, 450, 400, lineSize);   // horizontal line
    ctx.fillRect(0, 700, pageWidth, lineSize);   // horizontal line
    ctx.fillRect(600, 375, 300, lineSize);   // horizontal line
  }










