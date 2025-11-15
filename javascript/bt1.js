let product = prompt("nhập tên sản phẩm: "),
  price = prompt("nhập giá: ");
quantity = prompt("nhập số lượng");
const DISCOUNT_RATE = 0.1;
const total = price * quantity *(1 -  DISCOUNT_RATE );
console.log("Sản Phẩm; ", price, "Số lượng: ", quantity, "tổng giá: ", total);
