const customernameinput = document.querySelector(".customer-name")
const addcustomerbtn = document.querySelector(".add-customer")
let customerlist_ul = document.querySelector(".wainting-list ul")
let served_customer_ul = document.querySelector(".served-customer ul")
let servenextcustomerbtn = document.querySelector(".serve-next-customer")
let arrcustomer = []
let customernumber = 0 // رقم العنصر
//لما اضغط علي زرار اضافه الاسماء
addcustomerbtn.addEventListener("click", function () {
    if (customernameinput.value === "") {
        alert("Please Enter Customer Name");
    }
    else {
        customernumber += 1
        let customer = { number: customernumber, name: customernameinput.value }
        arrcustomer.push(customer)
        customerlist_ul.innerHTML += `
                <li class="list-group-item list-unstyled rounded-2 p-2 ps-3 position-relative">#${customer.number} ${customer.name}</li>
            `
        customernameinput.value = ""
        servenextcustomerbtn.style.display = "block";
    }
    //console.log(arrcustomer)
})
//لما اضغط علي زرار اختيار الاسماء من القائمه 
servenextcustomerbtn.addEventListener("click", function () {

    let nextcustomer = arrcustomer.shift()
    console.log(arrcustomer)
    if (nextcustomer) {
        served_customer_ul.innerHTML = `
                <li class="list-group-item list-unstyled rounded-2 p-2 ps-3 position-relative"><span class="fw-bold">Now Serving:</span>#${nextcustomer.number} ${nextcustomer.name}</li>`
        customerlist_ul.innerHTML = " "
        arrcustomer.forEach(arrcustomer => {
            customerlist_ul.innerHTML += `
                <li class="list-group-item list-unstyled rounded-2 p-2 ps-3 position-relative">#${arrcustomer.number} ${arrcustomer.name}</li>`
        });
    }
    //لو القاتمه فاضيه هيعرض رساله انه مفيش عملاء 
    else {
        served_customer_ul.innerHTML = `
                <li class="list-group-item list-unstyled rounded-2 p-2 ps-3 position-relative">There is no customer in service</li>`
            servenextcustomerbtn.style.display="none";}
});












// const customernameinput = document.querySelector(".customer-name");
// const addcustomerbtn = document.querySelector(".add-customer");
// const customerlist = document.querySelector(".wainting-list");
// let arrcustomer = [];

// addcustomerbtn.addEventListener("click", function() {
//     arrcustomer.push(customernameinput.value);

//     // إنشاء عنصر li جديد لكل اسم
//     const li = document.createElement("li");
//     li.textContent = customernameinput.value;
//     customerlist.appendChild(li);

//     console.log(arrcustomer);
// });
