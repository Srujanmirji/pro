import { copyFile } from 'node:fs/promises'

await Promise.all(['LICENSE', 'NOTICE'].map(name =>
  copyFile(new URL(`../../${name}`, import.meta.url), new URL(`../dist/${name}`, import.meta.url)),
))
