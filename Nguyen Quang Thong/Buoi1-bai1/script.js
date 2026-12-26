const buttons = document.querySelectorAll(".product button");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        alert("Đã thêm sản phẩm vào giỏ hàng!");
    });
});
