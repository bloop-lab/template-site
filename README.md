# Templating

To clone a template branch:
```bash
git clone -b <template-name> --single-branch https://github.com/bloop-lab/template-site.git`
```

To create a template:
```bash
git checkout main

# Create the branch
git checkout -b <template-name>

# Add dev branch to your template
git checkout -b <template-name>/dev
```

to pull changes to the main template to your template:
```bash
git checkout <template-name>

git pull

git merge main
# this pulls main into the template. Expect having to manually merge.
```

**IMPORTANT - Never merge your template into main.**

# Launching, testing, building.

## Development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Production mode server:
```bash
npm start
```

## Build the app for production:
```bash
npm run build
```

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.
