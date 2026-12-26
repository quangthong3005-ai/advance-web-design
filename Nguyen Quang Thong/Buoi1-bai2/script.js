let count = 0;

const buttons = document.querySelectorAll(".card button");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        count = count + 1;
        const name = button.parentElement.querySelector(".name").textContent;
        alert("Đã thêm: " + name + "\nTrong giỏ có " + count + " sản phẩm");
    });
});
