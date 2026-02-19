document.getElementById('add-money-btn').addEventListener('click', function () {
    // bank select and test 
    const bankAccount = getValueFrom('add-money-bank');
    if (bankAccount === 'Select bank') {
        alert("Please Select Bank");
        return;
    }
    // account number 
    const accountNo = getValueFrom('add-money-number');
    if (accountNo.length != 11 || accountNo !== '01851517634') {
        alert("Invalid Account Number!!");
        return;
    }
    // added amount 
    const amount = getValueFrom('add-money-amount');
    if (Number(amount) <= 0) {
        alert("NOT ADDED THIS AMOUNT...");
        return;
    }
    const balance = getBalance();
    const newBalance = balance + Number(amount);

    // pin chack
    const pin = getValueFrom('add-money-pin');
    if (pin === '1234') {
        // alert("Amount is Added Your Account Successfully");
        alert(`Amount is Added Successfully from 
            ${bankAccount}
             at ${new Date()}`);
        setBalance(newBalance);
        
        
        // 1 - history-container ke nia ashbo
        const history = document.getElementById('history-container');
        // 2 - new div creat korbo 
        const newHistory = document.createElement('div');
        // 3 - new div a innerHtml add korbo
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">
            Amount is Added Successfully from ${bankAccount} at ${new Date()}
        </div>
        `;
        // 4 - history-container e newdiv append korbo 
        history.append(newHistory);
    }
    else {
        alert("Invalid Pin??");
        return;
    }
})