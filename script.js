function caesarCipher(text, key) {
    key = ((key % 26) + 26) % 26;

    return text.replace(/[a-z]/gi, function(char) {
        const base = char >= 'a' && char <= 'z'
            ? 97 : 65;

        return String.fromCharCode(
            (char.charCodeAt(0) - base + key) % 26 + base
        );
    });
}

function encrypt() {
    const text = document.getElementById("message").value;
    const key = Number(document.getElementById("key").value);

    if (!text || !Number.isInteger(key) || key < 0 || key > 25) {
        alert("Enter a message and a key between 0 and 25.");
        return;
    }

    document.getElementById("result").value =
        caesarCipher(text, key);
}

function decrypt() {
    const text = document.getElementById("message").value;
    const key = Number(document.getElementById("key").value);

    if (!text || !Number.isInteger(key) || key < 0 || key > 25) {
        alert("Enter a message and a key between 0 and 25.");
        return;
    }

    document.getElementById("result").value =
        caesarCipher(text, -key);
}

function bruteForce() {
    const text = document.getElementById("message").value;
    const output = document.getElementById("bruteResults");

    if (!text) {
        alert("Enter a message first.");
        return;
    }

    output.innerHTML = "";

    for (let key = 0; key < 26; key++) {
        const result = caesarCipher(text, -key);

        output.innerHTML += `<p>Key ${key}: ${result}</p>`;
    }
}

function clearFields() {
    document.getElementById("message").value = "";
    document.getElementById("key").value = "";
    document.getElementById("result").value = "";
    document.getElementById("bruteResults").innerHTML = "";
}