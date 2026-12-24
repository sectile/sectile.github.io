//# allFunctionsCalledOnLoad
import{t as e}from"./DlJc-OQ_.js";import{Vt as t,X as n,cn as r,et as i,lt as a,q as o,qt as s,rt as c,tt as l,wt as u}from"./Bg8dAecO.js";import{nt as d,tt as f}from"./D1ncKoo3.js";import{n as p,t as m}from"./Do8hwQLh.js";import{i as h,n as g,r as _,t as v}from"./BDsn2HQw.js";import{n as y,t as b}from"./DNR7HSfs.js";var x;function S(){return(S=e((()=>{x={code:`import SectileOpus from '@sectile/opus/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), SectileOpus()],
})`,language:`typescript`,gutter:!1,html:`<pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast" style="--shiki-light:#0e1116;--shiki-dark:#f0f3f6;--shiki-light-bg:#ffffff;--shiki-dark-bg:#0a0c10" tabindex="0"><code><span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6"> SectileOpus </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF"> '@sectile/opus/vite'</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6"> vue </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF"> '@vitejs/plugin-vue'</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6"> { defineConfig } </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF"> 'vite'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">export</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492"> default</span><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF"> defineConfig</span><span style="--shiki-light:#702C00;--shiki-dark:#FFB757">({</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">  plugins: [</span><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF">vue</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">(), </span><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF">SectileOpus</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">()]</span><span style="--shiki-light:#702C00;--shiki-dark:#FFB757">,</span></span>
<span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757">})</span></span></code></pre>`}})))()}var C;function w(){return(w=e((()=>{C={code:`import SectileOpus from '@sectile/opus/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), SectileOpus({ prefix: 'App' })],
})`,language:`typescript`,gutter:!1,html:`<pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast" style="--shiki-light:#0e1116;--shiki-dark:#f0f3f6;--shiki-light-bg:#ffffff;--shiki-dark-bg:#0a0c10" tabindex="0"><code><span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6"> SectileOpus </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF"> '@sectile/opus/vite'</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6"> vue </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF"> '@vitejs/plugin-vue'</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6"> { defineConfig } </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF"> 'vite'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">export</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492"> default</span><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF"> defineConfig</span><span style="--shiki-light:#702C00;--shiki-dark:#FFB757">({</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">  plugins: [</span><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF">vue</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">(), </span><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF">SectileOpus</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">({ prefix: </span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF">'App'</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6"> })]</span><span style="--shiki-light:#702C00;--shiki-dark:#FFB757">,</span></span>
<span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757">})</span></span></code></pre>`}})))()}var T;function E(){return(E=e((()=>{T={code:`import SectileOpus from '@sectile/opus/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    vue(),
    SectileOpus({
      css: {
        components: [
          'Button',
          'Form',
          'FormField',
          'Popover',
          'Select',
          'TextField',
        ],
      },
    }),
  ],
})`,language:`typescript`,gutter:!1,html:`<pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast" style="--shiki-light:#0e1116;--shiki-dark:#f0f3f6;--shiki-light-bg:#ffffff;--shiki-dark-bg:#0a0c10" tabindex="0"><code><span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6"> SectileOpus </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF"> '@sectile/opus/vite'</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6"> vue </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF"> '@vitejs/plugin-vue'</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6"> { defineConfig } </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF"> 'vite'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492">export</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492"> default</span><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF"> defineConfig</span><span style="--shiki-light:#702C00;--shiki-dark:#FFB757">({</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">  plugins: [</span></span>
<span class="line"><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF">    vue</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">(),</span></span>
<span class="line"><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF">    SectileOpus</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">({</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">      css: {</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">        components: [</span></span>
<span class="line"><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF">          'Button'</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">,</span></span>
<span class="line"><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF">          'Form'</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">,</span></span>
<span class="line"><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF">          'FormField'</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">,</span></span>
<span class="line"><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF">          'Popover'</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">,</span></span>
<span class="line"><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF">          'Select'</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">,</span></span>
<span class="line"><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF">          'TextField'</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">,</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">        ],</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">      },</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">    }),</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">  ]</span><span style="--shiki-light:#702C00;--shiki-dark:#FFB757">,</span></span>
<span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757">})</span></span></code></pre>`}})))()}var D;function O(){return(O=e((()=>{D={code:`{
  "include": ["src/**/*", "sectile-opus.d.ts"]
}`,language:`json`,gutter:!1,html:`<pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast" style="--shiki-light:#0e1116;--shiki-dark:#f0f3f6;--shiki-light-bg:#ffffff;--shiki-dark-bg:#0a0c10" tabindex="0"><code><span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">{</span></span>
<span class="line"><span style="--shiki-light:#024C1A;--shiki-dark:#72F088">  "include"</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">: [</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF">"src/**/*"</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">, </span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF">"sectile-opus.d.ts"</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">]</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6">}</span></span></code></pre>`}})))()}var k,A,j,M,N,P;function F(){return(F=e((()=>{a(),s(),p(),d(),h(),g(),b(),S(),w(),E(),O(),k={class:`internal-guide`},A={"aria-labelledby":`vite`},j={"aria-labelledby":`vite-typescript`},M={"aria-labelledby":`vite-prefix`},N={"aria-labelledby":`vite-styles`},P=c({__name:`vite`,setup(e){return(e,a)=>(u(),n(`div`,k,[o(`section`,A,[a[1]||=o(`h2`,{id:`vite`,"data-internal-heading":``,tabindex:`-1`},`Vite 플러그인 등록하기`,-1),a[2]||=o(`p`,null,`Vite 7.3.x 또는 8.x에서 사용합니다.`,-1),l(m,{class:`internal-guide__code`,filename:`vite.config.ts`,prepared:r(x)},null,8,[`prepared`]),l(m,{class:`internal-guide__code`,filename:`src/App.vue`,prepared:r(_)},null,8,[`prepared`]),a[3]||=o(`p`,null,`플러그인이 자동 임포트와 기본 스타일을 적용합니다.`,-1),o(`p`,null,[l(f,{to:`/integrations/webview`,underline:`hover`},{default:t(()=>[...a[0]||=[i(`브라우저와 WebView에서 실행하기`,-1)]]),_:1})])]),o(`section`,j,[a[4]||=o(`h2`,{id:`vite-typescript`,"data-internal-heading":``,tabindex:`-1`},`TypeScript 선언 파일 연결하기`,-1),a[5]||=o(`p`,null,[i(`Vite를 한 번 실행하면 프로젝트 루트에 `),o(`code`,null,`sectile-opus.d.ts`),i(`가 생성됩니다.`)],-1),l(m,{class:`internal-guide__code`,prepared:r(y)},null,8,[`prepared`]),a[6]||=o(`p`,null,[i(`생성된 선언 파일을 앱의 TypeScript `),o(`code`,null,`include`),i(`에 추가합니다.`)],-1),l(m,{class:`internal-guide__code`,filename:`tsconfig.app.json`,prepared:r(D)},null,8,[`prepared`])]),o(`section`,M,[a[7]||=o(`h2`,{id:`vite-prefix`,"data-internal-heading":``,tabindex:`-1`},`컴포넌트 접두사 바꾸기`,-1),a[8]||=o(`p`,null,[i(`Vite 플러그인의 `),o(`code`,null,`prefix`),i(`를 바꾸면 템플릿 이름과 생성되는 타입 선언이 함께 바뀝니다.`)],-1),l(m,{class:`internal-guide__code`,filename:`vite.config.ts`,prepared:r(C)},null,8,[`prepared`]),l(m,{class:`internal-guide__code`,filename:`src/App.vue`,prepared:r(v)},null,8,[`prepared`]),a[9]||=o(`p`,null,`컴포저블과 유틸리티는 공개 이름으로 호출합니다.`,-1)]),o(`section`,N,[a[10]||=o(`h2`,{id:`vite-styles`,"data-internal-heading":``,tabindex:`-1`},`쓰는 컴포넌트의 스타일만 불러오기`,-1),a[11]||=o(`p`,null,[i(`기본으로는 모든 컴포넌트의 스타일이 담긴 `),o(`code`,null,`styles.css`),i(`를 불러옵니다. `),o(`code`,null,`css.components`),i(`에 앱에서 쓰는 컴포넌트를 적으면 그 컴포넌트에 필요한 규칙만 남깁니다.`)],-1),l(m,{class:`internal-guide__code`,filename:`vite.config.ts`,prepared:r(T)},null,8,[`prepared`]),a[12]||=o(`p`,null,[i(`이름은 접두사 없이 씁니다. `),o(`code`,null,`Popover`),i(`처럼 묶음 이름을 적으면 `),o(`code`,null,`PopoverContent`),i(` 같은 하위 컴포넌트도 포함됩니다. 목록에 없는 컴포넌트를 쓰면 스타일이 빠지고, 없는 이름을 적으면 빌드가 멈춥니다.`)],-1),a[13]||=o(`p`,null,[o(`code`,null,`opus-`),i(`로 시작하는 클래스를 직접 쓰는 경우에는 그 클래스를 쓰는 컴포넌트도 목록에 넣어야 합니다.`)],-1)])]))}})})))()}var I;function L(){return(L=e((()=>{F(),I=P})))()}L();export{I as default};