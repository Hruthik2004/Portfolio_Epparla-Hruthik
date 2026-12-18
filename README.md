# Epparla Hruthik | AI/ML Engineer Portfolio

Next.js 14 (App Router) + React 18. Deploys to Vercel with no extra configuration.

## Before you deploy (2 minutes)
1. **Add your resume.** Copy your PDF into `public/` and name it exactly
   `Epparla_Hruthik_AI_ML_Engineer_Resume.pdf`. Your resume is already included. To update it later, replace that file. It opens in a new browser tab, where visitors can also download it.
2. **(Optional) Real contact-form delivery.** Create a free form at formspree.io, then set
   `NEXT_PUBLIC_FORMSPREE_ID` (see `.env.example`) in Vercel > Project > Settings > Environment Variables.
   Without it, the form opens the visitor's email app with the message filled in.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## Edit content
Everything (contact details, experience, skills, projects, achievements) lives in `lib/data.js`.

## Deploy
1. Create a new GitHub repository, then in this folder:
   `git init && git add . && git commit -m "Portfolio" && git branch -M main`
   `git remote add origin https://github.com/Hruthik2004/<repo-name>.git && git push -u origin main`
2. Go to vercel.com > Add New > Project > import the repository > Deploy.
3. To keep the same address, attach the domain `epparla-hruthik-portfolio.vercel.app` to this project
   (remove it from the old project first if it is still attached).
