function gcd(a,b){
    while(b!==0){
        let remainder=a%b;
        a=b;
        b=remainder;
    }
    return a;
};

function find(num){
    let large=Math.max(...num);
    let small=Math.min(...num);

    return gcd(large,small);
};
console.log(find([2,5,6,9,10]));