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

# Create new repo from a template
```bash
#Create a new repo using github and set the template to this repo.

# add the remote and set as read-only
git remote add template https://github.com/bloop-lab/template-site.git
git remote set-url --push template no_push  # prevent accidental pushes   

# To update your repo to the template
git fetch template
git merge template/main --allow-unrelated-histories   
```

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

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load google fonts.
