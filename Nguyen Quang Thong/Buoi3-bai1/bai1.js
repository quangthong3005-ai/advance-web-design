function myFunction1() {
var a = document.getElementById('text_1').value;
a = parseInt(a);
var b = document.getElementById('text_2').value; 
if (isNaN(a) || isNaN(b) || a < 0 || a > 10 || b < 0 || b > 10) {
        document.getElementById('result').value = "";
        document.getElementById('display').innerHTML = "Điểm phải là số từ 0 đến 10";
        document.getElementById('display').style.color = "black";
        return;
    }
var c = document.getElementById('select');
var value = c.options[c.selectedIndex].value;
value = parseInt(value);
var k;
switch (value) {
    case 1: 
        k= (a+2*b)/3;
        k= parseFloat(k);
        document.getElementById('result').value = k;
        break;
    case 2:
        k= (2*a+3*b)/5;
        k= parseFloat(k);
        document.getElementById('result').value = k;
        break;
    case 3:
        k= (3*a+4*b)/7;
        k= parseFloat(k);
        document.getElementById('result').value = k;    
        break;
    } 
if (k>=9 && k<=10) {
    document.getElementById('display') .innerHTML = "Học Sinh giỏi";
    document.getElementById('display').style.color = "red";
}
if (k>=7 && k<9) {
    document.getElementById('display') .innerHTML = "Học Sinh khá";
    document.getElementById('display').style.color = "blue";
}
if (k >=5 && k <7) {
    document.getElementById('display') .innerHTML = "Học Sinh trung bình";
    document.getElementById('display').style.color = "yellow";
    }
}
function myFunction2() {
    document.getElementById('text_1').value = "";
    document.getElementById('text_2').value = "";
}