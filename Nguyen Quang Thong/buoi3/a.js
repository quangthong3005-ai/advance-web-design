var man = [
    {
        id: 1,
        name: "Jacket Pro max",
        price: "2,999,999 VNĐ",
        img: "cac-phong-cach-thoi-trang-nam-2_e97783dc-c21f-4515-9f79-ed1660ad2fdd.avif"
    },
    {
        id: 2,
        name: "Jacket China Dog",
        price: "1,999,999 VNĐ",
        img: "DfxBSDG78WJOr0mhF4XNOaSawjpApri3.webp"
    },
    {
        id: 3,
        name: "USA Fashion",
        price: "9,999,999 VNĐ",
        img: "photo-1519085360753-af0119f7cbe7.avif"
    }
];

var women = [
    {
        id: 1,
        name: "Áo trễ vai đen",
        price: "399,000 VNĐ",
        img: "photo-1560087637-bf797bc7796a.avif"
    },
    {
        id: 2,
        name: "Blazer công sở xám",
        price: "1,299,000 VNĐ",
        img: "photo-1573496359142-b8d87734a5a2.avif"
    },
    {
        id: 3,
        name: "Croptop trắng + Jeans rách",
        price: "599,000 VNĐ",
        img: "premium_photo-1675200124904-dfadce24119f.avif"
    }
];


// Được gọi khi trang tải xong (onload)
function listProducts() {
    // Thời trang nam -> lấy id="man"
    for (let i = 0; i <= man.length - 1; i++) {
        var demo = '<div class="col-3 mb-4">';
        demo += '<div class="card">';
        demo += '<img src="' + man[i].img + '" class="card-img-top product-img">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + man[i].name + '</h5>';
        demo += '<p class="card-text product-price">' + man[i].price + '</p>';
        demo += '<a href="#" class="btn btn-primary">Mua ngay</a>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';
        console.log(demo);
        document.getElementById("man").innerHTML += demo;
    }

    // Thời trang nữ -> lấy id="women"
    for (let i = 0; i <= women.length - 1; i++) {
        var demo = '<div class="col-3 mb-4">';
        demo += '<div class="card">';
        demo += '<img src="' + women[i].img + '" class="card-img-top product-img">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + women[i].name + '</h5>';
        demo += '<p class="card-text product-price">' + women[i].price + '</p>';
        demo += '<a href="#" class="btn btn-primary">Mua ngay</a>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';
        console.log(demo);
        document.getElementById("women").innerHTML += demo;
    }
}
