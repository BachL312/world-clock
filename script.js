const zones = [
"Asia/Ho_Chi_Minh",
"Asia/Yangon",
"Asia/Seoul",
"Asia/Tokyo",
"Asia/Singapore",
"Asia/Kuala_Lumpur"
];

function updateClock(){

    const cards = document.querySelectorAll(".clock-card");

    cards.forEach((card,index)=>{

        const zone = zones[index];
        const now = new Date();

        const time = now.toLocaleTimeString("en-US",{timeZone:zone});

        card.querySelector(".digital").innerText = time;

        drawAnalog(card.querySelector("canvas"), zone);

    });

}

function drawAnalog(canvas, zone){

    const ctx = canvas.getContext("2d");
    const radius = canvas.width / 2;

    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.translate(radius, radius);

    const now = new Date().toLocaleString("en-US",{timeZone:zone});
    const date = new Date(now);

    const sec = date.getSeconds();
    const min = date.getMinutes();
    const hr = date.getHours();

    ctx.beginPath();
    ctx.arc(0,0,radius-5,0,Math.PI*2);
    ctx.strokeStyle="#4f6bdc";
    ctx.lineWidth=4;
    ctx.stroke();

    drawNumbers(ctx, radius);

    drawHand(ctx,(hr%12)*Math.PI/6 + (min*Math.PI/(6*60)),40,6);
    drawHand(ctx,min*Math.PI/30,55,4);
    drawHand(ctx,sec*Math.PI/30,65,2,"red");
}

function drawNumbers(ctx, radius){

    ctx.font = "16px Arial";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";

    for(let num=1; num<=12; num++){

        let ang = num * Math.PI / 6;

        ctx.rotate(ang);
        ctx.translate(0, -radius + 20);
        ctx.rotate(-ang);

        ctx.fillText(num.toString(),0,0);

        ctx.rotate(ang);
        ctx.translate(0, radius - 20);
        ctx.rotate(-ang);
    }

}
function drawHand(ctx,pos,length,width,color="black"){

    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.lineCap = "round";

    ctx.rotate(pos);
    ctx.moveTo(0,0);
    ctx.lineTo(0,-length);
    ctx.stroke();
    ctx.rotate(-pos);

}

setInterval(updateClock,1000);

updateClock();

document.getElementById("modeSelect").addEventListener("change",function(){

    const mode = this.value;

    document.querySelectorAll(".clock-card").forEach(card => {

        const digital = card.querySelector(".digital");
        const analog = card.querySelector("canvas");

        if(mode === "digital"){
            digital.style.display = "block";
            analog.style.display = "none";
        }
        else if(mode === "analog"){
            digital.style.display = "none";
            analog.style.display = "block";
        }
        else{
            digital.style.display = "block";
            analog.style.display = "block";
        }

    });

});
