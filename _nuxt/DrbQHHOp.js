//# allFunctionsCalledOnLoad
import{t as e}from"./DlJc-OQ_.js";import{$ as t,Vt as n,X as r,cn as i,et as a,lt as o,q as s,qt as c,rt as l,tt as u,wt as d}from"./Bg8dAecO.js";import{nt as f,tt as p}from"./D1ncKoo3.js";import{n as m,t as h}from"./Do8hwQLh.js";import{n as g,t as _}from"./B4ceCFEj.js";import{r as v,t as y}from"./DiCsmlDZ.js";import{r as b,t as x}from"./JXwufjqt.js";import{r as S,t as C}from"./BIs3Zjgk.js";import{r as w,t as T}from"./BMdY5iJL.js";var E,D,O,k,A,j,M;function N(){return(N=e((()=>{o(),c(),g(),m(),f(),v(),b(),S(),w(),E={class:`internal-guide`},D={"aria-labelledby":`open-after-load`},O={"aria-labelledby":`close-after-work`},k={"aria-labelledby":`open-from-route`},A={"aria-labelledby":`panel-overlays`},j=`<script setup lang="ts">
import { useOverlay } from '@sectile/opus'
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const orderID = computed(() => route.query.order?.toString())
const clear = () => router.replace({ query: { ...route.query, order: undefined } })

const detail = useOverlay({
  key: (id: string) => id,
  load: (id: string, { signal }) => readOrder(id, { signal }),
})
let shownID: string | undefined

async function show(id: string | undefined) {
  // 다른 주문이 열려 있으면 먼저 닫습니다. 다음 열기는 닫는 애니메이션을 기다립니다.
  void detail.close()
  if (!id) return
  const { status } = await detail.requestOpen(id)
  if (status === 'accepted') shownID = id
  // 실패하거나 취소되면 주소도 비워야 같은 주문을 다시 선택할 수 있습니다.
  else if (orderID.value === id) void clear()
}

// 연결한 오버레이가 화면에 있어야 열 수 있으므로 첫 값은 onMounted에서 적용합니다.
onMounted(() => show(orderID.value))
watch(orderID, show)
watch(detail.open, open => {
  if (!open && orderID.value === shownID) void clear()
})
<\/script>`,M=l({__name:`overlay-async`,setup(e){return(e,o)=>(d(),r(`div`,E,[s(`section`,D,[o[0]||=s(`h2`,{id:`open-after-load`,"data-internal-heading":``,tabindex:`-1`},`데이터를 준비한 뒤 열기`,-1),o[1]||=s(`p`,null,[s(`code`,null,`load`),a(`가 성공하면 그 결과로 창을 엽니다. 본문은 `),s(`code`,null,`data`),a(`로 결과를 받습니다.`)],-1),u(_,{id:`overlay-open-after-load`,title:`보고서를 불러온 뒤 열기`,description:`첫 요청은 일부러 한 번 실패합니다. 다시 시도하면 창이 열립니다.`,source:i(T)},{default:n(()=>[u(x)]),_:1},8,[`source`])]),s(`section`,O,[o[2]||=s(`h2`,{id:`close-after-work`,"data-internal-heading":``,tabindex:`-1`},`작업을 마친 뒤 닫기`,-1),o[3]||=s(`p`,null,[s(`code`,null,`closeAfter(work, input)`),a(`는 작업하는 동안 사용자가 창을 닫지 못하게 하고, 성공하면 닫습니다. 실패하면 창을 연 채로 `),s(`code`,null,`error`),a(`에 원인을 남깁니다.`)],-1),u(y,{id:`overlay-close-after-work`,title:`저장한 뒤 닫기`,description:`저장을 누르고 끝나기 전에 Escape를 눌러 보세요.`,source:i(C)},null,8,[`source`])]),s(`section`,k,[o[4]||=s(`h2`,{id:`open-from-route`,"data-internal-heading":``,tabindex:`-1`},`주소의 값으로 열기`,-1),o[5]||=s(`p`,null,[a(`값이 바뀔 때 `),s(`code`,null,`requestOpen()`),a(`과 `),s(`code`,null,`close()`),a(`를 호출합니다. 다른 데이터로 열려 있으면 먼저 닫습니다.`)],-1),u(h,{class:`internal-guide__code`,filename:`Orders.vue`,code:j})]),o[19]||=t(`<section aria-labelledby="outcomes"><h2 id="outcomes" data-internal-heading tabindex="-1">결과와 취소</h2><p><code>requestOpen()</code>과 <code>closeAfter()</code>는 결과를 <code>status</code>로 반환합니다.</p><dl class="internal-guide-facts"><div><dt><code>accepted</code></dt><dd>창이 열렸거나, 작업을 마치고 닫혔습니다.</dd></div><div><dt><code>failed</code></dt><dd><code>load</code>나 작업이 실패했습니다.</dd></div><div><dt><code>canceled</code></dt><dd><code>close()</code>를 호출했거나 오버레이가 사라졌습니다. 요청에 넘긴 <code>signal</code>도 중단됩니다.</dd></div><div><dt><code>busy</code></dt><dd>다른 데이터로 열려 있거나 다른 작업을 처리하고 있습니다.</dd></div><div><dt><code>unavailable</code></dt><dd>열 수 있는 오버레이가 화면에 없거나, 닫을 창이 열려 있지 않습니다.</dd></div></dl><p><code>load</code>와 작업에는 제한 시간이 없습니다. 오래 걸릴 수 있는 요청은 앱에서 시간을 정해 실패로 처리하세요.</p></section>`,1),s(`section`,A,[o[18]||=s(`h2`,{id:`panel-overlays`,"data-internal-heading":``,tabindex:`-1`},`사용할 수 있는 컴포넌트`,-1),s(`p`,null,[u(p,{to:`/components/dialog`},{default:n(()=>[...o[6]||=[a(`Dialog`,-1)]]),_:1}),o[11]||=a(`, `,-1),u(p,{to:`/components/alert-dialog#alert-dialog-pending`},{default:n(()=>[...o[7]||=[a(`AlertDialog`,-1)]]),_:1}),o[12]||=a(`, `,-1),u(p,{to:`/components/drawer`},{default:n(()=>[...o[8]||=[a(`Drawer`,-1)]]),_:1}),o[13]||=a(`, `,-1),u(p,{to:`/components/sheet`},{default:n(()=>[...o[9]||=[a(`Sheet`,-1)]]),_:1}),o[14]||=a(`, `,-1),u(p,{to:`/components/popover#popover-prepare`},{default:n(()=>[...o[10]||=[a(`Popover`,-1)]]),_:1}),o[15]||=a(`의 `,-1),o[16]||=s(`code`,null,`controller`,-1),o[17]||=a(`에 연결합니다. `,-1)])])]))}})})))()}var P;function F(){return(F=e((()=>{N(),P=M})))()}F();export{P as default};