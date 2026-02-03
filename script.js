// ================= DATA CONFIG =================
const employees = [
    { username: "somchai", password: "1234", name: "สมชาย", role: "staff" },
    { username: "manager", password: "admin", name: "ผู้จัดการ", role: "manager" }
];

const tables = [1, 2, 3, 4, 5, 6];

const menus = [
    { name: "ก๋วยเตี๋ยวน้ำใส", price: 40, img: "https://www.cpbrandsite.com/contents/images/mixvlb0ekik51xtxfyb1uzumyrejlf32dexfdnfe.png" },
    { name: "ก๋วยเตี๋ยวต้มยำ", price: 45, img: "https://s359.kapook.com/pagebuilder/9fd8b5ef-4f0f-4cd4-aee5-96c4fbc0b994.jpg" },
    { name: "ก๋วยเตี๋ยวน้ำตก", price: 45, img: "https://i.pinimg.com/736x/c5/f5/13/c5f51309ad2fa574fdd2eae1dd5b01c0.jpg" },
    { name: "ก๋วยเตี๋ยวเย็นตาโฟ", price: 50, img: "https://img.kapook.com/u/surauch/movie2/shutterstock_67514674.jpg" }
];

const noodles = ["🍜 เส้นเล็ก", "🍜 เส้นใหญ่", "🍜 หมี่ขาว", "🍜 หมี่เหลือง", "🍜 วุ้นเส้น"];

const toppings = [
    { name: "ลูกชิ้นหมู", price: 10 }, { name: "ลูกชิ้นเนื้อ", price: 10 },
    { name: "หมูหมัก", price: 10 }, { name: "หมูสับ", price: 10 }, { name: "เนื้อเปื่อย", price: 10 },
    { name: "ตับ", price: 10 }, { name: "กากหมู", price: 10 },
    { name: "ลูกชิ้นปลา", price: 15 }, { name: "กุ้ง", price: 15 }, { name: "หมึกกรอบ", price: 15 },
    { name: "เกี๊ยว", price: 15 },
];

const drinks = [
    { name: "ไม่รับน้ำ", price: 0 },
    { name: "💧 น้ำเปล่า", price: 10 },
    { name: "🥤 น้ำอัดลม", price: 20 },
    { name: "☕ โอเลี้ยง/ชาดำ", price: 25 }
];

let currentUser = null;
let currentTable = null;
let orders = [];
let sales = JSON.parse(localStorage.getItem("sales") || "[]");

// ตัวแปรอ้างอิง DOM Elements
const loginUser = document.getElementById("loginUser");
const loginPass = document.getElementById("loginPass");
const welcome = document.getElementById("welcome");
const tableList = document.getElementById("tableList");
const selectedTableNo = document.getElementById("selectedTableNo");
const menuSelect = document.getElementById("menuSelect");
const noodleSelect = document.getElementById("noodleSelect");
const drinkSelect = document.getElementById("drinkSelect");
const toppingList = document.getElementById("toppingList");
const orderList = document.getElementById("orderList");
const totalPrice = document.getElementById("totalPrice");
const statusList = document.getElementById("statusList");
const employeeList = document.getElementById("employeeList");
const summaryResult = document.getElementById("summaryResult");

// ================= FUNCTIONS =================

function showPage(id) {
    document.querySelectorAll(".page").forEach(p => p.style.display = "none");
    document.getElementById(id).style.display = "block";
}

function login() {
    const u = loginUser.value;
    const p = loginPass.value;
    const emp = employees.find(e => e.username === u && e.password === p);
    if (!emp) { alert("Login ไม่ถูกต้อง"); return; }
    currentUser = emp;
    welcome.innerText = `ยินดีต้อนรับคุณ ${emp.name}`;
    showPage("homePage");
}

function logout() {
    currentUser = null;
    loginUser.value = "";
    loginPass.value = "";
    showPage("loginPage");
}

// สร้างปุ่มเลือกโต๊ะ
function renderTables() {
    tableList.innerHTML = "";
    tables.forEach(t => {
        tableList.innerHTML += `<button onclick="selectTable(${t})">โต๊ะ ${t}</button>`;
    });
}

