/*
Quick classic 8 ball pool game, made by Taj Luzan made fot the PTR programing summer camp.
Made from 9. aug - 15. aug 2025
Controls of the game are simple: Press the left mouse button to hit the white ball.
More complexed controls are 1, 2, 3, 4 and 5 witch are used to set the power of the ball hit (Moč vdarca,).
In case you sink the white ball you can press your 0 key to bring it back to it's starting point and reset all variables it has.
The C key is used to showcase controls
The rules? They are a picture that is inside in the data folder named rules 1 & 2, written in Slovenian AND English.
Considering you want to play pool you should know the rules
Sry for grmmar mistakes.

ENYOJ THE GAME
_______________________________________________________________________________________________________________________________


*/
// Globalne spremenljivke
// Taj Lužan
var canvas, context;
var palica, kontroli;
var board = {lzk: 100, dzk: 200, lsk: 50, dsk: 50}
var protation = 0;
var sebelapremika = false;
var py = 0, px = 0, luknje, moc = 3, holeDist;

//definiranje seznama žogic
var balls = [
    { x: 685, y: 360, ontable: true, speed: 0, rotation: 0, color: "white"},

    { x: 965, y: 357, ontable: true, speed: 0, rotation: 0, color: "yellow"},
    { x: 988, y: 335, ontable: true, speed: 0, rotation: 0, color: "yellow"},
    { x: 1016, y: 390, ontable: true, speed: 0, rotation: 0, color: "yellow"},
    { x: 1040, y: 300, ontable: true, speed: 0, rotation: 0, color: "yellow"},
    { x: 1042, y: 366, ontable: true, speed: 0, rotation: 0, color: "yellow"},
    { x: 1069, y: 346, ontable: true, speed: 0, rotation: 0, color: "yellow"},
    { x: 1073, y: 406, ontable: true, speed: 0, rotation: 0, color: "yellow"},

    { x: 1013, y: 353, ontable: true, speed: 0, rotation: 0, color: "black"},

    { x: 990, y: 375, ontable: true, speed: 0, rotation: 0, color: "red"},
    { x: 1010, y: 313, ontable: true, speed: 0, rotation: 0, color: "red"},
    { x: 1042, y: 334, ontable: true, speed: 0, rotation: 0, color: "red"},
    { x: 1045, y: 396, ontable: true, speed: 0, rotation: 0, color: "red"},
    { x: 1068, y: 284, ontable: true, speed: 0, rotation: 0, color: "red"},
    { x: 1068, y: 315, ontable: true, speed: 0, rotation: 0, color: "red"},
    { x: 1069, y: 377, ontable: true, speed: 0, rotation: 0, color: "red"},
];
luknje = [
        {x: 500, y: 200},
        {x: 850, y: 200},
        {x: 1200, y: 200},
        {x: 500, y: 550},
        {x: 850, y: 550},
        {x: 1200, y: 550},
    ];


function coli() {
    for (var i = 0; i < balls.length; i++) {
        for (var j = 0; j < balls.length; j++){
            if (i == j) continue;

            var dist = Math.sqrt(Math.pow(balls[i].x - balls[j].x, 2) + (Math.pow(balls[i].y - balls[j].y, 2)));
            if (dist < 30) {
                var avgSpeed = ((balls[i].speed + balls[j].speed) / 2);
                balls[i].rotation = Math.atan2(balls[i].x - balls[j].x, balls[i].y - balls[j].y );
                balls[i].speed = avgSpeed;
                balls[j].rotation = balls[i].rotation + Math.PI;
                balls[j].speed = avgSpeed;
                    

            }
        }
    }
}
function debugBele() {
    balls[0].x = 685;
    balls[0].y = 360;
    balls[0].speed = 0;
    balls[0].ontable = true;
    balls[0].rotation = 0;
}


