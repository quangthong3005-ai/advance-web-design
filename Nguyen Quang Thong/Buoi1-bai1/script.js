// Lấy tất cả các nút có chữ "ADD TO CART"
const buttons = document.querySelectorAll(".product button");

// Gắn sự kiện click cho từng nút
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        alert("Đã thêm sản phẩm vào giỏ hàng!");
    });
});
