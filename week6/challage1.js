
function challenge1(width, height) {
    let rectangleString = '';
    if( width > 0 &&  height > 0){
    for(let i = 0; i < width; i++){
        for(let j = 0; j < height; j++){
            rectangleString += "*";
        }
        rectangleString +="\n";
    }
}
    return rectangleString;
}
console.log(challenge1(5, 3));