function main() {
    // Zacetek programa
    // Najdemo canvas in si ga shranimo v globalno spremenljivko
    canvas = document.getElementById("canvas");
    context = canvas.getContext("2d");

    palica = document.createElement("img");
    palica.src = "data/Legendary.png";

   // kontroli = document.createElement("img");
   // palica.src= "data/Controls.png";
    //drawImageRotated(context, kontroli, 50, 50, kontroli.width, kontroli.height, 1);

    tick();
}





  
function tick() {
    // Funkcija tick se poklice veckrat na sekundo
    update(); // najprej izracunajmo novo stanje igre
    draw(); // potem pa stanje izrisimo na canvas
    requestAnimationFrame(tick);
}

function update() {
    coli();
    

    
    // Logiko sprogramirajte tukaj

    
    protation = Math.atan2(mouse.x - balls[0].x, mouse.y - balls[0].y);//izračuna kot med palico in žogico z PI
    var dist = mouse.pressed ? 170 : 190;
    px = balls[0].x + Math.sin(protation) * dist;
    py = balls[0].y + Math.cos(protation) * dist;

    //bordercontroll
    for (var i = 0; i < balls.length; i++) {
        if (balls[i].y < 185) {
            balls[i].rotation = (balls[i].rotation + Math.PI / 4);
        } else if (balls[i].y > 535) {
            balls[i].rotation = (balls[i].rotation + Math.PI / 4);
        } else if (balls[i].x < 485) {
        balls[i].rotation = (balls[i].rotation + Math.PI / 4); 
        } else if (balls[i].x > 1185) {
            balls[i].rotation = (balls[i].rotation + Math.PI / 4);
        }
    }

    //holecontroll 
    
   for (var i = 0; i < balls.length; i++) {
    
        for (var j = 0; j < luknje.length; j++) { 
            holeDist = Math.sqrt(Math.pow(balls[i].x - luknje[j].x, 2) + (Math.pow(balls[i].y - luknje[j].y, 2)));
            if (holeDist < 20) {
                balls[i].ontable = false;
                balls[i].x = 0;
                balls[i].y = 0;

            }
        }
        
    }

    /*
    balls[0].rotation += 0.25;

    if (keyboard["a"]) {
        balls[0].x -= 5;
    } else if (keyboard["d"]) {
        balls[0].x += 5;
    }
        */

    // Funkcija razbijanje žogice s palico
    window.addEventListener('keydown', (event) => {
        if (event.key === '1') {
            moc = 1;
        } else if (event.key === '2') {
            moc = 2;
        } else if (event.key === '3') {
            moc = 3;
        } else if (event.key === '4') {
            moc = 4;
        } else if (event.key === '5') {
            moc = 5;
        } else if (event.key === '0') {
            debugBele();
        }
    })

    if (mouse.pressed  == true && sebelapremika == false) {
        balls[0].rotation = protation + Math.PI;
        sebelapremika = true;
        if (moc == 1) {
            balls[0].speed = 5;
        } else if (moc == 2) {
            balls[0].speed = 10;
        } else if (moc == 3) {   // vredno omembe, 3 oziroma speed 20 'klasičen' ne premocen ne prešibek strel
            balls[0].speed = 20;
        } else if (moc == 4) {
            balls[0].speed = 30;
        } else if (moc == 5) {
            balls[0].speed = 40;
        }
    }
    if (balls[0].speed <= 0.1) {
        sebelapremika = false;

    }

    //if (sebelapremika == true) {
    for (var i = 0; i < balls.length; i++) {
        balls[i].x += Math.sin(balls[i].rotation) * balls[i].speed;
        balls[i].y += Math.cos(balls[i].rotation) * balls[i].speed;
        balls[i].speed = balls[i].speed - 0.01;
        if (balls[i].speed < 0) {
            balls[i].speed = 0;
        }

    }
    //}

    
}

// protation = Math.atan2(mouse.x - balls[0].x, mouse.y - balls[0].y);




/*
        var iscol =((Math.sqrt(Math.pow(balls[i].x - balls[0].x) + (Math.pow(balls[i].y - balls[0].y)))) / 2 ); 
        if (iscol > 15) {
            balls[i].speed = balls[0].speed - 1;
            balls[i].rotation = Math.atan2(balls[i].x - balls[0].x, balls[i].y - balls[0].y );
            balls[i].x = balls[i].x + Math.sin(balls[i].rotation) * balls[i].speed;
            balls[i].y = balls[i].y + Math.sin(balls[i].rotation) * balls[i].speed;
            balls[i].speed = balls[i].speed - 0.2;

        


        } 

}
*/









