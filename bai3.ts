let a: number[] = [1,2,3,2,1];
let k: number = a.length - 1;
for (let i=k ;i >=0 ;i--){
    console.log(a[i]);
}
let m: boolean = true ;
for (let i=0 ; i < k/2 ;i++ ){
    if (a[i]!==a[k-i]) { 
        m = false;
        break };
}
console.log(m);