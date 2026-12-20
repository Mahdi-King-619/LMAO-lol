# World Quiz

A lightweight, responsive trivia-site demo inspired by the idea of a five-question country quiz. It uses the supplied city and classroom images, runs entirely in the browser, and needs no build step or dependencies.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Push the repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder, then save.

GitHub Pages will publish the site at `https://<your-user>.github.io/<repository>/`.

## Demo behavior

Choose a country and answer five multiple-choice general-knowledge questions. Your best score is stored in this browser using `localStorage`. The leaderboard includes clearly marked sample standings; it is not connected to a live service or other players.
