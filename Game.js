let userScore=0;
let comScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userSocersPara=document.querySelector("#user-score");
const comSocersPara=document.querySelector("#computer-score");

choices.forEach((choice)=>{
    choice.addEventListener(("click"),()=>{
    console.log("Choies is clicked");
    const userChoice=choice.getAttribute("id");
    playGame(userChoice);
    })
})

const playGame=(userChoice)=>{
    const comChoice=genrateComChoice();

    if(userChoice==comChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoice==="rock"){
            userWin=comChoice==="paper" ?false:true;

        }
        else if(userChoice ==="paper"){
            userWin=comChoice==="scissors"? false:true;
        }
        else{
            userWin =comChoice ==="rock"?false:true;
        }
        showWinner(userWin,userChoice,comChoice);
    }

}

const genrateComChoice=()=>{
    const option=["rock", "paper", "scissors"];
    const randomIndex=Math.floor(Math.random()*3);
    return option[randomIndex];
}

const drawGame=()=>{
    msg.innerText="Game Draw";
    msg.style.backgroundColor="blue";
}

const showWinner=(userWin,userChoice,comChoice)=>{
    if(userWin){
         userScore++;
        userSocersPara.innerText=userScore;
        console.log(userScore);
        msg.innerText=`You win! your ${userChoice} beats ${comChoice}`;
        msg.style.backgroundColor="green";
       
    }
    else{
         comScore++;
         comSocersPara.innerText=comScore;
         msg.innerText=`You lose! ${comChoice} beats your ${userChoice}`;
         msg.style.backgroundColor="red";
        
    }
}