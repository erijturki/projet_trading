const nodemailer = require('nodemailer');

(async () => {
    const testAccount = await nodemailer.createTestAccount();
    console.log('username:', testAccount.user);
    console.log('password:', testAccount.pass);
})();