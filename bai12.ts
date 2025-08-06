function dequy(k:number [], t : number , p : number ,gt : number   ) : number {
    if (t>p) return -1;
    let mid : number = Math.trunc((t+p)/2);
    if (gt===k[mid]) return mid;
    else if (gt>k[mid]) return dequy(k,mid+1,p,gt);
    else return dequy(k,t,mid-1,gt);
}
let a : number [] = [1,2,5,7,8] ;
let tg:number = 9;
let ex : boolean =false;
let l:number = 0 , r :number =a.length - 1 ,m : number = Math.trunc(a.length / 2);
while (l <= r){
    m = Math.trunc((l+r)/2);
    if (tg===a[m]) {
        ex = true;
        break;
    }
    else if (tg>a[m]){
        l = m + 1 ; 
        console.log(l + " " + m + " " + r);
    }
    else {
        r = m - 1;
        console.log(l + " " + m + " " + r);
    }
}
//if (ex===true) console.log(m);
//else console.log(-1);
console.log(dequy(a,0,a.length-1,7));