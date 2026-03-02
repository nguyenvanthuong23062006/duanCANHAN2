import Cell from "./Cell";
import "./BangStyle.css"

function Bang({children}){
    return(
        <>
        <div className="bang_9o">
           {Array(9).fill("x").map((item,index)=>(
            <Cell key={index} value={item}>{item}</Cell>
           ))}
           
        </div>
        </>
    );
}
export default Bang;