let year = prompt("nhập năm vào: ");
let isLeapYear = false;
if (year > 0) {
    
    if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) {
        isLeapYear = true;
    }
    if (isLeapYear) {
        console.log(`Năm ${year} là NĂM NHUẬN.`);
    } else {
        console.log(`Năm ${year} KHÔNG phải là năm nhuận.`);
    }
} else {
    console.log("Lỗi: Năm nhập vào phải là một số nguyên dương.");
}