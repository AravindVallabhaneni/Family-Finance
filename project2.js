let income = 0;
let expense = 0;
let loan = 0;
let paidLoan = 0;
let emiValue = 0;
let goal = 0;
let food = 0;
let rent = 0;
let travel = 0;
let shopping = 0;
let goalTarget = 0;

/* Load saved data */
window.onload = function(){
    if(localStorage.getItem("financeData")){
        let data = JSON.parse(localStorage.getItem("financeData"));
        income = data.income;
        expense = data.expense;
        loan = data.loan;
        paidLoan = data.paidLoan;
        goal = data.goal;
        updateAll();
        updateLoan();
    }
}

/* Save data */
function saveData(){
    localStorage.setItem("financeData", JSON.stringify({
        income, expense, loan, paidLoan, goal
    }));
}

/* Navigation */
function showSection(id){
    document.querySelectorAll(".section").forEach(sec=>{
        sec.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

/* Income */
function addIncome(){
    let val = parseFloat(document.getElementById("incomeInput").value);
    if(val>0){
        income += val;
        updateAll();
    }
}

/* Expense */
function addExpense(){
    let val = parseFloat(document.getElementById("expenseInput").value);
    if(val>0){
        expense += val;
        updateAll();
    }
}

/* EMI Calculator */
function calculateEMI(){
    let P = parseFloat(document.getElementById("emiLoan").value);
    let R = parseFloat(document.getElementById("emiInterest").value)/12/100;
    let N = parseFloat(document.getElementById("emiMonths").value);

    emiValue = (P*R*Math.pow(1+R,N))/(Math.pow(1+R,N)-1);
    document.getElementById("emiResult").innerText = emiValue.toFixed(2);
}

/* Goal */
function setGoal(){
    goal = parseFloat(document.getElementById("goalAmount").value);
    updateAll();
}

/* Loan */
function addLoan(){
    let val = parseFloat(document.getElementById("loanAmount").value);
    if(val>0){
        loan += val;
        updateLoan();
    }
}

function payLoan(){
    let val = parseFloat(document.getElementById("loanPaid").value);
    if(val>0){
        paidLoan += val;
        updateLoan();
    }
}

function updateLoan(){
    let remaining = loan - paidLoan;
    if(remaining<0) remaining=0;

    document.getElementById("totalLoan").innerText = loan;
    document.getElementById("paidLoanDisplay").innerText = paidLoan;
    document.getElementById("remainingLoan").innerText = remaining;
    saveData();
}
function addCategoryExpense() {

    let category = document.getElementById("expenseCategory").value;
    let amount = parseFloat(document.getElementById("categoryAmount").value);

    if(amount > 0){

        if(category === "Food"){
            food += amount;
            document.getElementById("foodTotal").innerText = food;
        }
        else if(category === "Rent"){
            rent += amount;
            document.getElementById("rentTotal").innerText = rent;
        }
        else if(category === "Travel"){
            travel += amount;
            document.getElementById("travelTotal").innerText = travel;
        }
        else if(category === "Shopping"){
            shopping += amount;
            document.getElementById("shoppingTotal").innerText = shopping;
        }

        expense += amount;
        updateAll();
    }
}

/* Update Dashboard */
function updateAll(){

    let balance = income - expense;

    document.getElementById("incomeTotal").innerText = income;
    document.getElementById("expenseTotal").innerText = expense;
    document.getElementById("balance").innerText = balance;

    document.getElementById("recordIncome").innerText = income;
    document.getElementById("recordExpense").innerText = expense;
    document.getElementById("recordSavings").innerText = balance;

    /* ===== Goal Progress ===== */
    if(goalTarget > 0){
        let percent = (balance / goalTarget) * 100;
        if(percent > 100) percent = 100;

        document.getElementById("progressFill").style.width = percent + "%";
        document.getElementById("goalStatus").innerText = balance + " / " + goalTarget;
    }

    /* ===== Financial Health Score ===== */
    let score = 100;

    if(expense > income * 0.7) score -= 20;
    if(balance < 2000) score -= 20;
    if(loan > 0) score -= 10;

    document.getElementById("financialScore").innerText = score;

    if(score >= 80)
        document.getElementById("financialStatus").innerText = "Excellent";
    else if(score >= 50)
        document.getElementById("financialStatus").innerText = "Moderate";
    else
        document.getElementById("financialStatus").innerText = "Risky";

    /* ===== Credit Score Simulation ===== */
    let credit = 750;

    if(score < 80) credit -= 50;
    if(balance < 2000) credit -= 50;
    if(expense > income * 0.8) credit -= 30;

    document.getElementById("creditScore").innerText = credit;

    /* ===== Goal-Based Shopping Lock ===== */
    if(balance >= 3000 && balance >= goalTarget * 0.5){
        document.getElementById("message").innerText = "Unlocked 🛒";
        document.getElementById("links").style.display = "block";
    } else {
        document.getElementById("message").innerText = "Save more to unlock shopping";
        document.getElementById("links").style.display = "none";
    }
}

function resetAllData(){

    let confirmReset = confirm("Are you sure you want to reset all financial data?");

    if(confirmReset){

        /* Reset Variables */
        income = 0;
        expense = 0;
        loan = 0;
        paidLoan = 0;
        emiValue = 0;

        food = 0;
        rent = 0;
        travel = 0;
        shopping = 0;

        goalTarget = 0;

        /* Clear LocalStorage */
        localStorage.removeItem("financeData");

        /* Reset UI */
        updateCategoryDisplay();
        updateLoan();
        updateAll();

        /* Reset Progress Bar */
        document.getElementById("progressFill").style.width = "0%";
        document.getElementById("goalStatus").innerText = "0";

        /* Reset Financial Score */
        document.getElementById("financialScore").innerText = "100";
        document.getElementById("financialStatus").innerText = "Excellent";
        document.getElementById("creditScore").innerText = "750";

        alert("All data has been reset successfully!");
    }
}
