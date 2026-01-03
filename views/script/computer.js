let select = document.querySelector(".selectChoice");

let arr = ["./images/rock", "./images/paper", "./images/scissors", "./images/spock", "./images/lizard"];

let score = 0;

let scores = document.querySelectorAll('.score');

let computerScore = 0;

document.querySelector(".view").style.display = "none";

document.querySelector(".select").style.display = "block";

document.querySelector(".btnRestart").style.display = "none";

document.getElementById("wait").style.display = "block";

document.querySelector(".quit").style.display = "none";

select.addEventListener("click", (e) => {
    if (e.target.tagName == "IMG") {
        document.querySelector(".view").style.display = "block";

        document.querySelector(".select").style.display = "none";

        let computerChoice = Math.floor(Math.random() * 5);


        if (e.target.className == "rock") {

            let img1 = document.getElementById("img1");
            img1.className = "rock";
            img1.setAttribute("src", "./images/rock.svg")

            console.log(img1.getAttribute("src"));
            let img2 = document.getElementById("img2");
            img2.className = arr[computerChoice].split("/")[2];
            img2.setAttribute("src", arr[computerChoice] + ".svg");

            if (arr[computerChoice].split("/")[2] == "scissors" || arr[computerChoice].split("/")[2] == "lizard") {
                score++;
                document.querySelector(".result").textContent = "You Win 🎉 ";
            }
            else if (arr[computerChoice].split("/")[2] == "rock") {
                score += 0;
                computerScore += 0;
                document.querySelector(".result").textContent = "Match Die 🙃";
            }
            else {
                computerScore += 1;
                document.querySelector(".result").textContent = "Computer Win 💻";
            }
        }
        if (e.target.className == "paper") {

            let img1 = document.getElementById("img1");
            img1.className = "paper";
            img1.setAttribute("src", "./images/paper.svg")

            console.log(img1.getAttribute("src"));
            let img2 = document.getElementById("img2");
            img2.className = arr[computerChoice].split("/")[2];
            img2.setAttribute("src", arr[computerChoice] + ".svg");

            if (arr[computerChoice].split("/")[2] == "rock" || arr[computerChoice].split("/")[2] == "spock") {
                score++;
                document.querySelector(".result").textContent = "You Win 🎉 ";
            }
            else if (arr[computerChoice].split("/")[2] == "paper") {
                score += 0;
                computerScore += 0;
                document.querySelector(".result").textContent = "Match Die 🙃";
            }
            else {
                computerScore += 1;
                document.querySelector(".result").textContent = "Computer Win 💻";
            }
        }
        if (e.target.className == "scissors") {

            let img1 = document.getElementById("img1");
            img1.className = "scissors";
            img1.setAttribute("src", "./images/scissors.svg")

            console.log(img1.getAttribute("src"));
            let img2 = document.getElementById("img2");
            img2.className = arr[computerChoice].split("/")[2];
            img2.setAttribute("src", arr[computerChoice] + ".svg");

            if (arr[computerChoice].split("/")[2] == "paper" || arr[computerChoice].split("/")[2] == "lizard") {
                score++;
                document.querySelector(".result").textContent = "You Win 🎉";
            }
            else if (arr[computerChoice].split("/")[2] == "scissors") {
                score += 0;
                computerScore += 0;
                document.querySelector(".result").textContent = "Match Die 🙃";
            }
            else {
                computerScore += 1;
                document.querySelector(".result").textContent = "Computer Win 💻";
            }
        }
        if (e.target.className == "lizard") {

            let img1 = document.getElementById("img1");
            img1.className = "lizard";
            img1.setAttribute("src", "./images/lizard.svg")

            console.log(img1.getAttribute("src"));
            let img2 = document.getElementById("img2");
            img2.className = arr[computerChoice].split("/")[2];
            img2.setAttribute("src", arr[computerChoice] + ".svg");

            if (arr[computerChoice].split("/")[2] == "paper" || arr[computerChoice].split("/")[2] == "spock") {
                score++;
                document.querySelector(".result").textContent = "You Win 🎉 ";
            }
            else if (arr[computerChoice].split("/")[2] == "lizard") {
                score += 0;
                computerScore += 0;
                document.querySelector(".result").textContent = "Match Die 🙃";
            }
            else {
                computerScore += 1;
                document.querySelector(".result").textContent = "Computer Win 💻";
            }
        }
        if (e.target.className == "spock") {

            let img1 = document.getElementById("img1");
            img1.className = "spock";
            img1.setAttribute("src", "./images/spock.svg")

            console.log(img1.getAttribute("src"));
            let img2 = document.getElementById("img2");
            img2.className = arr[computerChoice].split("/")[2];
            img2.setAttribute("src", arr[computerChoice] + ".svg");

            if (arr[computerChoice].split("/")[2] == "scissors" || arr[computerChoice].split("/")[2] == "rock") {
                score++;
                document.querySelector(".result").textContent = "You Win 🎉 ";
            }
            else if (arr[computerChoice].split("/")[2] == "spock") {
                score += 0;
                computerScore += 0;
                document.querySelector(".result").textContent = "Match Die 🙃";
            }
            else {
                computerScore += 1;
                document.querySelector(".result").textContent = "Computer Win 💻";
            }
        }
        scores[0].textContent = score;
        scores[1].textContent = computerScore;

        function view() {
            document.querySelector(".view").style.display = "none";
            document.querySelector(".select").style.display = "block";
        }
        if (computerScore < 5 && score < 5) {
            setTimeout(view, 3000);
        }
        if (computerScore == 5) {

            document.querySelector(".btnRestart").style.display = "block";
            document.getElementById("wait").style.display = "none";
            document.querySelector(".quit").style.display = "block";

            document.querySelector(".view").style.display = "block";
            document.querySelector(".select").style.display = "none";
            document.querySelector(".view .image").style.display = "none";
            document.querySelector(".result").textContent = "Computer Win 💻";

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
    }

});

document.querySelector(".btnRestart").addEventListener("click", () => {
    location.reload();
})

document.querySelector(".quit").addEventListener("click", () => {
    location.href = "/";
})