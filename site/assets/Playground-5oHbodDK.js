const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Editor-BDpOgwKb.js","./rolldown-runtime-Dl_DZoUm.js","./dist-DN7oIN83.js","./index-yTAP7su0.js","./index-Cobsq0Pt.css"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{E as t,T as n,b as r,h as i,jt as a,kt as o,s,x as c}from"./index-yTAP7su0.js";import{a as l,n as u,r as d,t as f}from"./Bench-B0ackcmP.js";var p=e(a(),1),m=o(),h=p.lazy(()=>t(()=>import(`./Editor-BDpOgwKb.js`),__vite__mapDeps([0,1,2,3,4]),import.meta.url)),g=[[`web`,`Web page`],[`js`,`JavaScript`],[`python`,`Python`]],_={html:`<h1>My page</h1>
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
    print(f"Hello, {name}!")`},v=[[`html`,`HTML`,`html`],[`css`,`CSS`,`css`],[`webjs`,`JavaScript`,`js`]];function y({files:e,onFile:t}){let[r,a]=p.useState(v[0]),o=()=>({html:e.html??_.html,css:e.css??_.css,js:e.webjs??_.webjs}),[c,f]=p.useState({parts:o(),stamp:0}),[g,y]=p.useState(),b=()=>{i();let e=o(),t=s(e.js,!0);y(t),t?a(v[2]):f(t=>({parts:e,stamp:t.stamp+1}))};return m.jsxs(`div`,{className:`bench`,children:[m.jsxs(`section`,{className:`bench-code`,"aria-label":`Your code`,children:[m.jsx(`header`,{children:m.jsx(`div`,{className:`tabs`,role:`group`,"aria-label":`Files`,children:v.map(e=>m.jsxs(`button`,{"aria-pressed":e===r,onClick:()=>a(e),children:[e===r&&m.jsx(n.span,{layoutId:`file-tab`,className:`tab-back`,transition:{type:`spring`,stiffness:500,damping:38}}),m.jsx(`span`,{children:e[1]})]},e[0]))})}),m.jsx(p.Suspense,{fallback:m.jsx(`pre`,{className:`editor-wait`}),children:m.jsx(h,{value:e[r[0]]??_[r[0]],lang:r[2],onChange:e=>t(r[0],e),onRun:b,bad:r[0]===`webjs`?g?.line:void 0,label:`${r[1]} code`},r[0])}),m.jsx(d,{problem:g}),m.jsx(`footer`,{children:m.jsxs(`button`,{className:`btn go`,onClick:b,children:[m.jsx(l,{size:18,fill:`currentColor`}),` Run`]})})]}),m.jsxs(`section`,{className:`bench-out`,"aria-label":`Result`,children:[m.jsx(`header`,{children:m.jsx(`h3`,{children:`Your page`})}),m.jsx(u,{parts:c.parts,stamp:c.stamp,isJs:!0,onProblem:y})]})]})}function b(){let{play:e}=c(),[t,i]=p.useState(e.files),[a,o]=p.useState(e.answers),s=g.some(([t])=>t===e.tab)?e.tab:`web`;p.useEffect(()=>{let e=setTimeout(()=>r({files:t,answers:a}),400);return()=>clearTimeout(e)},[t,a]);let l=(e,t)=>i(n=>({...n,[e]:t}));return m.jsxs(`main`,{className:`play`,"data-lang":s===`web`?`html`:s,children:[m.jsxs(`header`,{className:`play-head`,children:[m.jsx(`h1`,{children:`Playground`}),m.jsx(`p`,{children:`Write anything and run it. Nothing here can break your computer, and your code is saved in this browser.`}),m.jsx(`div`,{className:`tabs`,role:`group`,"aria-label":`What to write`,children:g.map(([e,t])=>m.jsxs(`button`,{"aria-pressed":e===s,onClick:()=>r({tab:e}),children:[e===s&&m.jsx(n.span,{layoutId:`play-tab`,className:`tab-back`,transition:{type:`spring`,stiffness:500,damping:38}}),m.jsx(`span`,{children:t})]},e))})]}),s===`web`?m.jsx(y,{files:t,onFile:l}):m.jsx(f,{lang:s,code:t[s]??_[s],onCode:e=>l(s,e),onReset:()=>l(s,_[s]),stdin:a,onStdin:o},s)]})}export{b as Playground};