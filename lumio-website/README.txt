LUMIO WEBSITE - HOW EVERYTHING IS ARRANGED
==========================================

FILES (in order)
1. config.js   YOUR DETAILS. WhatsApp, Telegram, email, phone. Change only this.
2. index.html  The page content: words, packages, comparison table.
3. style.css   Colors, fonts, spacing, how it looks.
4. script.js   What the buttons do (stock demo, WhatsApp, Telegram, email).

HOW TO OPEN
Double-click index.html. It opens in your browser.
Keep all 4 files in the same folder.

WHERE TO CHANGE THINGS
- Your WhatsApp / Telegram / email / phone ...... config.js, lines 8 to 21
- Company name "Lumio" ......................... index.html, search for Lumio
                                                 (page title, logo, footer)
- Package words (Basic / Medium / Powerful) ..... index.html, section id="packages"
- Comparison table Yes / No ..................... index.html, section id="compare"
- Colors ........................................ style.css, line 1 (light) and line 3 (dark)
                                                 (--brand is the main blue,
                                                  --spark is the yellow)
- Logo .......................................... index.html, the <svg> inside
                                                 <a class="logo">

WILL IT SEND AUTOMATICALLY TO WHATSAPP?
No. Be clear about this:
- "Send on WhatsApp" opens WhatsApp on the customer's phone with the booking
  already written. The customer must tap Send themselves.
- "Send on Telegram" works the same way. It opens a chat with your username
  with the message ready. The customer taps Send.
- If the customer closes the app before tapping Send, you get nothing.
WhatsApp does not allow websites to send messages on their own for free.

HOW TO GET BOOKINGS AUTOMATICALLY ON TELEGRAM (free, needs a backend)
1. In Telegram, open @BotFather, send /newbot, and copy the bot token.
2. Send any message to your new bot, then get your chat id (the @userinfobot
   bot shows it).
3. The website sends the booking to a small server function. That function
   calls Telegram with the token. The token stays on the server and must never
   be put in these files, because anyone can read them.
4. Result: the moment a customer presses send, a message arrives on your phone,
   even if they close the page.
This needs hosting such as Vercel (free). Ask Claude to build this part.

HOW TO PUT THE WEBSITE ONLINE FREE
- Netlify: go to app.netlify.com/drop and drag the whole folder in.
- Or Vercel / GitHub Pages.

SECURITY NOTE
Never put passwords, payment keys or secret tokens in any of these files.
The admin panel and payments need the backend and are not part of this zip.
