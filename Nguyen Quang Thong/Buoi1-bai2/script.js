// Biến đếm số sản phẩm trong giỏ
let count = 0;

// Lấy tất cả nút giỏ hàng trong các thẻ sản phẩm
const buttons = document.querySelectorAll(".card button");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        count = count + 1;
        // Lấy tên sản phẩm nằm cùng thẻ với nút vừa bấm
        const name = button.parentElement.querySelector(".name").textContent;
        alert("Đã thêm: " + name + "\nTrong giỏ có " + count + " sản phẩm");
    });
});
