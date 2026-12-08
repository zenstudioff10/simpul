# Simpul

Simpul is a lightweight personal CRM for salespeople. It helps you remember the people you meet: what they care about, who introduced you, and when you last spoke, so you know exactly who to reach out to when a new opportunity comes up.

The interface is in Bahasa Indonesia.

## Features

- **Custom tags** for interests and markets (travel, property, business owners, and so on). One contact can carry many tags.
- **Sales status** for every contact: prospect, interested, or client.
- **Introduction path** that records who introduced you, so you know who to ask for the next warm intro.
- **Journal per contact** with dated notes for every conversation and follow-up.
- **Reminders** that surface contacts you have not reached in more than 30 days.
- **Search** across names, tags, and notes.
- **Export and import** your data as JSON for backups.

## Tech

Plain HTML, CSS, and JavaScript with no build step and no dependencies. All data is stored in the browser's `localStorage`, so nothing leaves the user's device and no account is needed.

## Project structure

```
index.html      Landing page
script.js       Landing page interactions
app.html        The contact manager
app.js          App logic and data storage
style.css       Styles for both pages
simpulLogo.png  Logo
```

## Running locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 5520
```

Then visit `http://localhost:5520`.

## Credits

Photos from [Unsplash](https://unsplash.com). Earth image: NASA, Apollo 17.
