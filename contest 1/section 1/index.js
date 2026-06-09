//Question 1
//Sum of elements in multidimensional array
/*let input=[[1,2,3,4], [5,6,7,8], [10,4,2,1], [1], [-10, 8]];
let output=[];
let sum=0;
for(let i=0;i<input.length;i++){
    for(let j=0;j<input[i].length;j++){
        sum+=input[i][j];
    }
    output[i]=sum;
    if(sum<0){
        output[i]=0;
    }
    sum=0;
}
console.log(output)*/

//Question 2:Find the second largest number

/*let input=[10, 25, 8, 99, 67];
for(let i=0;i<input.length;i++){
    for(let j=0;j<input.length-i-1;j++){
        if(input[j]>input[j-1]){
            let temp=input[j];
            input[j]=input[j-1];
            input[j-1]=temp;
        }
    }
}
console.log(input[input.length-1]);*/