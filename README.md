# Diamond Arrow website

Next.js site in English (`/`) and Arabic (`/ar/`) for diamondarrowglobal.com.

Pages: Home, Services, Job seekers, Contact.

## Run it on your computer

Install Node.js 22 or newer, open a terminal in this folder, then:

```
npm install
npm run dev
```

Open http://localhost:3000.

## Change the details

- `src/content/site.ts`: phone numbers, address, CR number, email, Nigeria office, licence numbers. Empty fields stay hidden until you fill them in.
- `src/content/copy.ts`: all wording, English first, then Arabic.

## Put it online

**Vercel:** put this folder in a GitHub repository, import it at vercel.com, then add diamondarrowglobal.com under the project's Domains and copy the DNS records it shows to your domain registrar.

**cPanel or other hosting:** run `npm run build`, then upload everything inside the `out` folder to `public_html`.

The contact form opens WhatsApp with the visitor's message filled in. It needs no server, database or email account, and the site stores no visitor details.

## Credits

Map outline: Natural Earth (public domain). Typeface: Alexandria (SIL Open Font License).
