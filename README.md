# Finwise Notes: fintech and platform economy study site

A static study website with keyword search, a linked topic index and answer-structure guides. It needs no server.

## View it
Live site: https://finwisenotes-ebon.vercel.app

To view it offline, open `index.html` in a browser.

## Publish
Vercel deploys every push to `main`. It needs no build command or environment variables.

## Edit it
Text lives in `content/*.md`. After a change, run:

```
pip install markdown
python build.py
```

This rebuilds every page, the index and the search data. Commit the rebuilt files and push to `main`.
