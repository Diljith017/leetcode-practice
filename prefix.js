function prefix(srcs){
    let prefix = srcs[0];

    for(let i=1;i<srcs.length;i++){

        while(!srcs[i].startsWith(prefix)){
            prefix=prefix.slice(0,-1);
    }
}
return prefix;
}
console.log(prefix(["flower","flow","flight"]));