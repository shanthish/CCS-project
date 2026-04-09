const CryptoJS = require('crypto-js');
require('dotenv').config();

const SECRET_KEY = process.env.VOTE_ENCRYPTION_KEY || 'default-secret-key';

const encrypt = (text) => {
  return CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
};

const decrypt = (ciphertext) => {
  const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};

const hash = (text) => {
  return CryptoJS.SHA256(text).toString();
};

module.exports = { encrypt, decrypt, hash };
