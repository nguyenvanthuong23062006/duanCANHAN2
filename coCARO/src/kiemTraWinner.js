function ktWIN(array){
    const listThang=[
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6],
    ];

    for(let i=0;i<listThang.length;i++){
        const [a,b,c]=listThang[i];
        if( (array[a]==='x' && array[a]===array[b] && array[a]===array[c]) || (array[a]==='o' && array[a]===array[b] && array[a]===array[c]) ){
            return true;
        }
    }
    return false;
}
export default ktWIN;