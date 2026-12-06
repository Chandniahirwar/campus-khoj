# Campus Khoj - Lost & Found

Modern, mobile-friendly Lost & Found web app built with **React + Vite + Tailwind CSS** for **Gyan Ganga Group of Institutions, Jabalpur**.

## Features

- **Home Page**: Hero banner (`Kuch Kho Gaya? Mil Jayega!`), Lost & Found quick-action buttons, campus stats (`120+ Items Found`, `80+ Students Helped`), category quick links, recent listings, and 3 student Success Stories.
- **Report Lost / Found Forms**: Student Name, Branch, 10-digit Phone, Category (`ID Card`, `Mobile`, `Books`, `Umbrella`, `Keys`, `Wallet`, `Charger`), Photo Upload with live preview, Location (`Library`, `Canteen`, `Ground`, `Classroom`), Date, and Description.
- **All Items Page**: Search bar + filters for `Lost`/`Found`, Category, and Location, plus 10 preloaded campus items persisted in `localStorage`.
- **Item Detail & Claim Flow**: Large item photo, full description, direct **WhatsApp Karo** and **Call Karo** buttons, and an interactive **Claim Karo** verification modal.

## Run Locally & Deploy to Vercel

```bash
npm install
npm run dev
```

To build for production and deploy on Vercel:

```bash
npm run build
npx vercel --prod
```
