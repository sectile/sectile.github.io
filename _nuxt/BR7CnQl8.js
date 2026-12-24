//# allFunctionsCalledOnLoad
import{t as e}from"./DlJc-OQ_.js";import{$ as t,Vt as n,X as r,et as i,lt as a,q as o,rt as s,tt as c,wt as l}from"./Bg8dAecO.js";import{nt as u,tt as d}from"./D1ncKoo3.js";import{n as f,t as p}from"./Do8hwQLh.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{a(),f(),u(),m={class:`internal-guide`},h={"aria-labelledby":`theming-accent`},g={"aria-labelledby":`theming-steps`},_={"aria-labelledby":`theming-scheme`},v={"aria-labelledby":`theming-toggle`},y={"aria-labelledby":`theming-tone`},b={"aria-labelledby":`theming-icons`},x=`import { defineTheme } from '@sectile/opus'

// 기준색 하나만 바꿔도 hover, 눌림, 연한 배경, 선택 배경, 포커스 색이 따라옵니다.
export const brand = defineTheme({
  tokens: { color: { accent: '#6748a2' } },
})`,S=`<script setup lang="ts">
import { brand } from './theme'
<\/script>

<template>
  <!-- 이 안의 모든 컴포넌트가 brand 테마를 씁니다. -->
  <UIAppProvider :theme="brand">
    <RouterView />
  </UIAppProvider>
</template>`,C=`defineTheme({
  tokens: {
    color: {
      // 역할을 객체로 쓰면 필요한 단계만 직접 지정합니다.
      accent: { base: '#f5c518', on: '#171a1c' },
      danger: { soft: 'var(--brand-danger-soft)' },
      surface: { base: '#ffffff', muted: '#f4f4f5' },
    },
    radius: { sm: '0.25rem', md: '0.5rem' },
    space: { md: '0.625rem' },
  },
})`,w=`export default defineNuxtConfig({
  // 앱 전체를 고정합니다. 지정하지 않으면 운영체제 설정을 따릅니다.
  app: { head: { htmlAttrs: { 'data-opus-color-scheme': 'dark' } } },
})`,T=`<script setup lang="ts">
const light = defineTheme({ colorScheme: 'light' })
<\/script>

<template>
  <!-- 일부 영역만 고정합니다. -->
  <UIThemeProvider :theme="light">
    <Receipt />
  </UIThemeProvider>
</template>`,E=`<script setup lang="ts">
import { useColorScheme } from '@sectile/opus'

// scheme은 'light' | 'dark' | 'system' 중 하나이며, 값을 바꾸면 곧바로 화면이 바뀝니다.
const scheme = useColorScheme()

const options = [
  { value: 'light', label: '밝게' },
  { value: 'dark', label: '어둡게' },
  { value: 'system', label: '시스템' },
]

function select([value]: readonly string[]) {
  if (value === 'light' || value === 'dark' || value === 'system') scheme.value = value
}
<\/script>

<template>
  <!-- 설정 화면에 두는 "밝게 / 어둡게 / 시스템" 선택 버튼 묶음 -->
  <UIToggleGroup label="화면 모드" :options="options" :multiple="false" :deselectable="false"
    :model-value="[scheme]" @update:model-value="select" />
</template>`,D=`export default defineNuxtConfig({
  modules: ['@sectile/opus/nuxt'],
  // 저장된 선택을 첫 화면이 그려지기 전에 복원하는 작은 스크립트를 넣습니다.
  // 인라인 스크립트를 막는 CSP에서는 끕니다.
  sectile: { colorScheme: false },
})`,O=`<template>
  <UIButton>저장</UIButton>
  <UIButton tone="danger">삭제</UIButton>
  <UIButton tone="danger" variant="soft">삭제 요청</UIButton>
  <UIButton tone="neutral" variant="outline">취소</UIButton>
</template>`,k=`<script setup lang="ts">
import { MyChevronRight, MyClose, MySearch } from './icons'
<\/script>

<template>
  <UIAppProvider :icons="{ close: MyClose, next: MyChevronRight, search: MySearch }">
    <App />
  </UIAppProvider>
