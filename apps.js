var email = prompt("Enter your email:");

if (email.includes("@") && email.endsWith(".com")) {
    console.log("Email Format Accepted");
} else {
    console.log("Email Format Not Accepted");
}