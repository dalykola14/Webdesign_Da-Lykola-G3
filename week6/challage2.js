function challage2(arr){
    let reverse =[];
    for( let i = arr.length-1; i >= 0; i--){
        reverse.push(arr[i]);
    }
    return reverse;
}
let arr = [14, 15, 16, 20];
console.log(challage2(arr));