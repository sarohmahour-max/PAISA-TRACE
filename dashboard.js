const nameForm=document.getElementById("nameForm");
const saveName= document.getElementById("saveName");
const username = document.getElementById("username");

saveName.addEventListener("click",function(){

    const name = nameInput.value.trim();

    if (name !=="") {
        username.textContent =name;
        localStorage.setItem("username",name);

        nameForm.style.display="none";
    }
})
//MONEY SUMMARY

//get saved transactions
let transactions =JSON.parse(localStorage.getItem("transactions")) || [];

//get summary elements
const totalBalance =document.getElementById("totalBalance");
const totalIncome =document.getElementById("totalIncome");
const totalExpense =document.getElementById("totalExpense");
//calculate and display summary
function updateSummary() {
    let income = 0;
    let expense =0;
    transactions.forEach(function(transaction) {
        if(transaction.type==="income") {
            income += transaction.amount;
        }
        else if (transaction.type === "expense"){
            expense += transaction.amount;
        }
    });
    totalIncome.textContent ="$"+income;
    totalExpense.textContent="$"+expense;
    totalBalance.textContent="$"+(income-expense);

}
updateSummary();