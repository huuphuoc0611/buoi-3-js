let so = prompt("nhập số: "); 
if (isNaN(so)) {
    console.log("Lỗi: Đầu vào không phải là một số hợp lệ.");
} else {
    if (so % 2 === 0) {
        console.log(`Số ${so} là: Chẵn`);
    } else {
        console.log(`Số ${so} là: Lẻ`);
    }
}