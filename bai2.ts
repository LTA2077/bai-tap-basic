let a: number[] =[2 ,5 ,1 ,8 ]; 
let k: number = a.length;
let sum: number = 0;
for (let i=0;i < k ;i++) {
    sum+=a[i];
}
console.log(sum);
console.log(sum/k);