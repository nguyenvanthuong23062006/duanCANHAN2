import Cell from "./Cell";
import "./BangStyle.css"

function Bang(prop){
    // console.log(prop.wn);
    return(
        <>
        <div className="bang_9o">
           {prop.cells.map((item,index)=>(
            <Cell key={index} value={item} onClick={()=>prop.onClick(index)}
            isX={prop.isX} wn={prop.wn}
            ></Cell>
           ))}
           
        </div>
        </>
    );
}
export default Bang;