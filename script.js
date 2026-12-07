function getComputerChoice(){
    let str
    let num=Math.random();
    if(num<1/3) str="rock"
    else if(num>1/3 && num< 2/3) str="paper"
    else str="scissor"
    return str
}


function getHumanChoice(){
    let str=prompt("your choice")
    return str
} 
let humanScore=0
let computerScore=0
function playRound(humanChoice, computerChoice){
    if(humanChoice==="rock"){
        if(computerChoice==="paper"){ console.log("computer choice- ",computerChoice, " You lose, paper beats rock.");
            computerScore++;
        }
        else if(computerChoice==="scissor"){ console.log("computer choice- ",computerChoice," You won, rock beats scissor.");
            humanScore++;
        }
        else console.log("computer choice- ",computerChoice," Draw")
    }
    else if(humanChoice==="paper"){
        if(computerChoice==="scissor"){ console.log("computer choice- ",computerChoice," You lose, scissor beats paper.");
            computerScore++;
        }
        else if(computerChoice==="rock"){ console.log("computer choice- ",computerChoice," You won, paper beats rock.");
            humanScore++;
        }
        else console.log("computer choice- ",computerChoice," Draw")
    }
    else if(humanChoice==="scissor"){
        if(computerChoice==="rock"){ console.log("computer choice- ",computerChoice," You lose, rock beats scissor.");
            computerScore++;
        }
        else if(computerChoice==="paper"){ console.log("computer choice- ",computerChoice," You won, scissor beats paper.");
            humanScore++;
        }
        else console.log("computer choice- ",computerChoice," Draw")
    }

}
function playGame(){
    for(let i=0; i<5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection)
    }
}
playGame()
console.log("comp score", computerScore)
console.log("human score", humanScore)