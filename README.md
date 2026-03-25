# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Instalasi dan menjalankan proyek React (Nafisa-AbstractSky)

1. `npm install`
2. `npm run dev`
3. Buka `http://localhost:5173` di browser

## Pengenalan konsep React dalam proyek ini

- `src/components/BiodataDiri.jsx`: komponen utama portofolio yang terdiri dari minimal 6 child components (Name, ProfilePhoto, About, Skills, Education, Projects, Contact)
- `src/Style/custom.css`: styling khusus untuk layout global dan `biodata-container`
- `src/components/BiodataDiri.css`: styling internal untuk card biodata
- Komponen diimport ke `src/App.jsx` dan dirender sebagai root

## Git & Excalidraw

- File diagram: `Git-Flow-React-Portfolio.excalidraw` berisi alur Git
- Contoh alur:
  - `git init`
  - `git add .`
  - `git commit -m "feat: implement BiodataDiri with 6 child components"
  - `git branch -M main`
  - `git remote add origin <REMOTE_URL>`
  - `git push -u origin main`