function selectTable(id) {
    currentTable = id;
    selectedTableNo.innerText = id;
    showPage("menuPage");
    updateMenuImg();
}

// Render Options สำหรับเมนูต่างๆ
function initMenuOptions() {
    menuSelect.innerHTML = "";
    menus.forEach((m, i) => menuSelect.innerHTML += `<option value="${i}">${m.name} (เริ่ม ${m.price}฿)</option>`);

    noodleSelect.innerHTML = "";
    noodles.forEach(n => noodleSelect.innerHTML += `<option value="${n}">${n}</option>`);

    drinkSelect.innerHTML = "";
    drinks.forEach((d, i) => drinkSelect.innerHTML += `<option value="${i}">${d.name} ${d.price > 0 ? d.price + '฿' : ''}</option>`);

    toppingList.innerHTML = "";
    toppings.forEach((t, i) => {
        toppingList.innerHTML += `<div><input type="checkbox" class="t-check" value="${i}"> ${t.name}</div>`;
    });
}

function updateMenuImg() {
    const menu = menus[menuSelect.value];
    document.getElementById("currentMenuImg").src = menu.img;
}

function addOrder() {
    const menu = menus[menuSelect.value];
    const size = document.querySelector('input[name="size"]:checked').value;
    const noodle = noodleSelect.value;
    const drink = drinks[drinkSelect.value];

    let basePrice = menu.price;
    if (size === "พิเศษ") basePrice += 10;

    let selectedTops = [];
    let toppingCost = 0;
    document.querySelectorAll('.t-check:checked').forEach(t => {
        selectedTops.push(toppings[t.value].name);
        toppingCost += toppings[t.value].price;
        t.checked = false;
    });

    const noodleName = `${menu.name} ${size} (${noodle}) ${selectedTops.length > 0 ? '+ ' + selectedTops.join(',') : ''}`;
    orders.push({ name: noodleName, price: basePrice + toppingCost });

    if (drink.price > 0) {
        orders.push({ name: drink.name, price: drink.price });
    }

    alert("บันทึกรายการลงตะกร้าแล้ว");
}

function goToPayment() {
    if (orders.length === 0) { alert("กรุณาเลือกอาหารก่อน"); return; }
    orderList.innerHTML = "";
    let total = 0;
    orders.forEach(o => {
        orderList.innerHTML += `<div class="order-item"><span class="price-tag">${o.price}฿</span>${o.name}</div>`;
        total += o.price;
    });
    totalPrice.innerText = total;
    showPage("paymentPage");
}

function pay() {
    const total = orders.reduce((s, o) => s + o.price, 0);
    sales.push({ 
        date: new Date().toLocaleString(), 
        table: currentTable,
        items: [...orders], 
        total: total 
    });
    localStorage.setItem("sales", JSON.stringify(sales));
    orders = [];
    alert("ชำระเงินเรียบร้อย! ขอบคุณที่ใช้บริการ");
    showPage("homePage");
}

function loadEmployees() {
    if (currentUser.role !== "manager") { employeeList.innerText = "สิทธิ์เฉพาะผู้จัดการ"; return; }
    employeeList.innerHTML = employees.map(e => `• ${e.name} (${e.role})`).join("<br>");
}

function loadSummary() {
    if (currentUser.role !== "manager") { summaryResult.innerText = "สิทธิ์เฉพาะผู้จัดการ"; return; }
    let dailyTotal = sales.reduce((s, bill) => s + bill.total, 0);
    summaryResult.innerHTML = `
        <b>ยอดขายรวม: ${dailyTotal} บาท</b><br>
        จำนวนบิลทั้งหมด: ${sales.length} บิล<br>
        -------------------------<br>
        *ข้อมูลล่าสุดเมื่อ: ${new Date().toLocaleTimeString()}
    `;
}

// Initial Setup
renderTables();
initMenuOptions();
statusList.innerHTML = tables.map(t => `โต๊ะ ${t}: <span style="color:green">ว่าง</span>`).join("<br>");
showPage("loginPage");