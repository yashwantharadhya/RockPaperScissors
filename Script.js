let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScore = document.querySelector("#user-score");
const computerScore = document.querySelector("#Computer-score");


const genComputerChoice = () =>{
  //rock ,paper,scissors
  let options  = ["rock","paper","scissors"]
    const randomindex= Math.floor(Math.random()*3)
    return options[randomindex];
}

const drawGame = () =>{
    console.log("Both selected same it is a draw game ");
    msg.innerText = "Game was Draw  Play again !"
    msg.style.backgroundColor = "#081b31";
}
const showWinner = (userwin,userchoice,computerchoice) =>{
if(userwin){
   userscore++;
   userScore.innerText = userscore;
   msg.innerText = `You win ! ${userchoice} beats ${computerchoice} `;
   msg.style.backgroundColor = "green";
}
else
{
       compscore++;
       computerScore.innerText = compscore;
       msg.innerText = `You Loose! ${computerchoice} beats ${userchoice} `;
       msg.style.backgroundColor = "red";

} 
}
const playGame = (userchoice) =>
{
    console.log("user choice = ",userchoice)
    // Generate computer choice ---> modular
      const computerchoice =genComputerChoice();
      console.log("computer choice = ",computerchoice);
              if(userchoice === computerchoice){
                drawGame();
              } 
              else
                {
                let userwin = true;
                if(userchoice === 'rock')
                {
                    userwin = computerchoice === "paper"?false:true;
                } 
                else if(userchoice === "paper")
                {
                       userwin = computerchoice === "scissors"?false:true;
                }
                else
                {
                    userwin = computerchoice === "rock"?false:true;
                }
                showWinner(userwin ,userchoice,computerchoice);
              }


}

choices.forEach((choice)=>{
   
    choice.addEventListener("click",() =>{
        const userchoice =  choice.getAttribute("id")
        playGame(userchoice);



    });

});