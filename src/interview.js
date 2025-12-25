
function Multiplication(l2, l3) {
    let resulat = 0 ;
    for(let i=0;i<l2.length;i++){
        for(let j=0;j<l3.length;j++){
            resulat = resulat + (l2[i] * l3[j]);
        }

    }
    return resulat;
}

console.log(Multiplication([1,2,3],[4,5,6]));
export default Multiplication;