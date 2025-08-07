// Định nghĩa kiểu dữ liệu Product
interface Product {
  id: string;
  name: string;
  price: number;
  category: {
    id: string;
    name: string;
  };
  discount?: number; 
}

const listProduct: Product[] = [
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
function getFinalPrice(product: Product): number {
  if (product.discount) {
    return product.price * (1 - product.discount / 100);
  }
  return product.price;
}

// Hàm in thông tin sản phẩm
function printProductInfo(product: Product): void {
  const finalPrice = getFinalPrice(product);
  console.log(
    `Sản phẩm: ${product.name} (${product.category.name}) - Giá gốc: ${product.price.toLocaleString()}đ - Giá sau giảm: ${finalPrice.toLocaleString()}đ`
  );
}

// In ra thông tin của tất cả sản phẩm
for (const product of listProduct) {
  printProductInfo(product);
}