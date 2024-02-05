const ref = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-";
const key = "CGBRXnFJZTa41EA9LfmwWvYuhPd528MepOQUkyj3lrzNx-t7IqcDoKVbgi0Ss6H";

import express from "express";

export function encrypt(value: string, l = 32) {
  const string = value.toString();
  const length = string.length;
  let result = "";
  if (length < l) {
    for (let i = 0; i < l - 1 - length; i++) {
      const rand = Math.floor(Math.random() * Math.floor(62));
      result += key[rand];
    }
    result += key[ref.indexOf("-")];
  }
  for (let i = 0; i < length; i++) {
    const char = string[i];
    const index = ref.indexOf(char);
    if (index >= 0) result += key[index];
    else result += char;
  }
  return result;
}

export function decrypt(value: string) {
  const string = value.toString();
  let result = "";
  for (let i = 0; i < string.length; i++) {
    const char = string[i];
    const index = key.indexOf(char);
    if (index >= 0) result += ref[index];
    else result += char;
  }
  // Remove the white space
  const sepIndex = result.indexOf("-");
  if (sepIndex >= 0) {
    result = result.slice(sepIndex + 1, result.length);
  }

  return result;
}

export function getIP(req: express.Request): string | null {
  // Standard headers used by Amazon EC2, Heroku, and others.
  if (req.headers["x-client-ip"]) return req.headers["x-client-ip"].toString();
  // Load-balancers (AWS ELB) or proxies (NGINX).
  if (req.headers["x-forwarded-for"])
    return req.headers["x-forwarded-for"].toString();
  // Cloudflare.
  if (req.headers["cf-connecting-ip"])
    return req.headers["cf-connecting-ip"].toString();
  // Default nginx proxy/fcgi; alternative to x-forwarded-for, used by some proxies
  if (req.headers["x-real-ip"]) return req.headers["x-real-ip"].toString();
  if (req.headers["x-forwarded"]) return req.headers["x-forwarded"].toString();
  return req.socket.remoteAddress || null;
}
