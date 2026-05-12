<h1 align="center">playwright-humanize</h1>

<p align="center">
  <img src="https://i.imgur.com/fCOKUwF.png" alt="Virgin API Consumer vs Chad third-party scraper" width="420">
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg?logo=node.js&logoColor=white" alt="Node.js ≥ 20">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6.svg?logo=typescript&logoColor=white" alt="TypeScript strict">
  <img src="https://img.shields.io/badge/Playwright-peer%20dep-2EAD33.svg?logo=playwright&logoColor=white" alt="Playwright peer dep">
</p>

## What is it

Humanizer functions for Playwright.

## Install

```sh
$ npm install @nicoandmee/playwright-humanize
```

## Philosophy

Provide a useful set of functions that complement Playwright's interface to
mask bot behavior. Is only concerned with humanization functions as opposed to
a whole suite of evasions. For that, see
[puppeteer-extra-plugin-stealth](https://github.com/berstend/puppeteer-extra/tree/master/packages/puppeteer-extra-plugin-stealth).

## Example

Below is an example of the `typeInto` function.

```ts
import { typeInto, TypeIntoConfig } from "@nicoandmee/playwright-humanize"
import { launch, Browser, Page, ElementHandle } from "playwright-extra"


;( async () => {
    const browser: Browser = await launch()
    const page: Page = await browser.newPage()

    await page.goto(`https://web.archive.org/web/20250630133342/https://foo.bar`)

    const input: ElementHandle | undefined = await page.$(`input#my-input`)

    if (input) {
        // Text to enter into input.
        const text: string = `Zero Cool? Crashed fifteen hundred and seven computers in one day? Biggest crash in history, front page New York Times August 10th, 1988. I thought you was black, man. YO THIS IS ZERO COOL!`
        // Optional action configuration.
        // See `src/schemas/configs.ts` for full configuration shape.
        const config: TypeIntoConfig = {
            mistakes: {
                chance: 8,
                delay: {
                    min: 50,
                    max: 500
                }
            },
            delays: {
                space: {
                    chance: 70,
                    min: 10,
                    max: 50
                }
            }
        }
        // Deploy the action...
        await typeInto(input, text, config)
    }

    console.log(`Input complete!`)
} )()
```

## Implemented

- [x] `typeInto(element, text, config)`

## Roadmap

- [ ] GAN Mouse movement actions
- [ ] Improve typing actions
- [ ] Suggest stuff in Discord or Discussions (Not Issue Tracker)

## Contact

For private inquiries: [email](mailto:nico@nicomee.com)

## Credits

Originally forked from [puppeteer-humanize](https://github.com/jraleman/puppeteer-humanize).
