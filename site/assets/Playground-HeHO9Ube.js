const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Editor-D2AVki7c.js","./dist-DN7oIN83.js","./index-CnIK9Zqz.js","./index-B7IzA8PV.css"])))=>i.map(i=>d[i]);
import{Et as e,St as t,Tt as n,d as r,g as i,h as a,s as o,v as s,y as c}from"./index-CnIK9Zqz.js";import{a as l,n as u,r as d,t as f}from"./Bench-JSQV_qTw.js";var p=e(n(),1),m=t(),h=p.lazy(()=>c(()=>import(`./Editor-D2AVki7c.js`),__vite__mapDeps([0,1,2,3]),import.meta.url)),g=[[`web`,`Web page`],[`js`,`JavaScript`],[`python`,`Python`]],_={html:`<h1>My page</h1>
<button>Press me</button>
<p>Nothing yet.</p>`,css:`body {
  font-family: sans-serif;
  text-align: center;
}
button {
  padding: 12px 24px;
  font-size: 1rem;
}`,webjs:`let count = 0;
const text = document.querySelector("p");

document.querySelector("button").addEventListener("click", () => {
  count++;
  text.textContent = \`Presses: \${count}\`;
});`,js:`const names = ["Ana", "Ben", "Cy"];

for (const name of names) {
  console.log(\`Hello, \${name}!\`);
}`,python:`names = ["Ana", "Ben", "Cy"]

for name in names:
    print(f"Hello, {name}!")`},v=[[`html`,`HTML`,`html`],[`css`,`CSS`,`css`],[`webjs`,`JavaScript`,`js`]];function y({files:e,onFile:t}){let[n,i]=p.useState(v[0]),a=()=>({html:e.html??_.html,css:e.css??_.css,js:e.webjs??_.webjs}),[c,f]=p.useState({parts:a(),stamp:0}),[g,y]=p.useState(),b=()=>{r();let e=a(),t=o(e.js,!0);y(t),t?i(v[2]):f(t=>({parts:e,stamp:t.stamp+1}))};return m.jsxs(`div`,{className:`bench`,children:[m.jsxs(`section`,{className:`bench-code`,"aria-label":`Your code`,children:[m.jsx(`header`,{children:m.jsx(`div`,{className:`tabs`,role:`group`,"aria-label":`Files`,children:v.map(e=>m.jsxs(`button`,{"aria-pressed":e===n,onClick:()=>i(e),children:[e===n&&m.jsx(s.span,{layoutId:`file-tab`,className:`tab-back`,transition:{type:`spring`,stiffness:500,damping:38}}),m.jsx(`span`,{children:e[1]})]},e[0]))})}),m.jsx(p.Suspense,{fallback:m.jsx(`pre`,{className:`editor-wait`}),children:m.jsx(h,{value:e[n[0]]??_[n[0]],lang:n[2],onChange:e=>t(n[0],e),onRun:b,bad:n[0]===`webjs`?g?.line:void 0,label:`${n[1]} code`},n[0])}),m.jsx(d,{problem:g}),m.jsx(`footer`,{children:m.jsxs(`button`,{className:`btn go`,onClick:b,children:[m.jsx(l,{size:18,fill:`currentColor`}),` Run`]})})]}),m.jsxs(`section`,{className:`bench-out`,"aria-label":`Result`,children:[m.jsx(`header`,{children:m.jsx(`h3`,{children:`Your page`})}),m.jsx(u,{parts:c.parts,stamp:c.stamp,isJs:!0,onProblem:y})]})]})}function b(){let{play:e}=i(),[t,n]=p.useState(e.files),[r,o]=p.useState(e.answers),c=g.some(([t])=>t===e.tab)?e.tab:`web`;p.useEffect(()=>{let e=setTimeout(()=>a({files:t,answers:r}),400);return()=>clearTimeout(e)},[t,r]);let l=(e,t)=>n(n=>({...n,[e]:t}));return m.jsxs(`main`,{className:`play`,"data-lang":c===`web`?`html`:c,children:[m.jsxs(`header`,{className:`play-head`,children:[m.jsx(`h1`,{children:`Playground`}),m.jsx(`p`,{children:`Write anything and run it. Nothing here can break your computer, and your code is saved in this browser.`}),m.jsx(`div`,{className:`tabs`,role:`group`,"aria-label":`What to write`,children:g.map(([e,t])=>m.jsxs(`button`,{"aria-pressed":e===c,onClick:()=>a({tab:e}),children:[e===c&&m.jsx(s.span,{layoutId:`play-tab`,className:`tab-back`,transition:{type:`spring`,stiffness:500,damping:38}}),m.jsx(`span`,{children:t})]},e))})]}),c===`web`?m.jsx(y,{files:t,onFile:l}):m.jsx(f,{lang:c,code:t[c]??_[c],onCode:e=>l(c,e),onReset:()=>l(c,_[c]),stdin:r,onStdin:o},c)]})}export{b as Playground};