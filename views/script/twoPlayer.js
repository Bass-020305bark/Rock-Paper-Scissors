const clientSocket = io();

let select = document.querySelector(".selectChoice");

let arr = ["rock", "paper", "scissors", "spock", "lizard"];

var score = 0;
var scores = document.querySelectorAll('.score');

var p2Score = 0;

document.querySelector(".view").style.display = "none";

document.querySelector(".select").style.display = "block";

document.querySelector(".loading-par").style.display = "none";

document.querySelector(".btnRestart").style.display = "none";

document.getElementById("wait").style.display = "block";

document.querySelector(".quit").style.display = "none";

var player2Value = "";
var yourValue = "";

clientSocket.on("player2-value" , (p1_value)=>{
        player2Value = p1_value;
})


clientSocket.on("roomFull" , ()=>{
    location.href = "/";
    alert("Room full");
})

clientSocket.on("Ready-to-validate" , ()=>{
    
    let secondValue = player2Value.split("/")[2].split(".")[0];
    let yourImage = "./images/"+yourValue+".svg";


    let rock = ["scissors","lizard"];
    let paper = ["rock" , "spock"];
    let scissors = ["paper" , "lizard"];
    let lizard = ["paper" , "spock"];
    let spock = ["scissors" , "rock"];

    let img1 = document.getElementById("img1");
    img1.className = yourValue;
    img1.setAttribute("src", yourImage);

    let img2 = document.getElementById("img2");
    img2.className = secondValue;
    img2.setAttribute("src", player2Value);

    if(yourValue == secondValue){
        document.querySelector(".result").textContent = "Match Die 🙃";
    }
    else if(yourValue == "rock" && rock.indexOf(secondValue)!=-1){
        score++;
        document.querySelector(".result").textContent = "You Win 🎉 ";
    }
    else if(yourValue == "rock" && rock.indexOf(secondValue)==-1){
        p2Score++;
        document.querySelector(".result").textContent = "Player 2 Win 👎 ";
    }
    else if(yourValue == "paper" && paper.indexOf(secondValue)!=-1){
        score++;
        document.querySelector(".result").textContent = "You Win 🎉 ";
    }
    else if(yourValue == "paper" && paper.indexOf(secondValue)==-1){
        p2Score++;
        document.querySelector(".result").textContent = "Player 2 Win 👎 ";
    }
    else if(yourValue == "scissors" && scissors.indexOf(secondValue)!=-1){
        score++;
        document.querySelector(".result").textContent = "You Win 🎉 ";
    }
    else if(yourValue == "scissors" && scissors.indexOf(secondValue)==-1){
        p2Score++;
        document.querySelector(".result").textContent = "Player 2 Win 👎 ";
    }
    else if(yourValue == "lizard" && lizard.indexOf(secondValue)!=-1){
        score++;
        document.querySelector(".result").textContent = "You Win 🎉 ";
    }
    else if(yourValue == "lizard" && lizard.indexOf(secondValue)==-1){
        p2Score++;
        document.querySelector(".result").textContent = "Player 2 Win 👎 ";
    }
    else if(yourValue == "spock" && spock.indexOf(secondValue)!=-1){
        score++;
        document.querySelector(".result").textContent = "You Win 🎉 ";
    }
    else if(yourValue == "spock" && spock.indexOf(secondValue)==-1){
        p2Score++;
        document.querySelector(".result").textContent = "Player 2 Win 👎 ";
    }

    document.querySelector(".view").style.display = "block";

    document.querySelector(".select").style.display = "none";

    document.querySelector(".loading-par").style.display = "none";



    console.log(score,p2Score);

    scores[0].textContent = score;
    scores[1].textContent = p2Score;

    if (p2Score < 5 && score < 5) {
        setTimeout(view, 4000);
    }
    if (p2Score == 5) {

        document.querySelector(".btnRestart").style.display = "block";
        document.getElementById("wait").style.display = "none";
        document.querySelector(".quit").style.display = "block";

        document.querySelector(".view").style.display = "block";
        document.querySelector(".select").style.display = "none";
        document.querySelector(".view .image").style.display = "none";
        document.querySelector(".result").textContent = "Player 2 Win 👎 ";
    }
    if (score == 5) {

        document.querySelector(".btnRestart").style.display = "block";
        document.getElementById("wait").style.display = "none";
        document.querySelector(".quit").style.display = "block";

        document.querySelector(".view").style.display = "block";
        document.querySelector(".select").style.display = "none";
        document.querySelector(".view .image").style.display = "none";
        document.querySelector(".result").textContent = "You Win 🎉 ";
    }

})

function view() {
    document.querySelector(".view").style.display = "none";
    document.querySelector(".select").style.display = "block";
}

let room = localStorage.getItem("room_name");
clientSocket.emit("join-room" , room);


select.addEventListener("click", async(e) => {
    if (e.target.tagName == "IMG") {

        let computerChoice = Math.floor(Math.random() * 5);
        let p1_value;

        if (e.target.className == "rock") {

            p1_value = "./images/rock.svg";

            yourValue = "rock";

            let roomName = localStorage.getItem("room_name");

            clientSocket.emit("player1-value" , {p1_value , roomName});

            document.querySelector(".view").style.display = "none";

            document.querySelector(".select").style.display = "none";

            document.querySelector(".loading-par").style.display = "block";

            
        }
        if (e.target.className == "paper") {

            p1_value = "./images/paper.svg";

            yourValue = "paper";

            let roomName = localStorage.getItem("room_name");

            clientSocket.emit("player1-value" , {p1_value , roomName});

            document.querySelector(".view").style.display = "none";

            document.querySelector(".select").style.display = "none";

            document.querySelector(".loading-par").style.display = "block";
           
        }
        if (e.target.className == "scissors") {

            p1_value = "./images/scissors.svg";

            yourValue = "scissors";

            let roomName = localStorage.getItem("room_name");

            clientSocket.emit("player1-value" , {p1_value , roomName});

            document.querySelector(".view").style.display = "none";

            document.querySelector(".select").style.display = "none";

            document.querySelector(".loading-par").style.display = "block";

        }
        if (e.target.className == "lizard") {

            p1_value = "./images/lizard.svg";

            yourValue = "lizard";

            let roomName = localStorage.getItem("room_name");

            clientSocket.emit("player1-value" , {p1_value , roomName});

            document.querySelector(".view").style.display = "none";

            document.querySelector(".select").style.display = "none";

            document.querySelector(".loading-par").style.display = "block";

        }
        if (e.target.className == "spock") {

            p1_value = "./images/spock.svg";

            yourValue = "spock";

            let roomName = localStorage.getItem("room_name");

            clientSocket.emit("player1-value" , {p1_value , roomName});

            document.querySelector(".view").style.display = "none";

            document.querySelector(".select").style.display = "none";

            document.querySelector(".loading-par").style.display = "block";

        }
    }

});

document.querySelector(".btnRestart").addEventListener("click", () => {
    location.reload();
})
document.querySelector(".quit").addEventListener("click", () => {
    location.href = "/";
})