function draw() {
    
    // Risanje sprogramirajte tukaj

    // Narisemo ozadje
    context.fillStyle = "#CCEEFF";
    context.fillRect(0,0,canvas.width,canvas.height);

   /* // Narisemo krog
    context.beginPath();
    context.fillStyle = "orange";
    context.ellipse(200, 200, 100, 100, 0, 0, 2*Math.PI);
    context.fill();
    */
    
    //risanje notranjega dela boarda
    context.fillStyle="green";
    context.fillRect(500, 200, 700, 350);

    //risanje robov boarda
    context.fillStyle="#7d290c";
    context.fillRect(500, 165, 700, 35);//zgornja
    context.fillRect(465, 165, 35, 400);//leva
    context.fillRect(465, 550, 750, 35);//spodnja
    context.fillRect(1200, 165, 35, 420);//desna

    //risanje 'lukenj'
    
    for (var i = 0; i < luknje.length; i++) {
      context.beginPath(); // risanje vseh lukenj
    context.fillStyle = "black";
    context.ellipse(luknje[i].x, luknje[i].y, 20, 20, 0, 0, 2*Math.PI);
    context.fill();
    context.ellipse  
    };
    
    


    

   /* var rumenezogice = [ena = , dve = {dvax, dvay}, tri = {trix, triy}, stiri = {stirix, stiriy}, pet = {petx, pety}, sest = {sestx, sesty}, sedem = {sedemx, sedemy}];
    var rdecezogice = [devet = {devetx, devety}, deset = {desetx, desety}, enajst = {enajstx, enajsty}, dvanajst = {dvanajstx, dvanajsty}, trinajst = {trinajstx, trinajsty}, stirnajst = {stirnajstx, stirnajsty}, petnajst = {petnajstx, petnajsty}];
*/
    
/*
        context.beginPath();//bela žogica
        context.fillStyle = "white";
        context.ellipse(balls[0].x, balls[0].y, 15, 15, 0, 0, 2*Math.PI);
        context.fill();

        var cx = 1013, cy = 353;
        context.beginPath();//crna žogica
        context.fillStyle = "black";
        context.ellipse(cx, cy, 15, 15, 0, 0, 2*Math.PI);
        context.fill();
        //risanje rumenih žogic z for stavkov, po vrsti 
        for (var i = 0; i < balls.length; i++) {
            if (balls[i].ontable == true) {
                context.beginPath();
                context.fillStyle = "yellow";
                context.ellipse(balls[i].x, balls[i].y, 15, 15, 0, 0, 2*Math.PI);
                context.fill();
            }
        }

        //risanje rdecih žogic z for stavkov, po vrsti 
        for (var i = 0; i < redballs.length; i++) {
            if (redballs[i].ontable == true) {
                context.beginPath();
                context.fillStyle = "red";
                context.ellipse(redballs[i].x, redballs[i].y, 15, 15, 0, 0, 2*Math.PI);
                context.fill();
            }
        }
*/

    //risanje vseh žogic z for stavkov, po vrsti 
    for (var i = 0; i < balls.length; i++) {
        if (balls[i].ontable == true) {
            context.beginPath();
            context.fillStyle = balls[i].color;
            context.ellipse(balls[i].x, balls[i].y, 15, 15, 0, 0, 2*Math.PI);
            context.fill();
        }
    }

    // Risanje likov
    
    if (sebelapremika == false) {
        drawImageRotated(context, palica, (px - 155), (py -10), palica.width, palica.height, - protation + Math.PI/2);
    }
   // drawImageRotated(context, boomerang, balls[0].x, balls[0].y, boomerang.width, boomerang.height, balls[0].rotation);
  // drawImageRotated(context, kontroli, 0, 0, kontroli.width, kontroli.height, 1);


   context.fillStyle = "black";
   context.font = "50px Arial";
   // context.fillText("protation " + protation, 20, 50);
   context.fillText("Moc vdarca " + moc, 20, 100);
   //context.fillText()
}
