const pressed = [];
const secretCode = "wesbos";

window.addEventListener("keyup", (e) => {
  pressed.push(e.key);
  const currentAttempt = pressed.slice(-secretCode.length).join("");
  console.log(currentAttempt);
  if (currentAttempt.toLowerCase() === secretCode.toLowerCase()) {
    console.log("DING DING! You found the secret!");
    cornify_add();
  }
});
