import "./CellStyle.css";
function Cell(prop){
    return(
        <>
        <div className="game_cell">
            {prop.children}


        </div>
    
        </>
    )
}
export default Cell;