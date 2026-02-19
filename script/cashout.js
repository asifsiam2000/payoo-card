document.getElementById('cashout-btn').addEventListener('click', function () {
    // accout number 
    const accountNumber = getValueFrom('cashout-number');
    
    // account varifecation 
    if (accountNumber.length != 11 || accountNumber !== '01851517634') {
        alert("Invalid Account Number"); 
        return;
    }

    
    // amar account er taka 
    
    const balance = getBalance();
    
    // ami uthabe koto taka 
    const amount = getValueFrom('cashout-amount');

    // taka tular por account er taka 
    const new_balance = balance - Number(amount);
    
    if (new_balance < 0) {
        alert("Invaild Amount");
        return;
    }
    
    // amar account pin number 
    const pin = getValueFrom('cashout-pin');
    

    if (pin === '1234') {
        alert("Cash Out Succesfull");

        setBalance(new_balance);
        const history = document.getElementById('history-container');
        const newHistory = document.createElement('div');
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">
            Cash Out Successfully ${amount}$ at ${new Date()}
        </div>
        `;
        history.append(newHistory);
    }
    else {
        alert("Invaid Pin");
        return;
    }
})