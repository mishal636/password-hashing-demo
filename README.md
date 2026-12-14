<div align="center">

<img src="hashing_banner.svg" alt="Hash & Salt Demo Banner" width="100%">

<br>

**A small web app that shows what happens to a password when it is stored properly.**

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![Security](https://img.shields.io/badge/Security-bcrypt-16a34a?style=for-the-badge&logo=shield&logoColor=white)](#)

*One-way hashing, a unique salt for each user, and checking a login against the stored hash.*

</div>

<br>

# Password Hashing Demo

Register a user and the page shows the password, its salt and the bcrypt hash side by side. Log in, and the server checks your password against the stored hash.

| Register | Log in |
|---|---|
| ![Register page showing the salt and hash](images/register.png) | ![Login page showing the stored salt and hash](images/Login.png) |

## Run it

```bash
git clone https://github.com/mishal636/password-hashing-demo.git
cd password-hashing-demo
npm install
npm start
```

Open <http://localhost:3000>.

## How it works

1. **Register:** the server makes a random salt, hashes the password with bcrypt (cost 10), and keeps only the hash and salt.
2. **Log in:** bcrypt hashes the entered password with the same salt and compares the result with the stored hash.

A hash cannot be turned back into the password. The salt means two people with the same password get different hashes, so ready-made lookup tables do not work.

## This is a demo

It shows the password, salt and hash on purpose. A real site never sends them to the browser. It would also use HTTPS, limit login attempts, create sessions and store users in a database. Here, users live in memory and disappear when the server stops.

Built with Node.js, Express and bcrypt.
