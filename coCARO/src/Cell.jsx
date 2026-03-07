import "./CellStyle.css";
function Cell(prop){
    const classWin=prop.wn ? (prop.isX?"o_win":"x_win"):"hh";
    console.log(classWin);
    return(
        <>
        <div className={`game_cell ${prop.value} ${classWin}`} onClick={prop.onClick}>
            {prop.value}


        </div>
    
        </>
    )
}
export default Cell;