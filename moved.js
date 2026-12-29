// An invitation stands after the #. It goes along to the new page, and browsers never send it to a website.
const address = 'https://sieve-screening.github.io/room/' + location.hash;
document.getElementById('new').href = address;
location.replace(address);
