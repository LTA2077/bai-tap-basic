//kiem tra so ki tu chuoi giong nhau
/*
function sx(s : string): string {
    let a: string []=[];
    for (let i = 0 ; i < s.length ;i++ ) a[i] = s[i];
    for (let i = 0 ; i < s.length ;i++ )
        for (let j = i+1 ; j <= s.length ;j++ )
            if (a[i] > a[j]){
                let t = a[i];
                a[i] = a[j];
                a[j] = t ;
            }
    let s0="";
    for (let i = 0 ; i < s.length ;i++ ) s0+=a[i];
    return s0;
    
}
let s1 : string = "eabc";
let s2 : string = "acdeb";
if (s1.length !== s2.length) console.log(false);
else if (sx(s1) === sx(s2)) console.log(true);
else console.log(false);*/
//chuoi con khong lap dai nhat
let s : string = "eabcb";
let s1: string = "";
let max : number =0;
let l : number = 0;
let r : number = 1;
while (r < s.length){
    for (let i=l ;i<r ; i++){
        if (s[i]===s[r]){
            l=i+1;
            break;
        }
    }
        if (r-l+1>max) {
            max = r-l+1;
            s1=s.substring(l,r+1);
        }
    r++;
}
console.log(max);
console.log(s1);