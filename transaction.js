const transactionForm=document.getElementById('transactionForm');
const transactionContainer=document.getElementById("transactions");
//get saved transactions

let transactions = JSON.parse(localStorage.getItem("transactions"))||[];
// DISPAY TRANSACTIONS
function displayTransaction() {
    transactionContainer.innerHTML="";

    transactions.forEach(function(transaction,index) 
    { 
        const transactionItem= document.createElement("div");
        transactionItem.classList.add("transaction-item");
        transactionItem.innerHTML=
        `<h3>${transaction.category}</h3>
        <p>${transaction.description}</p>
        <p>${transaction.Date}</p>
        <p>${transaction.type==="income"?"+": "-"}${transaction.amount}</p>

        <button onclick="deleteTransaction(${index})">Delete</button>`;

        transactionContainer.appendChild(transactionItem);
    });
}
// Add new transaction
transactionForm.addEventListener("Add",
    function(event){
        event.preventDefault();
        const type =document.getElementById("transactionType").value;
        const amount =Number(document.getElementById("amount").value);
        const category=document.getElementById("category").value;
        const Date =Number(document.getElementById("Date").value);
        const description =document.getElementById("description").value;
        const newTransaction ={
            type:type,
            amount:amount,
            category:category,
            Date:Date,
            description:description,
        };
        transactions.push(newTransaction);
        // save transactions
        localStorage.setItem("transactions",JSON.stringify(transactions));
        // update list
        displayTransaction();
        // clear form
        transactionForm.reset();
});
// delete transaction
function deleteTransaction(index) {
    transactions.splice(index,1);
    localStorage.setItem("transactions",JSON.stringify(transactions));
    displayTransaction();
}
// show previously saved transactions
displayTransaction();