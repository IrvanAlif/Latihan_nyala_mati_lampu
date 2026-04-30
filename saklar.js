function saklar() {
    let togle1 = document.getElementById("default-toggle1");
    let togle2 = document.getElementById("default-toggle2");
    let togle3 = document.getElementById("default-toggle3");
    let lampu1 = document.getElementById('lampu1');
    let lampu2 = document.getElementById('lampu2');
    let lampu3 = document.getElementById('lampu3');

    if (togle1.checked) {
        lampu1.src = 'aset/images/on.gif';
    }
    else {
        lampu1.src = 'aset/images/off.gif';
    }

    if (togle2.checked) {
        lampu2.src = 'aset/images/on.gif';
    }
    else {
        lampu2.src = 'aset/images/off.gif';
    }

    if (togle3.checked) {
        lampu3.src = 'aset/images/on.gif';
    }
    else {
        lampu3.src = 'aset/images/off.gif';
    }
}

