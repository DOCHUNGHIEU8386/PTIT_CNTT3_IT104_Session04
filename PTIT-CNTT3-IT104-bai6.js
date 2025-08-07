// Khởi tạo danh sách sản phẩm
var listProduct = [
    {
        id: "P001",
        name: "Áo thun",
        price: 200000,
        category: {
            id: "C01",
            name: "Thời trang"
        },
        discount: 10
    },
    {
        id: "P002",
        name: "Tai nghe Bluetooth",
        price: 500000,
        category: {
            id: "C02",
            name: "Phụ kiện"
        }
    },
    {
        id: "P003",
        name: "Giày thể thao",
        price: 1200000,
        category: {
            id: "C01",
            name: "Thời trang"
        },
        discount: 20
    }
];
// Hàm tính giá sau giảm (nếu có)
function getFinalPrice(product) {
    if (product.discount) {
        return product.price * (1 - product.discount / 100);
    }
    return product.price;
}
// Hàm in thông tin sản phẩm
function printProductInfo(product) {
    var finalPrice = getFinalPrice(product);
    console.log("S\u1EA3n ph\u1EA9m: ".concat(product.name, " (").concat(product.category.name, ") - Gi\u00E1 g\u1ED1c: ").concat(product.price.toLocaleString(), "\u0111 - Gi\u00E1 sau gi\u1EA3m: ").concat(finalPrice.toLocaleString(), "\u0111"));
}
// In ra thông tin của tất cả sản phẩm
for (var _i = 0, listProduct_1 = listProduct; _i < listProduct_1.length; _i++) {
    var product = listProduct_1[_i];
    printProductInfo(product);
}