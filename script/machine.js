console.log("machine added");


// machine id -> input value 
function getValueFrom(id) {
    const input = document.getElementById(id);
    let value;
    if (input.value !== undefined) {
        value = input.value;
    }
    else {
        value = input.innerText;
    }
    return value;
}

// machine -> balance 
function getBalance() {
    const balance_element = document.getElementById('balance');
    const balance = balance_element.innerText;
    console.log(balance);
    return Number(balance);
}
 
// machine -> set Balance 
function setBalance(value) {
    const balance_element = document.getElementById('balance');
    balance_element.innerText = value;
}


// machine id > hide id > show id 
function showOnly(id) {
    const add_monery = document.getElementById('add-money');
    const cash_out = document.getElementById('cashout');
    const history = document.getElementById('history');
    const transfer = document.getElementById('transfer-money');
    // // sobai ke hide kore dew
    add_monery.classList.add('hidden');
    cash_out.classList.add('hidden');
    history.classList.add('hidden');
    transfer.classList.add('hidden');
    // id take show koro 
    document.getElementById(id).classList.remove('hidden');
}