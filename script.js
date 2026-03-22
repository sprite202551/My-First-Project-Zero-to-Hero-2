let currentMoney = 100;

function addMoney() {
  currentMoney = currentMoney + 20;
  document.getElementById("money").textContent = currentMoney 
}

document.getElementById('addMoney').addEventListener('click', addMoney);