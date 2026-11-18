function avg(...num){
    let ans=[]

    for(let i=0;i<num.length;i++){
        if(num[i]%2===0 && num[i]%3===0){
            ans.push(num[i]);
        }
    }
    let add=ans/num.length;
    return add;
}
console.log(avg(1,2,3,4,5,6,7,8,9,10,11,12,13));





