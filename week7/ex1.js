

function transformToObjects(listOfNumbers) {

 let result = listOfNumbers.map((number)=>{
        return {val : number};
   });

  return result;
}
console.log(transformToObjects([1, 2, 3, 4, 5]))
