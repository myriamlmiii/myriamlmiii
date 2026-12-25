# Running the lab

[Open all 31 experiments](https://myriamlmiii.github.io/myriamlmiii/) · [Test runs](https://github.com/myriamlmiii/myriamlmiii/actions/workflows/check-lab.yml) · [Project index](./PROJECTS.md)

I built the lab so visitors can test a result before reading my explanation. The first experiment asks whether a solar field operator would receive a warning in time. The rest cover language, products, data systems, algorithms and hardware.

## Local run

Serve the `docs` folder over HTTP from the repository root. Node.js 22 or newer and Python 3.10 or newer are enough for the core tests.

```sh
node --test tests/*.test.cjs
python3 -m unittest discover -s research/noor
python3 -m http.server 8317 --bind 127.0.0.1 --directory docs
```

Open [localhost](http://127.0.0.1:8317). The [test workflow](.github/workflows/check-lab.yml) also runs Chrome at 1366 and 390 pixels. It checks every route, changes inputs, reads each result, checks layout overflow and verifies an export.

## Inputs, outputs and limits

- Use **Copy link** to reproduce selected options and numeric inputs. Free text stays out of shared links. **JSON** exports the current inputs, including typed text, and the result.
- The browser loads only local assets. It needs no login, API token, analytics service or runtime packages. Navigation links open their respective external sites. The hosting provider still receives requests for site files.
- The rendering tests include unexpected input strings. They complement the page’s restrictive content security policy. This is a record of test coverage, not an independent security certification.
- Each project’s **How it works** section distinguishes recorded results, reconstructed workflows and simulations. Hardware and distributed systems examples run locally without connecting to equipment or clusters.
- [Simple Icons](https://simpleicons.org/) supplies the technology marks. All trademarks belong to their respective owners.
