// History array
let historyData = [];

// Load theme on refresh
window.onload = function() {
    let savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        document.querySelector(".theme-toggle").innerText = "☀️";
    }
};

function addToHistory(text) {
    historyData.push(text);

    let list = document.getElementById("historyList");
    let li = document.createElement("li");
    li.innerText = text;

    list.appendChild(li);
}

function toggleTheme() {
    document.body.classList.toggle("light-mode");

    let btn = document.querySelector(".theme-toggle");

    if (document.body.classList.contains("light-mode")) {
        btn.innerText = "☀️";
        localStorage.setItem("theme", "light");
    } else {
        btn.innerText = "🌙";
        localStorage.setItem("theme", "dark");
    }
}

function toggleGSTMode() {
    let mode = document.querySelector('input[name="gstMode"]:checked').value;

    let dropdown = document.getElementById("gst");
    let custom = document.getElementById("customGST");

    if (mode === "dropdown") {
        dropdown.disabled = false;
        custom.disabled = true;
        custom.value = "";
    } else {
        dropdown.disabled = true;
        custom.disabled = false;
        dropdown.value = "";
    }
}

function getGST() {
    let mode = document.querySelector('input[name="gstMode"]:checked').value;

    if (mode === "custom") {
        return Number(document.getElementById("customGST").value);
    } else {
        return Number(document.getElementById("gst").value);
    }
}

function validate(amount, gst) {
    if (!amount || amount <= 0) {
        return "Please enter a valid amount!";
    }
    if (!gst || gst <= 0) {
        return "Please select or enter GST %!";
    }
    return "";
}

function addGST() {
    let amount = Number(document.getElementById("amount").value);
    let gst = getGST();

    let error = validate(amount, gst);
    if (error) {
        document.getElementById("error").innerText = error;
        return;
    }

    document.getElementById("error").innerText = "";

    let gstAmount = amount * gst / 100;
    let finalPrice = amount + gstAmount;

    let cgst = gstAmount / 2;
    let sgst = gstAmount / 2;

    document.getElementById("result").innerHTML = `
        <b>GST Amount:</b> ₹${gstAmount.toFixed(2)} <br>
        <b>CGST:</b> ₹${cgst.toFixed(2)} <br>
        <b>SGST:</b> ₹${sgst.toFixed(2)} <br>
        <b>Final Price:</b> ₹${finalPrice.toFixed(2)}
    `;

    addToHistory(`Added GST: ₹${amount} → ₹${finalPrice.toFixed(2)} (GST ${gst}%)`);
}

function removeGST() {
    let amount = Number(document.getElementById("amount").value);
    let gst = getGST();

    let error = validate(amount, gst);
    if (error) {
        document.getElementById("error").innerText = error;
        return;
    }

    document.getElementById("error").innerText = "";

    let original = amount / (1 + gst / 100);
    let gstAmount = amount - original;

    let cgst = gstAmount / 2;
    let sgst = gstAmount / 2;

    document.getElementById("result").innerHTML = `
        <b>Original Price:</b> ₹${original.toFixed(2)} <br>
        <b>GST:</b> ₹${gstAmount.toFixed(2)} <br>
        <b>CGST:</b> ₹${cgst.toFixed(2)} <br>
        <b>SGST:</b> ₹${sgst.toFixed(2)}
    `;

    addToHistory(`Removed GST: ₹${amount} → ₹${original.toFixed(2)} (GST ${gst}%)`);
}

function resetAll() {
    document.getElementById("amount").value = "";
    document.getElementById("gst").value = "";
    document.getElementById("customGST").value = "";
    document.getElementById("result").innerHTML = "Result will appear here";
    document.getElementById("error").innerText = "";
}

function exportHistory() {
    if (historyData.length === 0) {
        alert("No history to export!");
        return;
    }

    let content = historyData.join("\n");

    let blob = new Blob([content], { type: "text/plain" });
    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "gst_history.txt";
    link.click();
}