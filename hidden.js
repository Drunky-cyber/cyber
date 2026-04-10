(function () {
    const words = ["Domain", "Expansion", "is", "not", "the", "answer."];
    const clue = words.join(" ");
    console.info("[Tokyo Archive] " + clue);
    console.info("[Tokyo Archive] Hint 3: blend clue pieces in reading order.");

    document.addEventListener("keydown", function (event) {
        if (event.key.toLowerCase() === "h") {
            console.info("[Tokyo Archive] The vessel number is not a number.");
        }
    });
})();