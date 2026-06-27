# Xcellence IA

Application Next.js pour générer un programme de travail scolaire personnalisé à partir d'un questionnaire modulaire et d'une analyse OpenAI.

## Configuration

```bash
npm install
OPENAI_API_KEY=sk-... npm run dev
```

La variable `OPENAI_MODEL` peut être définie pour changer le modèle. Sans clé API, l'application renvoie un rapport de démonstration pour faciliter les tests d'interface.

## Personnalisation du questionnaire

Toutes les questions sont déclarées dans `lib/questions.ts` afin de modifier les libellés, options et champs sans toucher au rendu principal.
