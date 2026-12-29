# Ikaze Chat

A public real-time chat room. Anyone with the link types a name and starts chatting.

Made with React, Vite, Tailwind CSS and Supabase (free plan). There is no custom backend.

## What you need

- [Node.js](https://nodejs.org) version 22.12 or newer. Check with `node -v`.
- A free [Supabase](https://supabase.com) account.

## Step 1: Set up Supabase

1. Sign in to Supabase and create a **New project**. Wait until it is ready.
2. Open **SQL Editor**, then make a new query.
3. Copy everything from `supabase/schema.sql`, paste it and click **Run**.
4. Find your two values. Click **Connect** at the top of the project, or open **Project Settings > API Keys**:
   - **Project URL**, like `https://abcd1234.supabase.co`
   - **Publishable key**, which starts with `sb_publishable_`

The publishable key is made for websites, so visitors can see it. **Never** use the secret key (`sb_secret_...`) in this project.

## Step 2: Run the app on your computer

Open a terminal in this folder:

```bash
npm install
```

Copy the file `.env.example` and name the copy `.env`. Put your values in it:

```
VITE_SUPABASE_URL=https://abcd1234.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxx
```

Start the app:

```bash
npm run dev
```

Open http://localhost:5173. To test the chat, open the same address in a private (incognito) window and join with another name.

If you change `.env`, stop the app (Ctrl + C) and run `npm run dev` again.

## Step 3: Put it online

Choose Vercel **or** Netlify.

### Vercel

1. Put this folder in a GitHub repository. The `.env` file is not uploaded, and that is correct.
2. On vercel.com choose **Add New > Project** and import the repository.
3. In **Environment Variables**, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
4. Click **Deploy**, then share the link.

### Netlify with GitHub

1. On netlify.com, add a new project and import your GitHub repository.
2. Add the same two environment variables.
3. Deploy, then share the link.

### Netlify without GitHub

1. Check that your `.env` file has the correct values.
2. Run `npm run build`. This makes a folder named `dist`.
3. Drag the `dist` folder to https://app.netlify.com/drop.

If you add or change environment variables later, deploy again. The app reads them only when it is built.

## Project structure

```
supabase/schema.sql       Database table and security rules
src/
  main.jsx                Starts React
  App.jsx                 Chooses which screen to show
  config.js               App name and limits (easy to change)
  index.css               Tailwind and colours
  hooks/
    useChat.js            All real-time work: messages and online users
  lib/
    supabase.js           Connects to Supabase
    user.js               Remembers the username in the browser
    format.js             Times, dates and name colours
  components/
    JoinScreen.jsx        Asks for the username
    ChatRoom.jsx          Puts the chat screen together
    ChatHeader.jsx        App name and connection status
    OnlineUsers.jsx       List of people online
    MessageList.jsx       Messages and auto-scroll
    MessageBubble.jsx     One message
    MessageInput.jsx      Text box and Send button
    Avatar.jsx, Icons.jsx Small visual parts
    SetupNotice.jsx       Shown when the Supabase keys are missing
```

## How it works

1. You press Send. The app saves the message in the Supabase `messages` table.
2. Supabase sends the new message to every open browser.
3. Supabase **Presence** tells the app who is online now.

## Problems and solutions

| Problem | Solution |
| --- | --- |
| You see "Connect Supabase to start" | The keys are missing. Check `.env`, or the environment variables on your host, then restart or deploy again. |
| "Messages did not load" or "Not sent" | Run `supabase/schema.sql` again and check both keys. |
| Messages appear only after a refresh | Live updates are off for the table. Run `supabase/schema.sql` again. |
| It worked before, but not now | Free Supabase projects pause after about a week with little activity. Open the dashboard and click **Resume**. |

## Good to know

- The room is public. Anyone with the link can read and write, and two people can use the same name.
- There is no spam filter. You can delete messages in Supabase: **Table Editor > messages**.
- Messages stay in the database until you delete them. The app shows the latest 100.
