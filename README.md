# 🎬 Cinema Vault

**Your personal movie and TV collection.**

[Live Website](https://movie-vault-ashy.vercel.app/)

## 📌 About the Project

Cinema Vault is a personal movie and TV tracking website created to make it easier to keep track of movies and shows you want to watch.

The idea originated from the inconvenience of saving movie and TV recommendations in Instagram chats and saved collections.

Instead of relying on social media bookmarks, Cinema Vault provides a dedicated place to search for movies, maintain a personal watchlist, organise titles by genre, and record viewing history.

This project is also an opportunity to explore frontend web development, JavaScript, APIs, browser storage, GitHub and deployment.

## ✨ Features

- **Movie Search:** Search for movies using the OMDb API.
- **Live Search:** Displays matching movies as you type.
- **To-Watch List:** Add movies to your personal watchlist.
- **Duplicate Prevention:** Prevents adding the same movie twice.
- **Genre Organisation:** Automatically groups watchlist movies by genre.
- **Watch History:** Move movies you've watched into your viewing history.
- **Persistent Storage:** Saves your watchlist and history using browser LocalStorage.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and layout |
| JavaScript | Application functionality |
| OMDb API | Movie information |
| LocalStorage | Browser-side data storage |
| GitHub | Source code management |
| Vercel | Website deployment |

## 📂 Project Structure

```text
Cinema-Vault/
│
├── assets/
│   └── cinema-vault-logo.webp
│
├── index.html
├── style.css
└── script.js
```

## 🚀 Running Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Obtain a free API key from [OMDb API](https://www.omdbapi.com/apikey.aspx).
4. Open `index.html` using a local development server.
5. Enter your OMDb API key in the website's textbox.
6. Start searching for movies!

## 💾 Data Storage

Cinema Vault currently uses browser LocalStorage to save:

- `watchlist` — Movies yet to be watched.
- `watchHistory` — Movies marked as watched.
- `omdbApiKey` — The user's OMDb API key.

Data is stored locally in the browser and is not synchronised across devices.

## 🌐 Live Deployment

The website is deployed using Vercel.

[Visit Cinema Vault](https://movie-vault-ashy.vercel.app/)

## 🔮 Future Improvements

Potential improvements include:

- Improved user interface and branding.
- Better search and filtering options.
- TV-series organisation.
- Improved error handling and security.
- Cloud storage and cross-device synchronisation.
- User accounts and authentication.

## 👨‍💻 Project Status

Cinema Vault is an evolving personal project. New features and improvements will be introduced progressively as development continues.

---

*Built as a personal project and a journey into web development.*