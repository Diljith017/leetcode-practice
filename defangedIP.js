function ip(def){
    return def.replaceAll(".","[.]");
}console.log(ip("1.1.1.1"));



let a=[1,2,3,4,5];

let ans=a.sort((a,b)=> b-a);
console.log(ans[0]);