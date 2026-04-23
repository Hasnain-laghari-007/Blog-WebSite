# 📝 Blog Website

A full-featured blog platform built with **React**, **Appwrite**, and **Redux Toolkit**. Users can register, log in, create blog posts with a rich text editor, upload featured images, and manage their content — all in one place.

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend UI |
| Vite 7 | Build tool & dev server |
| Tailwind CSS 4 | Styling |
| Redux Toolkit | Global state management |
| React Router DOM 7 | Client-side routing |
| Appwrite | Backend (Auth, Database, Storage) |
| TinyMCE | Rich text editor |
| React Hook Form | Form handling & validation |
| html-react-parser | Rendering HTML post content |

---

## ✨ Features

- 🔐 **Authentication** — Sign up, login, and logout via Appwrite
- 📄 **CRUD Posts** — Create, read, update, and delete blog posts
- 🖼️ **Image Upload** — Upload and preview featured images for posts
- ✍️ **Rich Text Editor** — TinyMCE-powered editor for writing content
- 🔒 **Protected Routes** — Auth-based route guards using `AuthLayout`
- 🗂️ **Redux State** — Auth state persisted across the app

---

## 📁 Project Structure

```
Blog_Website/
├── public/
├── src/
│   ├── appwrite/
│   │   ├── auth.js               # Appwrite Auth service
│   │   └── dataBaseService.js    # Appwrite Database & Storage service
│   ├── components/
│   │   ├── AuthLayout.jsx        # Route protection wrapper
│   │   ├── Button.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Input.jsx
│   │   ├── Login.jsx
│   │   ├── Logo.jsx
│   │   ├── LogoutBtn.jsx
│   │   ├── PostCard.jsx
│   │   ├── PostForm.jsx
│   │   ├── RTE.jsx               # TinyMCE rich text editor
│   │   ├── Select.jsx
│   │   └── SignUp.jsx
│   ├── config/
│   │   └── Config.js             # Appwrite environment config
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Allposts.jsx
│   │   ├── Post.jsx
│   │   ├── Addpost.jsx
│   │   ├── Editpost.jsx
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   ├── store/
│   │   ├── authSlice.js          # Redux auth slice
│   │   └── Store.js              # Redux store
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── index.html
├── vite.config.js
└── package.json
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js v18+
- An [Appwrite](https://appwrite.io/) account with a project set up

### 1. Clone the repository

```bash
git clone https://github.com/Hasnain-laghari-007/Blog-WebSite.git
cd blog-website
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory with the following variables:

```env
VITE_APPWRITE_URL=https://cloud.appwrite.io/v1
VITE_PROJECT_ID=your_project_id
VITE_DATABASE_ID=your_database_id
VITE_ARTICLES_COLLECTION_ID=your_collection_id
VITE_BUCKET_ID=your_bucket_id
VITE_TINYMCE_API_KEY=your_tinymce_api_key
```

> ⚠️ **Never commit your `.env` file to GitHub.** It is already included in `.gitignore`.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🏗️ Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🔧 Appwrite Setup

In your Appwrite console, you need to set up:

1. **Authentication** — Enable Email/Password sign-in method
2. **Database** — Create a database and a collection for articles with the following attributes:
   - `title` (string)
   - `content` (string)
   - `featuredImage` (string)
   - `status` (string — `active` / `inactive`)
   - `userId` (string)
3. **Storage** — Create a storage bucket for featured images

---

## 📜 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
