let a: number [] = [1,4,4,1,8,8,9,8,8,8,4,3];
let k : number = a.length ;
//console.log(k);
for (let i = 0; i < k  ; i++ ) {
    for (let j =i+1 ; j <= k ;j++ ){
        if (a[j] < a[i]) {
            let t: number = a[i];
            a[i] = a[j];
            a[j] = t;
        }
    }
}
let max = 0;
let h:number = 0;
for ( let i = 1;i <= k ; i++) {
    if (a[i]!==a[i-1] && i - h > max) {
        max = i - h ;
    }
    if (a[i]!==a[i-1]) {
        h = i;
        console.log(a[i-1]);
    }
}
console.log(max);
