const clientSocket = io();
let roomName;

document.querySelector(".join-room-par").style.display = "none";
document.querySelector("#join-room").style.display = "block";
document.querySelector(".team-code-par").style.display = "none";
document.getElementById("btn_two_player").style.display = "block";

document.getElementById("btn_two_player").addEventListener("click" , ()=>{

    let str1 = "abcdefgh";
    let str2 = "ACEGIKMN";
    let str3 = "NGFCAIEK";
    let str4 = "123456";
    let str5 = "7890XY";

    let random = Math.floor(Math.random()*6);
    roomName = str1[random]+str2[random]+str3[random]+str4[random]+str5[random];
    document.querySelector(".team-code-par").style.display = "block";
    document.querySelector(".team-code h3").textContent = str1[random]+str2[random]+str3[random]+str4[random]+str5[random];

    document.getElementById("btn_two_player").style.display = "none";

});

document.querySelector("#join-room").addEventListener("click" , ()=>{
    document.querySelector(".join-room-par").style.display = "block";
    document.querySelector("#join-room").style.display = "none";
    document.getElementById("btn_two_player").style.display = "none";

})

document.getElementById("btn-join-room").addEventListener("click" , ()=>{

    let room = document.querySelector(".room-Code").value;
    localStorage.setItem("room_name" , room);
    document.querySelector(".room-Code").value = "";
    document.querySelector(".team-code-par").style.display = "none";
    location.href = "/twoPlayer";
    

})

document.getElementById("btn_play_computer").addEventListener("click" , ()=>{

    location.href = "/computer";

});