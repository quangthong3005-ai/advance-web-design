    let S = 0;
    let Sc = 0;
    let Sl = 0;
    function Sum() {
        for (var i = 1; i <=5; i++) {
            S += i;
            if (i%2 == 0) {
                Sc += i;
            } else {
                Sl += i;
            }
        }
        console.log('Tổng các số từ 1 đến 5 là: ' + S);
        console.log('Tổng các số chẵn từ 1 đến 5 là: ' + Sc);
        console.log('Tổng các số lẻ từ 1 đến 5 là: ' + Sl); 
    }
  
Sum();