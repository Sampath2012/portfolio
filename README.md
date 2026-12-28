# Guna Sai Sampath: portfolio

The site is laid out as a quote: visitors pick the skills they need, see the proof, and approve it by email.
Built with React and Vite, hosted on Vercel. The site is also an MCP server at `/mcp`.

## Put it online

1. Sign in to GitHub as Sampath2012 and create a new empty repository called `portfolio`.
2. In this folder, run these commands.

       git init
       git add .
       git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/Sampath2012/portfolio.git
       git push -u origin main

3. Sign in at vercel.com with the same GitHub account. Choose Add New, then Project, and import `portfolio`.
4. Press Deploy. The settings are already in `vercel.json`, and there are no keys or passwords to add.
5. If link previews show no picture, open the project's settings on Vercel, turn on system environment variables, and deploy again.

Every push to GitHub after this updates the site.

## Run it on your computer

Needs Node.js 22.

    npm install
    npm run dev

## Change things

- All text is in `src/content.js`: projects, skills, certifications and links. The MCP server reads the same file.
- The GitHub link is `links.github` in that file. Leave it empty to hide the link.
- The resume is `public/Guna_Sai_Sampath_Resume.pdf`. Replace the file and keep its name. It leaves out the phone number because the site is public.
- The quote demo's prices and rules are in `src/quote.js`. The products are made up.
- To test the MCP server, run `npm run dev`, then `npm run test:mcp` in a second terminal.
