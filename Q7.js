function formatName(firstName, lastName) {
    let firstTrim = firstName.trim();
    let lastTrim = lastName.trim();
    return lastTrim.toUpperCase() + ", " + firstTrim.charAt(0).toUpperCase() + firstTrim.slice(1).toLowerCase();
}
console.log(formatName(" mu'adh ", " ojo "));