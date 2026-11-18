function as(a,b){
    return a+b;
}console.log(as(-10,4));



concatinate
let num1=[1,2,3];

let con=[...num1,...num1];
console.log(con);


let cel=36.50;

let temp=[cel+273.15,cel*1.80+32.00];
console.log(temp);



function temp(cel){
    return([cel+273.15,cel*1.80+32.00]);
}console.log(temp(36.50));