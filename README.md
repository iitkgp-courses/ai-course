# Sahaay: customer support demo

Sahaay is a small practice help desk for a fictional shop, Nimbus Home Goods. Click a sample question or type your own, and it replies in a chat window.

It is a front-end demo built with React and Vite. The replies are fixed text in the code: there is no AI model, server, database or API key, and messages disappear when you refresh the page. The shop, orders and return codes are all made up.

## Run it

You need [Node.js](https://nodejs.org) 20.19 or later in the 20.x line, or 22.12 or later.

```bash
git clone https://github.com/iitkgp-courses/ai-course.git
cd ai-course
npm install
npm run dev
```

Open the address shown in the terminal, usually <http://localhost:5173>.

## Try it

| Ask | Reply covers |
| --- | --- |
| Where is my order? | Delivery status of a sample order |
| How do I return an item? | The return window and a practice return code |
| When is the help desk open? | Desk hours |

Anything else gets a message saying the demo can only answer the sample questions.

## How replies work

Everything happens in `src/App.jsx`:

- `faqs` holds the sample questions and answers. Each one also appears as a card.
- `replyFor()` picks the reply. It looks for the first 12 characters of a sample question anywhere in the message, ignoring upper and lower case.
- `send()` adds your message and the reply to the chat.

Because the matching is so simple, "Where is my parcel?" gets the order answer, but "Track my order" does not match anything.

To add a question, add an entry to `faqs`:

```js
{
  question: 'Do you offer gift wrapping?',
  answer: 'Yes, sample gift wrapping is free on all practice orders.',
},
```

Make sure its first 12 characters differ from the other questions, because the first match wins.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server and reloads as you edit |
| `npm run build` | Builds the production version into `dist/` |
| `npm run preview` | Serves the built version locally |
| `npm run lint` | Checks the code with Oxlint |

## Project structure

```
├── index.html        page shell and title
├── public/           favicon and other static files
├── src/
│   ├── main.jsx      starts the React app
│   ├── App.jsx       sample questions, reply logic and page layout
│   ├── App.css       component styles
│   └── index.css     global styles
├── vite.config.js    Vite settings
└── .oxlintrc.json    lint rules
```
