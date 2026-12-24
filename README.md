<img src="whoami.svg" width="100%" alt="A portrait of Ricardo in ASCII art: dark hair, rectangular glasses and a red beard. Next to it: software engineer, mid level, at SubBase. Software Engineering degree from UTFPR. From Paraná, Brazil. Works on the screen, the server and the database. Built a receipt reader and Shoreline. Interns: Lily and Luna, two cats.">

# Hi, I'm Ricardo 👋

I'm a software engineer from Paraná, Brazil. I work on every layer: the screen, the server and the database.

My story is also a 3D building you can walk through: **[ricardogontarz.github.io](https://ricardogontarz.github.io)**

<a href="https://ricardogontarz.github.io"><img src="career.svg" width="100%" alt="A terminal showing git log. Two branches, work and degree, start with Software Engineering at UTFPR in 2022. On work: data entry at SubBase, then software engineer, then mid level. On degree: a thesis about an AI that reads receipts. They merge in 2026, when Ricardo graduates."></a>

## Grow this tree

Pick a number. GitHub runs [my code](tree.mjs), puts it on the tree and draws this page again.

<!-- tree -->
<img src="tree.svg?v=1" width="100%" alt="The balanced tree right now, holding 10, 20, 30, 40, 42, 50, 60, 70">

**Add a number:** [`6`](https://github.com/ricardogontarz/ricardogontarz/issues/new?title=add+6&body=Just%20press%20Create.%20The%20tree%20updates%20in%20about%20a%20minute.%20You%20can%20change%20the%20number%20in%20the%20title%20to%20any%20from%201%20to%2099.) [`22`](https://github.com/ricardogontarz/ricardogontarz/issues/new?title=add+22&body=Just%20press%20Create.%20The%20tree%20updates%20in%20about%20a%20minute.%20You%20can%20change%20the%20number%20in%20the%20title%20to%20any%20from%201%20to%2099.) [`25`](https://github.com/ricardogontarz/ricardogontarz/issues/new?title=add+25&body=Just%20press%20Create.%20The%20tree%20updates%20in%20about%20a%20minute.%20You%20can%20change%20the%20number%20in%20the%20title%20to%20any%20from%201%20to%2099.) [`43`](https://github.com/ricardogontarz/ricardogontarz/issues/new?title=add+43&body=Just%20press%20Create.%20The%20tree%20updates%20in%20about%20a%20minute.%20You%20can%20change%20the%20number%20in%20the%20title%20to%20any%20from%201%20to%2099.) [`58`](https://github.com/ricardogontarz/ricardogontarz/issues/new?title=add+58&body=Just%20press%20Create.%20The%20tree%20updates%20in%20about%20a%20minute.%20You%20can%20change%20the%20number%20in%20the%20title%20to%20any%20from%201%20to%2099.) [`74`](https://github.com/ricardogontarz/ricardogontarz/issues/new?title=add+74&body=Just%20press%20Create.%20The%20tree%20updates%20in%20about%20a%20minute.%20You%20can%20change%20the%20number%20in%20the%20title%20to%20any%20from%201%20to%2099.) [`78`](https://github.com/ricardogontarz/ricardogontarz/issues/new?title=add+78&body=Just%20press%20Create.%20The%20tree%20updates%20in%20about%20a%20minute.%20You%20can%20change%20the%20number%20in%20the%20title%20to%20any%20from%201%20to%2099.) [`92`](https://github.com/ricardogontarz/ricardogontarz/issues/new?title=add+92&body=Just%20press%20Create.%20The%20tree%20updates%20in%20about%20a%20minute.%20You%20can%20change%20the%20number%20in%20the%20title%20to%20any%20from%201%20to%2099.)

<sub>1 number added so far. A tree is full at 19, then a new one is planted.</sub>
<!-- /tree -->

A plain search tree gets slow when it leans to one side. This one checks itself after every number and turns until it is balanced:

```js
const balance = n => {
  measure(n)
  if (lean(n) > 1) {
    if (lean(n.left) < 0) n.left = turnLeft(n.left)
    return turnRight(n)
  }
  if (lean(n) < -1) {
    if (lean(n.right) > 0) n.right = turnRight(n.right)
    return turnLeft(n)
  }
  return n
}
```

## What I've built

| | |
|---|---|
| **[Receipt reader](https://github.com/ricardogontarz/TCC)**<br>`Python` | My thesis: an AI tool that reads scanned receipts and learns from the ones a person has already checked. With checked examples, the best of three models got every field right on 53 of every 100 receipts, up from 38. |
| **[Shoreline](https://github.com/ricardogontarz/shoreline-releases/releases/latest)**<br>`Swift` | A Mac app that turns the edges of the trackpad into controls and shows what is happening in an island at the top of the screen. |
| **[The building](https://github.com/ricardogontarz/ricardogontarz.github.io)**<br>`JavaScript` `Three.js` | My portfolio. Six floors, a game on each one and a cat hiding everywhere. No build step. |

<a href="https://ricardogontarz.github.io">
<picture>
<source media="(prefers-reduced-motion: reduce)" srcset="img/ride-still.webp">
<img src="img/ride.webp" width="100%" alt="A ride up the 3D building, one floor for each part of the story, from day to night.">
</picture>
</a>

[LinkedIn](https://www.linkedin.com/in/ricardo-gontarz-b3192b225/) · [Portfolio](https://ricardogontarz.github.io) · [The 30-second version](https://ricardogontarz.github.io/#short)

<details>
<summary>🇧🇷 Em português</summary>
<br>

Oi, eu sou o Ricardo, engenheiro de software do Paraná. Trabalho em todas as camadas: a tela, o servidor e o banco de dados.

Minha história também é um prédio em 3D que você pode visitar: **[ricardogontarz.github.io](https://ricardogontarz.github.io)**

**Faça a árvore crescer:** escolha um número lá em cima e clique em *Create*. O GitHub roda o meu código, coloca o número na árvore e desenha a página de novo. Quando ela pende para um lado, gira até se equilibrar.

</details>
