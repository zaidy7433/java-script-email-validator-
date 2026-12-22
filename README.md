# 📧 JavaScript Email Validator

## 📌 About Project
This is a beginner-friendly JavaScript project that checks the basic format of an email address using JavaScript string methods.

It checks whether the email contains `@` and ends with `.com`.

## 🚀 Live Demo
[Click Here to View Project](https://zaidy7433.github.io/java-script-email-validator-/)

## 🛠️ Technologies Used
- HTML5
- CSS3
- JavaScript

## ⚡ Features
- Takes email input from the user.
- Checks for `@` using `includes()`.
- Checks for `.com` using `endsWith()`.
- Displays "Email Format Accepted" if both conditions are true.
- Displays "Email Format Not Accepted" otherwise.

## 💻 Example Code

```javascript
var email = prompt("Enter your email:");

if (email.includes("@") && email.endsWith(".com")) {
    console.log("Email Format Accepted");
} else {
    console.log("Email Format Not Accepted");
}
```

## 📤 Example Output

**Input:**
```text
student@gmail.com
```

**Output:**
```text
Email Format Accepted
```

## 🎯 What I Learned
- JavaScript Strings
- `includes()` Method
- `endsWith()` Method
- AND (`&&`) Operator
- If-Else Statements

## 👨‍💻 Author
**Zaid Bhakhrani**

---
⭐ Thanks for visiting my project!
