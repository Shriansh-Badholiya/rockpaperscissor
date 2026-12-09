const resultdiv=document.createElement("div")
resultdiv.id="results"

document.body.appendChild(resultdiv)
const roundmessage=document.createElement("p")
const roundscore=document.createElement("p")
resultdiv.appendChild(roundmessage)
resultdiv.appendChild(roundscore)

function getComputerChoice(){
    let str
    let num=Math.random();
    if(num<1/3) str="rock"
    else if(num>1/3 && num< 2/3) str="paper"
    else str="scissor"
    return str
}

let humanScore=0
let computerScore=0
function playRound(humanChoice, computerChoice){
    if (humanChoice === "rock") {
    if (computerChoice === "paper") {
      roundmessage.textContent = `computer choice- ${computerChoice}, You lose, paper beats rock.`;
      computerScore++;
    } else if (computerChoice === "scissor") {
      roundmessage.textContent = `computer choice- ${computerChoice}, You won, rock beats scissor.`;
      humanScore++;
    } else {
      roundmessage.textContent = `computer choice- ${computerChoice}, Draw`;
    }
  } else if (humanChoice === "paper") {
    if (computerChoice === "scissor") {
      roundmessage.textContent = `computer choice- ${computerChoice}, You lose, scissor beats paper.`;
      computerScore++;
    } else if (computerChoice === "rock") {
      roundmessage.textContent = `computer choice- ${computerChoice}, You won, paper beats rock.`;
      humanScore++;
    } else {
      roundmessage.textContent = `computer choice- ${computerChoice}, Draw`;
    }
  } else if (humanChoice === "scissor") {
    if (computerChoice === "rock") {
      roundmessage.textContent = `computer choice- ${computerChoice}, You lose, rock beats scissor.`;
      computerScore++;
    } else if (computerChoice === "paper") {
      roundmessage.textContent = `computer choice- ${computerChoice}, You won, scissor beats paper.`;
      humanScore++;
    } else {
      roundmessage.textContent = `computer choice- ${computerChoice}, Draw`;
    }
  }

}

function playGame(){
      
    let btns=document.querySelectorAll("button")
    btns.forEach((btn)=>{
        btn.addEventListener("click", (e)=>{
          if(humanScore===5 || computerScore===5) return;
          let humanSelection=""
          humanSelection=e.target.innerText.toLowerCase();
          const computerSelection = getComputerChoice();
          playRound(humanSelection, computerSelection)
          roundscore.textContent=`computer score- ${computerScore}, human score- ${humanScore}`
          if(computerScore===5){
            roundmessage.innerHTML += "<br><strong>Computer won the game!</strong>"            
          }else if(humanScore===5){
            roundmessage.innerHTML += "<br><strong>Human won the game!</strong>";
          }
        })
      })    
}


playGame()



