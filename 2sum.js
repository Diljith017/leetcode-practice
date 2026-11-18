function sum(num,target){
    for(let i=0;i<num.length;i++){
        for(let j=i+1;j<num.length;j++){
            if(num[i]+num[j]==target){
                return [i,j];
            }
        }
    }
}console.log(sum([2,6,5,7],9));



function sum(num,target){
    for(let i=0;i<num.length;i++){
        for(let j=i+1;j<num.length;j++){
            if(num[i]+num[j]==target){
                return [i,j];
            }
        }
    }
}console.log(sum([2,7,3,7,8],9));