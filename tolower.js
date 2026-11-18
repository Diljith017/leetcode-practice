function lower(s){

    let ans=[];

    for(let i=0;i<s.length;i++){
        ans.push(s[i].toLowerCase());
    };
    return ans.join("");
}
console.log(lower("Hello"));