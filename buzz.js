function buzz(n){
    let ans=[];

    for(i=1;i<=n;i++){
        if(i%3===0 && i%5===0){
            ans.push("buzzword");
        }else if(i%3===0){
            ans.push("buzz");
        }else if(i%5===0){
            ans.push("word");
        }else {
            ans.push(i);
        }
    }

    return ans;

    
}console.log(buzz(15));

