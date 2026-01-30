# Hey there! Thanks for choosing NOIR.

I'm really excited that you've picked this template for your portfolio. I built **NOIR** because I wanted to create something that feels less like a "website" and more like a cinematic experience—something that makes your work look expensive the moment someone lands on the page.

It's built on the absolute latest tech (Next.js 16 + Tailwind v4), but I've organized the code so you don't need to be a wizard to edit it.

Here’s a quick guide to help you make it yours.

---

## 📦 Quick Start

First things first, let's get it running on your machine.

1.  **Unzip the folder** you just downloaded.
2.  **Open it** in your favorite code editor (I use VS Code).
3.  Open your terminal and run:
    ```bash
    npm install
    ```
    *(This grabs all the libraries we need).*
4.  Once that's done, fire it up:
    ```bash
    npm run dev
    ```
5.  Head over to `http://localhost:3000` in your browser. You should see the site live!

---

## 🎨 Making It Yours

I know you want to change the colors and content fast. Here is how.

### 1. Changing the Accent Color
Right now, it's that bold **International Orange**. If you want to change it to your brand color (maybe a neon blue or a subtle gold?):

- Go to `app/globals.css`.
- Scroll to the top where you see `@theme`.
- Change this line:
  ```css
  --color-accent-orange: #FF4F00; /* <--- Put your Hex Code here! */
  ```
- Hit save. The entire site (buttons, glow effects, text highlights) will update instantly. Magic.

### 2. Updating Your Content
I didn't want you digging through complex files, so I put all the content in one place: **`app/page.tsx`**.

Scroll down a bit in that file and you'll see simple lists for everything. For example, the **Process** section looks like this:

```javascript
const steps = [
    { num: "01", title: "Discovery", desc: "Understanding the brand..." },
    { num: "02", title: "Direction", ... }
]
```

Just type over my text with yours. Same goes for the **Projects** and **Expertise** sections.

### 3. Swapping Images
The template uses a few illustration assets in `public/assets/`.
To use your own work:
1.  Drop your images into the `public/assets/` folder.
2.  In `app/page.tsx`, just change the filename in the code:
    ```javascript
    imageSrc: "/assets/my-awesome-project.jpg"
    ```

**Pro Tip:** This "Noir" style loves high-contrast images. Black and white photos or dark studio renders look absolutely killer here.

---

## 🚀 Going Live

When you're ready to show the world:
1.  Push your code to GitHub.
2.  Go to **Vercel.com** (it's free and amazing).
3.  Import your repo and hit **Deploy**.

That's literally it. Vercel handles the rest.

---

## � Need a Hand?

If you get stuck or find a bug, don't sweat it. Just reach out to me via my Envato profile page. I usually reply within 24 hours.

Enjoy building your legacy!

— **The Noir Team**
