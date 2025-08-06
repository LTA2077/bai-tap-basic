let a:number [] = [100 , 3 , 6 , 2 , 9 , 14 ,7 ] ;
let k : number = a.length;
let max=a[0];
for (let i = 1 ; i < k ; i++){
    if (a[i] > max) max = a[i];
}
console.log(max);