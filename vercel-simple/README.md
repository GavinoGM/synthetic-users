# Synthetic Users - Vercel Deploy

## Quick Start

1. **Ottieni API Key Anthropic**
   - https://console.anthropic.com
   - Crea API key
   - Copia (inizia con `sk-ant-...`)

2. **Deploy su Vercel**
   - Vai su https://vercel.com
   - Import Project
   - Carica questa cartella
   - Aggiungi Environment Variable:
     - Name: `ANTHROPIC_API_KEY`
     - Value: [tua chiave]
   - Deploy!

3. **Test**
   - Apri URL Vercel
   - Seleziona "Giulia"
   - Scrivi "Ciao!"
   - Ricevi risposta ✅

## Locale

```bash
npm install
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env.local
npm run dev
```

Apri http://localhost:3000
