function calculateTip() {
  let bill = document.getElementById("bill").value;
  let tip = document.getElementById("tip").value;

  if (bill === "" || tip === "") {
    alert("Please enter values");
    return;
  }

  let tipAmount = (bill * tip) / 100;
  let total = parseFloat(bill) + tipAmount;

  document.getElementById("tipAmount").innerText = tipAmount.toFixed(2);
  document.getElementById("totalAmount").innerText = total.toFixed(2);
} 