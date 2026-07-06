
functifunction showSurprise() {

    document.getElementById("surpriseMessage").style.display = "block";

    document.getElementById("surpriseBtn").innerHTML = "❤️ You Make My World Beautiful ❤️";

    createHearts();

}

function createHearts(){

    for(let i=0;i<40;i++){

        let heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="💖";

        heart.style.left=Math.random()*100+"vw";

        heart.style.bottom="0px";

        heart.style.animationDuration=(Math.random()*2+3)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },5000);

    }

}on showSurprise() {
    document.getElementById("surpriseMessage").style.display = "block";
    document.getElementById("surpriseBtn").innerHTML = "❤️ I Mean It ❤️";
}
