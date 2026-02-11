// >>>>>>>>>>>>>> Bài 1 <<<<<<<<<<<<

function calculate() {
    const inputVal = document.getElementById("arrayInput").value;
    let a = inputVal.split(',').map(item => parseInt(item.trim())).filter(item => !isNaN(item));

    // n <= 50
    if (a.length > 50) {
        document.getElementById("result").innerHTML = "Số phần tử không được vượt quá 50!";
        return;
    }
    if (a.length === 0) {
        document.getElementById("result").innerHTML = "Vui lòng nhập mảng số hợp lệ!";
        return;
    }

    let sum = 0;
    let count = 0;
    let arrSoLe = [];

    // tìm số lẻ ở vị trí chẵn
    for (let i = 0; i < a.length; i++) {
        if (i % 2 === 0) {
            if (a[i] % 2 !== 0) {
                sum += a[i];
                count++;
                arrSoLe.push(a[i]);
            }
        }
    }
    // hiện thị
    const resultDiv = document.getElementById("result");
    if (count > 0) {
        let average = sum / count;
        resultDiv.innerHTML = `Mảng: [${a}] <br> 
                                       Các số lẻ ở vị trí chẵn: ${arrSoLe.join(", ")} <br>
                                       Trung bình cộng các số lẻ ở vị trí chẵn: ${average}`;
    } else {
        resultDiv.innerHTML = "Không tìm thấy số lẻ nào ở vị trí chẵn.";
    }
}

// >>>>>>>>>>>>>>>>>> Bài 2 <<<<<<<<<<<<<<<<<

function sumUoc(n) {
    let sum = 0;
    for (let i = 1; i <= n / 2; i++) {
        if (n % i === 0) {
            sum += i;
        }
    }
    return sum;
}

function capSoThanThiet(a, b) {
    return sumUoc(a) === b && sumUoc(b) === a;
}

const num1 = 220;
const num2 = 284;

// const num1 = 123;
// const num2 = 456;

if (capSoThanThiet(num1, num2)) {
    console.log(`${num1} và ${num2} là cặp số thân thiết.`);
} else {
    console.log(`${num1} và ${num2} không phải là cặp số thân thiết.`);
}
// >>>>>>>>>>>>>>>>>> Bài 3 <<<<<<<<<<<<<<<<<

let dsSach = [
    { maSo: "10000", tenSach: "Lập trình JS", namXB: 2023, soQuyen: 5, tinhTrang: true },
    { maSo: "20000", tenSach: "Lập trình Java", namXB: 2021, soQuyen: 0, tinhTrang: false }
];


function hienThi() {
    const tbody = document.getElementById('danhSachSach');
    tbody.innerHTML = "";

    dsSach.forEach((sach, index) => {
        const tinhTrangText = sach.tinhTrang ? "Còn sách" : "Đã hết";
        const tinhTrangClass = sach.tinhTrang ? "status-true" : "status-false";

        tbody.innerHTML += `
                <tr>
                    <td>${sach.maSo}</td>
                    <td>${sach.tenSach}</td>
                    <td>${sach.namXB}</td>
                    <td>${sach.soQuyen}</td>
                    <td class="${tinhTrangClass}">${tinhTrangText}</td>
                    <td>
                        <button class="btn-muon" onclick="muonSach(${index})">Mượn (-1)</button>
                        <button class="btn-them" onclick="nhapThem(${index})">Nhập (+1)</button>
                    </td>
                </tr>
            `;
    });
}


function xuLyThemSachMoi() {
    const maSo = document.getElementById('maSo').value;
    const tenSach = document.getElementById('tenSach').value;
    const namXB = document.getElementById('namXB').value;
    const soLuong = parseInt(document.getElementById('soLuong').value);


    const maSoSach = /^[1-5][0-9]{4}$/;
    if (!maSoSach.test(maSo)) {
        alert("Mã số sách không hợp lệ! (Phải có 5 ký tự, bắt đầu bằng số 1-5)");
        return;
    }

    if (!tenSach || namXB.length !== 4 || isNaN(soLuong)) {
        alert("Vui lòng nhập đầy đủ và đúng thông tin!");
        return;
    }

    dsSach.push({
        maSo: maSo,
        tenSach: tenSach,
        namXB: parseInt(namXB),
        soQuyen: soLuong,
        tinhTrang: soLuong > 0
    });

    hienThi();
    // Xóa sau khi thêm
    document.querySelectorAll('input').forEach(i => i.value = "");
}


function muonSach(index) {
    if (dsSach[index].soQuyen > 0) {
        dsSach[index].soQuyen--;
        if (dsSach[index].soQuyen === 0) dsSach[index].tinhTrang = false;
        hienThi();
    } else {
        alert("Sách đã hết, không thể mượn!");
    }
}

function nhapThem(index) {
    dsSach[index].soQuyen++;
    dsSach[index].tinhTrang = true;
    hienThi();
}

hienThi();