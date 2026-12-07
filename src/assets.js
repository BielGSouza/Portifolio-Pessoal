// Assets exportados do Figma: uma versão por tema (src/assets/dark e src/assets/light).
const files = import.meta.glob('./assets/*/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

const byTheme = { dark: {}, light: {} }

for (const [path, url] of Object.entries(files)) {
  const match = path.match(/\.\/assets\/(dark|light)\/(.+)\.svg$/)
  if (match) byTheme[match[1]][match[2]] = url
}

export function getAssets(theme) {
  return byTheme[theme] ?? byTheme.dark
}
