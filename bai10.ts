/*let j : number = 0 , dem : number =0;
let s : string = "adhbpnsajbfc" ;
let s1 : string = "dc" ;
for (let i=0 ; i < s.length ; i++) {
    if (s[i]===s1[dem]){
        dem++;
    }
}
if (dem !== s1.length) console.log(false);
else console.log(true);*/
/* let s : string = "ab" ;
let s1 : string = "ababcabcabab" ;
let lps: number [] = new Array(s.length).fill(0) ;
lps[0] = 0;
let i : number = 1 , l :number = 0 ;
while (i < s.length){
    if (s[i]===s[l]) {
        l++;
        lps[i] = l ;
        i++;
        
    } else {
        if (l!==0){
            l = lps[l - 1];
        }
        else {
            lps[i] = 0;
            i++;
        }
    }
}
let j : number = 0;
i=0;
while (i < s1.length){
    if (s[j]===s1[i]) {
        i++;
        j++;
        if (j===s.length){
            console.log(i-j);
            j = lps[j-1] ;
        }
    } else {
        if (j!==0){
            j=lps[j-1];
        }
        else i++;
    }
}*/
function xuat(a : String []) : void{
    let s1 : string = "";
    for (let j = 0 ; j < a.length ; j++) s1+=a[j];
    console.log(s1);        
}
function shv( s: string ) : void { 
    let rs : string [] = [] ;
    let a : number [] = new Array(s.length).fill(0);
    function backtrack() : void {
        if (rs.length === s.length){
            xuat(rs);
            return;
        } else {
            for (let i=0; i< s.length ; i++ ){
                if (a[i]===0){
                    rs.push(s[i]);
                    a[i]=1;
                    backtrack();
                    rs.pop();
                    a[i]=0;
                }
            }
        }
    }
    backtrack();
} 
let s : string = "abc";
shv(s);