</template>`,A=s({__name:`theming`,setup(e){return(e,a)=>(l(),r(`div`,m,[o(`section`,h,[a[3]||=o(`h2`,{id:`theming-accent`,"data-internal-heading":``,tabindex:`-1`},`기준색 바꾸기`,-1),a[4]||=o(`p`,null,[i(`Opus의 색은 모양이 아니라 의미로 정해져 있습니다. 앱의 성격을 정하는 강조색, 성공, 경고, 오류를 알리는 상태색, 화면 바탕과 글자색이 그 기준입니다. 브랜드 색을 입히려면 `),o(`code`,null,`defineTheme`),i(`으로 바꿀 기준색만 적고, 그 테마를 앱의 `),o(`code`,null,`UIAppProvider`),i(`에 넘깁니다. 두 단계면 끝납니다.`)],-1),a[5]||=o(`h3`,null,`1. 테마 만들기`,-1),a[6]||=o(`p`,null,`아래는 강조색만 바꾼 테마입니다. 적지 않은 색은 기본값 그대로입니다.`,-1),c(p,{class:`internal-guide__code`,filename:`theme.ts`,code:x}),a[7]||=o(`h3`,null,`2. 앱에 적용하기`,-1),a[8]||=o(`p`,null,[i(`앱의 가장 바깥에 있는 `),o(`code`,null,`UIAppProvider`),i(`에 `),o(`code`,null,`theme`),i(`으로 넘기면 그 안의 모든 컴포넌트에 적용됩니다. 한 번 감싸면 컴포넌트마다 따로 지정할 필요가 없습니다.`)],-1),c(p,{class:`internal-guide__code`,filename:`App.vue`,code:S}),a[9]||=o(`h3`,null,`기준색에서 따라오는 색`,-1),o(`p`,null,[a[1]||=i(`강조색 하나를 바꾸면 그 색에서 아래 색이 계산됩니다. 상태색(성공, 경고, 오류)도 같은 방식입니다. 계산된 값은 `,-1),c(d,{to:`/design-system#design-colors`},{default:n(()=>[...a[0]||=[i(`디자인 토큰의 색상`,-1)]]),_:1}),a[2]||=i(`에서 밝게와 어둡게로 나란히 볼 수 있습니다.`,-1)]),a[10]||=t(`<dl class="internal-guide-facts"><div><dt><code>hover</code>, <code>active</code></dt><dd>포인터를 올렸을 때와 누르고 있을 때의 색입니다.</dd></div><div><dt><code>soft</code></dt><dd>연한 버튼이나 안내 영역처럼 기준색을 옅게 깐 배경입니다.</dd></div><div><dt><code>on</code></dt><dd>기준색 배경 위에 올리는 글자색입니다. 계산하지 않고 기본값을 씁니다.</dd></div></dl><p>밝은 노란색처럼 연한 브랜드색은 흰 글자가 읽히지 않습니다. 이럴 때는 <code>on</code>을 어두운 색으로 직접 지정하세요. 아래에서 방법을 설명합니다.</p>`,2)]),o(`section`,g,[a[26]||=o(`h2`,{id:`theming-steps`,"data-internal-heading":``,tabindex:`-1`},`단계를 직접 지정하기`,-1),a[27]||=o(`p`,null,[i(`계산된 색이 마음에 들지 않으면 그 단계만 직접 정합니다. 색 역할을 문자열로 쓰면 기준색이고, 객체로 쓰면 `),o(`code`,null,`base`),i(`, `),o(`code`,null,`hover`),i(`, `),o(`code`,null,`active`),i(`, `),o(`code`,null,`soft`),i(`, `),o(`code`,null,`on`),i(` 중 필요한 것만 지정합니다. 지정하지 않은 단계는 기준색에서 계산됩니다.`)],-1),c(p,{class:`internal-guide__code`,filename:`theme.ts`,code:C}),o(`p`,null,[a[12]||=i(`색 말고도 `,-1),a[13]||=o(`code`,null,`radius`,-1),a[14]||=i(`(모서리), `,-1),a[15]||=o(`code`,null,`space`,-1),a[16]||=i(`(간격), `,-1),a[17]||=o(`code`,null,`fontSize`,-1),a[18]||=i(`(글자 크기), `,-1),a[19]||=o(`code`,null,`control.height`,-1),a[20]||=i(`(컨트롤 높이)처럼 같은 방식으로 묶어서 바꿀 수 있는 값이 있습니다. 바꿀 수 있는 이름과 기본값은 `,-1),c(d,{to:`/design-system#design-tokens`},{default:n(()=>[...a[11]||=[i(`전체 토큰`,-1)]]),_:1}),a[21]||=i(`의 `,-1),a[22]||=o(`code`,null,`defineTheme`,-1),a[23]||=i(` 경로 열에서 찾습니다. 값에는 `,-1),a[24]||=o(`code`,null,`var(--brand-500)`,-1),a[25]||=i(` 같은 앱의 CSS 변수도 쓸 수 있습니다.`,-1)]),a[28]||=o(`p`,null,[i(`일부 영역에만 다른 테마를 쓰고 싶으면 그 영역을 `),o(`code`,null,`UIThemeProvider`),i(`로 감쌉니다. 안쪽은 바깥 테마를 이어받고, 안쪽에서 지정한 값만 바뀝니다.`)],-1)]),o(`section`,_,[a[29]||=t(`<h2 id="theming-scheme" data-internal-heading tabindex="-1">밝게, 어둡게, 시스템</h2><p>Opus에는 밝은 팔레트와 어두운 팔레트가 모두 들어 있어서, 따로 만들지 않아도 다크 모드가 동작합니다. 모드는 세 가지입니다.</p><dl class="internal-guide-facts"><div><dt><code>system</code></dt><dd>기본값입니다. 운영체제의 밝게 또는 어둡게 설정을 따라갑니다. CSS로 처리되므로 화면이 깜빡이지 않습니다.</dd></div><div><dt><code>light</code></dt><dd>항상 밝게 보입니다.</dd></div><div><dt><code>dark</code></dt><dd>항상 어둡게 보입니다.</dd></div></dl><p>앱 전체를 한 모드로 고정하려면 <code>html</code> 요소에 속성을 붙입니다. Nuxt에서는 설정 파일에서 지정합니다.</p>`,4),c(p,{class:`internal-guide__code`,filename:`nuxt.config.ts`,code:w}),a[30]||=o(`p`,null,[i(`영수증처럼 일부 영역만 항상 밝게 두고 싶다면 `),o(`code`,null,`colorScheme`),i(`을 지정한 테마를 만들어 `),o(`code`,null,`UIThemeProvider`),i(`에 넘깁니다.`)],-1),c(p,{class:`internal-guide__code`,filename:`Receipt.vue`,code:T}),a[31]||=o(`p`,null,[i(`주의할 점이 있습니다. 테마의 `),o(`code`,null,`tokens`),i(`에 적은 색은 밝게와 어둡게에 똑같이 적용됩니다. 그래서 어두운 배경에서 읽기 어려운 색을 기준색으로 정하면 다크 모드에서도 그대로입니다. 모드마다 다른 색이 필요하면 `),o(`code`,null,`colorScheme`),i(`을 고정한 테마를 모드별로 따로 만들어 쓰세요.`)],-1)]),o(`section`,v,[a[32]||=o(`h2`,{id:`theming-toggle`,"data-internal-heading":``,tabindex:`-1`},`사용자가 모드 고르기`,-1),a[33]||=o(`p`,null,[i(`사용자가 밝게, 어둡게, 시스템 중에서 직접 고르게 하려면 `),o(`code`,null,`useColorScheme`),i(`을 씁니다. 값을 바꾸면 선택이 브라우저에 저장되고 문서에 바로 적용됩니다. 아래는 이 값을 설정 화면의 선택 버튼 묶음에 연결한 예입니다. 페이지가 마운트되기 전에는 항상 `),o(`code`,null,`system`),i(`이라서 서버가 그린 화면과 브라우저의 첫 화면이 같습니다.`)],-1),c(p,{class:`internal-guide__code`,filename:`ColorSchemeToggle.vue`,code:E}),a[34]||=o(`p`,null,`저장된 선택은 새로고침 뒤에도 남아야 하므로, 화면이 그려지기 전에 복원해야 깜빡임이 없습니다. Nuxt 모듈과 Vite 플러그인이 이 복원을 자동으로 넣어 줍니다. 아래 설정은 복원을 끄는 방법이며, 인라인 스크립트를 막는 CSP를 쓸 때만 필요합니다.`,-1),c(p,{class:`internal-guide__code`,filename:`nuxt.config.ts`,code:D})]),o(`section`,y,[a[35]||=o(`h2`,{id:`theming-tone`,"data-internal-heading":``,tabindex:`-1`},`버튼의 색 역할`,-1),a[36]||=o(`p`,null,[i(`버튼은 모양(`),o(`code`,null,`variant`),i(`)과 색 역할(`),o(`code`,null,`tone`),i(`)을 따로 고릅니다. 삭제처럼 위험한 동작은 `),o(`code`,null,`tone="danger"`),i(`로, 눈에 덜 띄어야 하는 취소는 `),o(`code`,null,`tone="neutral"`),i(`로 표시합니다. `),o(`code`,null,`tone`),i(`을 지정하지 않으면 채운 버튼과 연한 버튼은 강조색, 윤곽선과 고스트 버튼은 본문 글자색을 씁니다.`)],-1),c(p,{class:`internal-guide__code`,filename:`Actions.vue`,code:O})]),o(`section`,b,[a[37]||=o(`h2`,{id:`theming-icons`,"data-internal-heading":``,tabindex:`-1`},`아이콘 바꾸기`,-1),a[38]||=o(`p`,null,[i(`Opus가 컴포넌트 안에서 직접 그리는 아이콘(닫기 버튼의 ×, 페이지 이동 화살표, 검색 돋보기 등)은 모양이 아니라 용도로 이름이 붙어 있습니다. 어떤 아이콘 라이브러리든 상관없이, 아이콘을 그리는 Vue 컴포넌트를 `),o(`code`,null,`UIAppProvider`),i(`의 `),o(`code`,null,`icons`),i(`에 용도별로 넘기면 됩니다. 한 번 지정하면 그 용도를 쓰는 모든 컴포넌트가 바뀌고, 넘기지 않은 용도는 기본 아이콘 그대로입니다.`)],-1),c(p,{class:`internal-guide__code`,filename:`App.vue`,code:k}),a[39]||=o(`p`,null,[i(`용도 이름은 `),o(`code`,null,`IconPurpose`),i(` 타입에서 확인합니다. `),o(`code`,null,`previous`),i(`, `),o(`code`,null,`next`),i(`처럼 읽는 방향을 따르는 이름은 앱의 글쓰기 방향에 맞는 모양을 고르면 됩니다.`)],-1)])]))}})})))()}var M;function N(){return(N=e((()=>{j(),M=A})))()}N();export{M as default};