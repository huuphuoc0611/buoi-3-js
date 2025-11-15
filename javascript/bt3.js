let canNang = prompt("nhập cân nặng: "),
  chieuCao = prompt("nhập chiều cao: ");
const BMI = canNang / (chieuCao * chieuCao);
console.log("cân nặng: ", canNang, "chiều cao: ", chieuCao);
if (BMI < 18.5) {
  console.log("phân loại gầy");
} else if (BMI >= 25) {
  console.log("phân loại Béo");
} else {
  console.log("phân loại bình thường");
}
