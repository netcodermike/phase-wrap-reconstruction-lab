# Phase Wrap Reconstruction Lab

Adjust phase slope and sample spacing to see when nearest-step unwrapping recovers the original signal.

[Open the browser app](https://surfingcoder.com/apps/phase-wrap-reconstruction-lab/)

![Browser capture of the working app](docs/demo.webp)

Change the phase slope or sample spacing. The top plot compares the known synthetic ramp against the unwrapped estimate, while the bottom plot shows what the wrapped samples actually reveal. Start with the recoverable example, then try the aliased example to see how a positive original slope can appear negative when sampled.

Choose an equivalent slope to overlay a ramp with one added or removed revolution per sample relative to the reconstructed slope. The extra ramp passes through the same wrapped observations.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
