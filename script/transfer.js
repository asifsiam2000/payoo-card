

document.getElementById('user-btn').addEventListener('click', function () {
    const user_account = getValueFrom('user-number');
    if (user_account.length != 11) {
        alert("Invalid User Account Number !!");
        return;
    }
    // transfer amount
    const amount = getValueFrom('user-amount');

    // current amount this account 
    const current_amount = getBalance();

    if (Number(amount) > Number(current_amount)) {
        alert("This amount can't transfer ");
        return;
    }
    else if (Number(amount) < 0) {
        alert("Invalid amount ??");
        return;
    }

    const pin = getValueFrom('user-pin');
    if (pin !== '1234') {
        alert("Invalid pin ??");
        return;
    }
    else {
        setBalance(Number(current_amount) - Number(amount));
        // 1 - history-container ke nia ashbo
        const history = document.getElementById('history-container');
        // 2 - new div creat korbo 
        const newHistory = document.createElement('div');
        // 3 - new div a innerHtml add korbo
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">
            Amount ${amount}$ transfer Successfully to account NO. ${user_account} at ${new Date()}
        </div>
        `;
        // 4 - history-container e newdiv append korbo 
        history.append(newHistory);
    }
});