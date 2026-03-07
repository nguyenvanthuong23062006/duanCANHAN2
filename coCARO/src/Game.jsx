import { useState } from "react";
import Bang from "./Bang.jsx";
import ktWIN from "./kiemTraWinner.js";
function Game(){
    const [bang,setBang]=useState(Array(9).fill(''));
    const [isNextX,setIsNextX]=useState(true);
    const winner=ktWIN(bang);
    console.log(winner);

    function handleClick(index){
        if(winner) return;
        console.log(bang);
        const mangCopy=[...bang];
        if(winner || mangCopy[index]==='x' ||mangCopy[index]==='o') return;
        mangCopy[index]=isNextX ? "x":"o";
        setBang(mangCopy);
        setIsNextX(!isNextX);
        
    }
    function lamMoi(){
        setBang(Array(9).fill(''));
        setIsNextX(true);
    }
    return(
        <>
        <div className="class_game">
            <Bang cells={bang} onClick={handleClick}
            isX={isNextX}
            wn={winner}></Bang>
            {console.log(winner)}
            {!winner &&`Luot tiep theo la : ${isNextX? "X":"O"}`}
            {<br></br>}
            { winner ? `${isNextX ? "O":"X"} da thang`:""
            }
            {<br></br>}
            <button onClick={lamMoi}>Lam moi</button>
        </div>
        
        </>
    );
}
export default Game;