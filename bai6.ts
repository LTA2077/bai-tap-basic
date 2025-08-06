let s1 : string = "hello" ;
let s2 : string ="";
for (let i=0 ; i< s1.length ;i++ ) s2=s1[i]+s2;
console.log(s2);
let s3 : string = "level";
let d : boolean = true ;
for (let i = 0;i < s3.length / 2 ;i++) 
    if (s3[i]!==s3[s3.length-i-1]) d=false ;
console.log(s3 + " is " + d);