// Public routing only. Link destinations remain private on the Mirqam server.
// /p-<10 characters>: a subscription payment link from a text message, opened by the billing service.
const pay = /^\/p-([A-Za-z0-9]{10})\/?$/.exec(location.pathname)
const match = /^\/([A-Za-z0-9_-]{1,128})\/?$/.exec(location.pathname)
location.replace(pay ? 'https://mirqam-billing.onrender.com/s/' + pay[1] : match ? 'https://bot.mirqam.sa/' + encodeURIComponent(match[1]) : 'https://mirqam.sa/')
