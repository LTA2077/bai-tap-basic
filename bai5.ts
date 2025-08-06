let a: number []=[1,2,3,4,5];
let sum: number = 7;
let k: number = 3;
let d:boolean =false ;
let n= a.length;
for (let i=0 ;i < n ;i++){

    for (let j=i+1 ;j <= n ;j++ ) {
        if (a[i]+a[j]===sum) {
            console.log(a[i] + " " + a[j]);
            d = true;
            break;
        }
    }
    if (d===true) break;
}
let b : number []=[];
for (let i = k+1 ;i < n ;i++) b.push(a[i]);
for (let i = 0 ;i <=k ;i++) b.push(a[i]);
for (let i = 0;i < b.length ; i++) console.log(b[i]);