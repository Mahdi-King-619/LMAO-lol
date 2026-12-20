# World Quiz

A lightweight, responsive trivia-site demo inspired by the idea of a five-question country quiz. It uses the supplied city and classroom images and the GitHub Pages-supported Minima Jekyll theme. The custom quiz design remains the homepage; Jekyll provides the site layout and metadata.

## Run locally

To preview the complete Jekyll site locally, install Ruby and the GitHub Pages gem, then run:

```sh
gem install github-pages
jekyll serve --baseurl ""
```

Open `http://localhost:4000`. The site can also be opened as static HTML, but Jekyll front matter and theme layouts are only applied when Jekyll builds it.

## Publish with GitHub Pages

1. Push the repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder, then save. GitHub Pages will build the Jekyll site using `minima` from `_config.yml`.

GitHub Pages will publish the site at `https://<your-user>.github.io/<repository>/`.

## Demo behavior

Choose a country and answer five multiple-choice general-knowledge questions. Your best score is stored in this browser using `localStorage`. The leaderboard includes clearly marked sample standings; it is not connected to a live service or other players.
