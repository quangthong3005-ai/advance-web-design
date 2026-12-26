let a = [3,7,2,8,10];
function sum1(){
    let S = 0;
    let Sc = 0;
    let Sl = 0;
    for (var i = 0; i < a.length; i++) {
        S += a[i];
        if (a[i]%2 == 0) {
            Sc += a[i];
        } else {
            Sl += a[i];
        }
    }
    console.log('Tổng các số trong mảng là: ' + S);
    console.log('Tổng các số chẵn trong mảng là: ' + Sc);
    console.log('Tổng các số lẻ trong mảng là: ' + Sl);
}
sum1();