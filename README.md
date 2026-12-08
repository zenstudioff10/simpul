# Simpul

A small website for salespeople to keep track of the people they know.

I made this because contacts on a phone are just a name and a number. When a client asks "do you know anyone who likes traveling?", it's hard to remember. In Simpul you give each person tags like liburan, properti or golf, write some notes about them, and search later when you need someone.

The website is in Indonesian.

Live: https://zenstudioff10.github.io/simpul/

## What it can do

- Add contacts with name, job, city, phone number and photo
- Give each contact one or more tags
- Set a status: prospek, tertarik or klien
- Save who introduced you to that person
- Write a journal for each contact with dates
- Show people you haven't talked to in more than 30 days
- Search by name, tag or notes
- Export and import the data as a JSON file

## How it works

Only HTML, CSS and JavaScript. No framework, nothing to install. The data is saved in the browser with localStorage, so there is no login and nothing is sent to a server. Because of that, data on one browser won't show up on another. Use Ekspor to make a backup.

## Files

```
index.html      landing page
script.js       landing page script
app.html        the app
app.js          app script
style.css       style for both pages
simpulLogo.png  logo
```

## Run it

Just open `index.html` in the browser. Or run a local server in the folder:

```bash
python3 -m http.server 5520
```

and open http://localhost:5520

## Credits

Photos from Unsplash. Earth photo from NASA (Apollo 17).
