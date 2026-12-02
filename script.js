function toCase(text) {
  // write your code here
	if(text == "") {
		return ("-");
	}
	let lowercase = text.toLowerCase();
	let uppercase = text.toUpperCase();

	return (lowercase + "-" + uppercase);
}

// DO not change the code below

// const text = prompt("Enter text:");
// alert(toCase(text));
