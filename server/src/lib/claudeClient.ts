import Anthropics from 'anthropic'

const key = process.env.ANTHROPIC_API_KEY

if (!key) {
  console.warn('ANTHROPIC_API_KEY is not set')
}

export const claude = new Anthropics({ apiKey: key })
