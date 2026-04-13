# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
## fake api store

so firstly create a hook folder for hook
than create a file FakeApiStore.js for API data fetching 

fetching api with the help of UseEffect hook for fetch() data 
and useState For hold components of State data dats setData 

than create a input.jsx for data fetch in web page so 
state have search,loading,product,error and filter for reander a data 

i am using useEffect in input.jsx for Fetching product,filterd,loading

useEffect use for filtered data so easily reander a data for searching 
and use cleanUI...