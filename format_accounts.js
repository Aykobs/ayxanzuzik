const fs = require('fs');

const data = JSON.parse(fs.readFileSync('data.json', 'utf8'));

const users = data.users;

users.forEach(user => {
    console.log(`Account Name-${user.handle}
Name:${user.name}
Gmail:${user.mail}
Password:${user.pass}`);
});