const nameForm=document.getElementById("nameForm");
const saveName= document.getElementById("saveName");
const username = document.getElementById("username");
const nameInput =document.getElementById("nameInput");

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
// spending analysis  pie-chart

// create an empty object to store total expense category-wise
let expenseCategories ={};
//go through all saved transactions one by one 
transactions.forEach(function(transactions) {
    //check whether the transaction is an expense
    if(transactions.type ==="expense"){
        //check if this expense category already exists
        if(expenseCategories[transactions.category]) {
            // if it exists, add the new amount to its previous total
            expenseCategories[transactions.category] +=Number(transactions.amount);
        }else{
            // if it dosen't exist, create a new category with this amount
            expenseCategories[transactions.category]=Number(transactions.amount);

        }
    }
}
);
// get the canvas element from html where the pie chart will appear
const expenseCanvas = document.getElementById("expenseChart");
// check whether the canvas exists and  chart.js has loaded
if (expenseCanvas && typeof Chart !== "undefined"){
    // create a new pie chart
    new Chart(expenseCanvas,{
        // set the chart type to pie
        type: "pie",
        // provide category names and their total expense amounts
        data: {
            labels: Object.keys(expenseCategories),
            datasets:[{
                data:Object.values(expenseCategories),
                // assign differnt colours to expense categories
                backgroundColor :[
                    "#8b7cf6",
                    "#55c2a3",
                    "#f5b85c",
                    "#e879a9",
                    "#6ca6e8",
                    "#e47c70"
                ],
                // set the thickness and colour of chart borders
                borderWidth:2,
                borderColor:"#20243b"

            }]
        },
        // customize the appearance of the chart
        options: {
            responsive:true,
            //  keep the chart inside its container
            maintainAspectRatio: false,
            plugins:{
                legend:{
                    //display category names below the chart
                    position:"bottom",
                    labels:{
                        color:"#080101",
                        padding:15
                    }

                }
            }

        }
    });
}
