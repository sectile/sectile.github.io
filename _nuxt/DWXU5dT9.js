import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={lightbox:{members:[{name:`items`,type:`readonly LightboxItem[]`,required:!0,description:`항목마다 id와 표시 이름을 지정합니다. 사진은 src와 alt, 동영상은 sources를 전달합니다.`,relatedTypes:[`lightbox-item`],guideNote:{guide:`lightbox`,name:`items`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`labels`,type:`| Partial<{
      previous: string
      next: string
      close: string
      thumbnails: string
      error: string
      download: string
    }>
  | undefined`,description:`탐색, 닫기, 다운로드 버튼과 안내 메시지의 문구를 지정합니다.`,guideNote:{guide:`lightbox`,name:`labels`},typeSummary:`Partial<{ previous, next, close, thumbnails, error, download }> | undefined`},{name:`loop`,type:`boolean | undefined`,description:"첫 항목과 마지막 항목 사이를 이어서 탐색합니다. 기본값은 `true`입니다. 양 끝에서 멈추려면 `false`로 지정합니다.",guideNote:{guide:`lightbox`,name:`loop`}},{name:`thumbnails`,type:`boolean | undefined`,description:`넓은 화면의 왼쪽에 썸네일 목록을 표시합니다. 현재 항목이 바뀌면 목록 안에서 해당 항목을 표시합니다.`,guideNote:{guide:`lightbox`,name:`thumbnails`,example:`lightbox-long-list`,default:`true`}},{name:`view-transition`,type:`boolean | undefined`,description:`View Transition을 지원하는 브라우저에서 썸네일과 원본 사이의 확대와 항목 간 전환을 적용합니다. 시스템의 모션 감소 설정을 따릅니다.`,guideNote:{guide:`lightbox`,name:`view-transition`,example:`lightbox-motion`,default:`false`}},{name:`downloadable`,type:`boolean | undefined`,description:`다운로드 버튼을 표시합니다. 같은 출처의 src나 첫 영상 소스를 기본으로 쓰며, 외부 파일은 첨부 응답을 주는 downloadSrc를 지정합니다.`,guideNote:{guide:`lightbox`,name:`downloadable`,example:`lightbox-tools`,default:`false`}},{name:`fullscreen`,type:`boolean | undefined`,description:`보기 창을 브라우저 뷰포트에 맞춰 바깥 여백 없이 표시합니다. 좁은 화면에서는 기본 레이아웃도 화면을 채웁니다.`,guideNote:{guide:`lightbox`,name:`fullscreen`,example:`lightbox-tools`,default:`false`}},{name:`close-on-interact-outside`,type:`boolean | undefined`,description:"배경을 눌러 창을 닫을지 지정합니다. 기본값은 `true`입니다.",guideNote:{guide:`lightbox`,name:`close-on-interact-outside`}},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`open`,type:`boolean | undefined`,description:`보기 창의 열림 상태를 연결합니다.`,guideNote:{guide:`lightbox`,name:`v-model:open`}},{name:`index`,type:`number | undefined`,description:`현재 미디어의 위치를 0부터 공유합니다.`,guideNote:{guide:`lightbox`,name:`v-model:index`}},{name:`@update:index`,eventName:`update:index`,type:`(value: number) => any`,description:`표시 중인 이미지가 바뀌면 새 인덱스를 전달합니다.`},{name:`@update:open`,eventName:`update:open`,type:`(value: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`#default`,type:`(scope: {
  items: readonly LightboxItem[]
  openAt: (position: number, event?: Event | undefined) => void
}) => unknown`,relatedTypes:[`lightbox-item`],description:`items와 openAt을 받아 직접 만든 버튼이나 미디어 목록에서 창을 엽니다. 버튼의 클릭 이벤트를 전달하면 닫을 때 포커스가 해당 버튼으로 돌아갑니다.`,guideNote:{guide:`lightbox`,name:`#default`}},{name:`#caption`,type:`(scope: {
  item: LightboxItem
  index: number
  total: number
}) => unknown`,relatedTypes:[`lightbox-item`],description:`현재 항목 item과 0부터 시작하는 index, 전체 수 total을 받아 미디어 아래 캡션을 구성합니다.`,guideNote:{guide:`lightbox`,name:`#caption`,example:`lightbox-caption`}},{name:`#actions`,type:`(scope: {
  item: LightboxItem
  index: number
  total: number
}) => unknown`,relatedTypes:[`lightbox-item`],description:`현재 항목과 위치를 받아 보기 창 상단에 작업 버튼을 배치합니다.`,guideNote:{guide:`lightbox`,name:`#actions`}}],methods:[]},"lightbox-image":{declaration:`export interface LightboxImage extends LightboxItemBase {
  kind: 'image'
  src: string
  alt: string
}`,type:`LightboxImage`,relatedTypes:[`type:de5b3b07a50e84fe`]},"lightbox-item":{declaration:`export type LightboxItem = LightboxImage | LightboxVideo`,type:`LightboxItem`,relatedTypes:[`lightbox-image`,`lightbox-video`]},"lightbox-video":{declaration:`export interface LightboxVideo extends LightboxItemBase {
  kind: 'video'
  sources: readonly {
    src: string
    type?: string
  }[]
  poster?: string
  tracks?: readonly {
    src: string
    srclang: string
    label: string
    kind?: 'captions' | 'subtitles' | 'descriptions'
    default?: boolean
  }[]
  muted?: boolean
  loop?: boolean
  crossorigin?: 'anonymous' | 'use-credentials'
}`,type:`LightboxVideo`,relatedTypes:[`type:de5b3b07a50e84fe`],typeSummary:`{ kind: 'video', sources, poster?, tracks?, muted?, loop?, crossorigin?: 'anonymous' | 'use-credentials' }`},"line-chart":{members:[{name:`data`,type:`readonly Datum[]`,required:!0,description:`축과 모든 계열의 값을 담은 행 배열입니다. 각 계열은 같은 행에서 값을 읽습니다.`,guideNote:{guide:`line-chart`,name:`data`}},{name:`series`,type:`readonly ChartFieldSeries<NoInfer<Datum>>[]`,required:!0,description:`각 계열의 숫자 필드와 범례에서 사용할 이름을 지정합니다.`,relatedTypes:[`type:41ea32f0ad4dfa6f`],guideNote:{guide:`line-chart`,name:`series`}},{name:`get-id`,type:`((row: NoInfer<Datum>) => string | number) | undefined`,description:`행의 고유한 키를 반환합니다. 기본값은 행의 id 또는 배열 인덱스입니다. 행을 추가하거나 순서를 바꿀 때는 고유한 키를 사용하세요.`,guideNote:{guide:`line-chart`,name:`get-id`}},{name:`label`,type:`string`,required:!0,description:`보조 기술에 전달하는 차트 이름입니다.`,guideNote:{guide:`line-chart`,name:`label`}},{name:`styles`,type:`| ChartStyles<'line' | 'area' | 'point', ChartValueField<NoInfer<Datum>>>
  | undefined`,description:"`line`으로 선의 색, 두께, 점선을 조절하고 `point`로 관측점의 모양과 크기를 설정합니다. `area`를 지정하면 선 아래를 채우며, 빈 객체를 전달하면 기본색과 투명도를 사용합니다.",relatedTypes:[`chart-styles`,`type:2fca2342d5b27c23`],guideNote:{guide:`line-chart`,name:`styles`,example:`chart-area`}},{name:`legend`,type:`boolean | undefined`,description:`계열 이름과 색을 표시합니다. 기본값은 true입니다.`,guideNote:{guide:`line-chart`,name:`legend`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`플롯의 등장, 퇴장과 데이터 갱신에 Chart와 같은 애니메이션 설정을 사용합니다.`,guideNote:{guide:`line-chart`,name:`animate`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`grid`,type:`ChartGrid | undefined`,description:"`x`는 세로, `y`는 가로, `both`는 양쪽 보조선을 그립니다. 기본값 `auto`는 주 수치축을 따르며, `none`은 숨깁니다.",relatedTypes:[`type:a71c37345bed2a99`],guideNote:{guide:`line-chart`,name:`grid`}},{name:`format-tick`,type:`ChartTickFormatter | undefined`,description:"축 눈금 텍스트를 바꿉니다. `undefined`를 반환하면 기본 서식을 사용하고 빈 문자열을 반환하면 라벨을 숨깁니다.",relatedTypes:[`type:1684157262b37af5`],guideNote:{guide:`line-chart`,name:`format-tick`}},{name:`tooltip`,type:`boolean | "shared" | undefined`,description:"기본값 `true`는 가리킨 X값에서 가장 가까운 선의 값을 표시합니다. 선이 여럿이면 그 선을 강조하고 나머지 선을 흐리게 표시합니다. `shared`는 같은 X값의 모든 선을 한 툴팁에 묶고, `false`는 툴팁을 숨깁니다.",guideNote:{guide:`line-chart`,name:`tooltip`}},{name:`tooltip-group`,type:`ChartTooltipGroup | undefined`,description:`공유 툴팁에서 축 값을 묶을 그룹을 지정합니다.`,relatedTypes:[`chart-tooltip-group`],guideNote:{guide:`line-chart`,name:`tooltip-group`}},{name:`x`,type:`ChartAxisOptions & {
  field: ChartField<NoInfer<Datum>>
  scale?: NonNullable<ChartScaleKind | undefined> | undefined
}`,required:!0,description:"X축의 필드와 스케일을 지정합니다. 기본 스케일은 `linear`입니다. 날짜는 `temporal`, 범주 이름은 `categorical`을 사용합니다.",relatedTypes:[`type:5edfb849ce8b7a0f`,`type:871207b6e1b751a8`,`type:e186a7a62b1af0b8`],guideNote:{guide:`line-chart`,name:`x`}},{name:`y`,type:`(ChartAxisOptions & { scale?: 'linear' | 'logarithmic' | undefined }) | undefined`,description:`선형 또는 로그 스케일과 범위, 눈금 수, 라벨, 단위를 지정합니다.`,relatedTypes:[`type:5edfb849ce8b7a0f`],guideNote:{guide:`line-chart`,name:`y`}},{name:`interpolation`,type:`"linear" | "step-after" | undefined`,description:"`linear`는 좌표를 직선으로 연결합니다. `step-after`는 다음 X값까지 이전 값을 유지합니다.",guideNote:{guide:`line-chart`,name:`interpolation`}},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<StableID>) => unknown`,relatedTypes:[`chart-tooltip-datum`,`type:a807f85bc3d02e54`],description:'가리키거나 포커스한 마크의 제목, 값과 계열을 받아 기본 툴팁 내용을 바꿉니다. `:tooltip="false"`이면 슬롯도 표시하지 않습니다.',guideNote:{guide:`line-chart`,name:`#tooltip`}}],methods:[]},listbox:{members:[{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`listbox`,name:`disabled`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`ListboxValue | undefined`,description:`현재 값을 외부 상태와 연결합니다.`,relatedTypes:[`type:b51912178495ef87`]},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`listbox`,name:`readonly`}},{name:`default-value`,type:`ListboxValue | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`,relatedTypes:[`type:b51912178495ef87`]},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: ListboxValue) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`type:b51912178495ef87`]},{name:`orientation`,type:`"horizontal" | "vertical" | undefined`,description:`항목이나 조작 영역의 가로 또는 세로 방향을 지정합니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`@highlight`,eventName:`highlight`,type:`(_value: string | null) => any`,description:"키보드나 포인터로 강조한 항목의 값을 전달합니다. 강조가 해제되면 `null`을 받습니다."},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`text-value`,type:`((id: string) => string) | undefined`,description:`텍스트 기반 항목 탐색과 필터링에 사용할 값을 지정합니다.`},{name:`selection-mode`,type:`ListboxSelectionMode | undefined`,description:`한 번에 선택할 수 있는 항목 수를 정합니다.`,relatedTypes:[`type:c6d45779d0bf5236`],guideNote:{guide:`listbox`,name:`selection-mode`}},{name:`@activate`,eventName:`activate`,type:`(_value: string) => any`,description:`항목을 활성화할 때 해당 조작에 대한 정보를 전달합니다.`},{name:`rendered-items`,type:`readonly string[] | undefined`,description:`현재 렌더링된 옵션의 식별자 목록을 연결합니다.`},{name:`clear-on-escape`,type:`boolean | undefined`,description:"Escape 키로 선택을 지울지 정합니다. `false`이면 Escape를 상위 요소로 넘깁니다."},{name:`items`,type:`readonly string[] | undefined`,description:`선택 그룹에 포함할 항목의 식별자 목록을 지정합니다.`},{name:`options`,type:`readonly Option[] | undefined`,description:`value, label, 선택 사항인 icon과 disabled로 항목을 구성합니다.`,relatedTypes:[`type:6caadd0d9325ec8d`],guideNote:{guide:`listbox`,name:`options`}},{name:`label`,type:`string | undefined`,description:`목록의 접근성 이름입니다.`,guideNote:{guide:`listbox`,name:`label`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`indicator-icon`,type:`Component | undefined`,description:`선택한 항목의 체크 표시로 사용할 아이콘입니다.`,guideNote:{guide:`listbox`,name:`indicator-icon`,example:`listbox-marker`}}],methods:[]},"listener-bindings":{declaration:`export type ListenerBindings<Handlers> = {
  [
    Name in keyof Handlers as Name extends string ? ListenerKey<Name> : never
  ]: Handlers[Name]
}`,type:`ListenerBindings<Handlers>`,description:`이벤트 이름을 v-bind로 연결할 Vue 리스너 키로 변환한 타입입니다.`,relatedTypes:[`type:7336dcbf602dcf53`]},"type:00d819cd5eb6c4fd":{declaration:`export type LinkDestination = string | object`,description:`A link destination passed unchanged to the provided link component: a URL or path, or a
route location object such as a vue-router \`RouteLocationRaw\`. Opus has no router
dependency, so the application's link component owns the object's meaning.`,relatedTypes:[]},"type:9c2e506eae776d89":{declaration:`type Listeners<Source> = ListenerProps<
  NamedKeysOnly<ComponentProps<ResolveComponent<Source>>>
>`,description:`컴포넌트에서 선언된 이벤트 이름과 콜백을 추립니다.`,relatedTypes:[`type:94e5d6d3b4ddf1e6`,`type:9c6faa8b9b18ad6f`,`type:f54006e51141b724`,`type:63571478f47b4b1a`]},"type:7336dcbf602dcf53":{declaration:"type ListenerKey<Name extends string> = `on${Capitalize<Name>}`",relatedTypes:[]},"type:c0314f11c4613438":{declaration:`export type LabeledTreeNode<ID extends string = string> = {
  readonly id: ID
  readonly parentID: ID | null
  readonly label?: string
  readonly icon?: Component
}`,relatedTypes:[]},"type:de5b3b07a50e84fe":{declaration:`interface LightboxItemBase {
  id: string
  label: string
  description?: string
  thumbnail?: string
  /** Optional download URL for the original file or a server-provided attachment. */
  downloadSrc?: string
}`,relatedTypes:[]},"type:cec2cb2af7e512f9":{declaration:`export interface LightboxMessages {
  /** Dialog title of the media viewer. */
  readonly title: string
  readonly previous: string
  readonly next: string
  readonly close: string
  /** Group of the thumbnail buttons. */
  readonly thumbnails: string
  /** Shown when the current media fails to load. */
  readonly error: string
  readonly download: string
}`,relatedTypes:[],typeSummary:`{ title, previous, next, close, thumbnails, error, download }`},"type:c6139476af318fdb":{declaration:`export interface LinkPrefetchProps {
  prefetch?: boolean | undefined
  prefetchOn?:
    PrefetchTrigger | Partial<Record<PrefetchTrigger, boolean>> | undefined
  noPrefetch?: boolean | undefined
}`,relatedTypes:[`type:2123fe32ae08a093`]},"type:e14716b2941f1c26":{declaration:`export interface LayerHostConnection {
  readonly active: boolean
  /** Validate without publication; commit once only while document ownership is unchanged. */
  preparePolicy(
    policy: LayerHostPolicy,
    participants: readonly LayerHostConnection[]
  ): Result<() => Result<void, LayerHostErrorCode>, LayerHostErrorCode>
  /** Atomically update the shared policy with every connected participant's consent. */
  reconfigure(
    policy: LayerHostPolicy,
    participants: readonly LayerHostConnection[]
  ): Result<void, LayerHostErrorCode>
  /** Revoke admission; occupied generations retain their reservation until release. */
  disconnect(): void
}`,relatedTypes:[`type:98f274ed3f246631`,`type:d92f39c85a24b151`,`type:ab7541edc7abf045`],typeSummary:`{ active, preparePolicy(), reconfigure(), disconnect() }`},"type:ba40999578ed9244":{declaration:`type LoadStatus = 'idle' | 'loading' | 'failed'`,relatedTypes:[]},"type:7444eb03dac186a7":{declaration:`interface LoadRequest {
  readonly edge: ScrollEdge
  readonly generation: number
  readonly trigger: 'automatic' | 'manual'
}`,relatedTypes:[`scroll-edge`]},"type:b51912178495ef87":{declaration:`export type ListboxValue = string | readonly string[]`,relatedTypes:[]},"type:c6d45779d0bf5236":{declaration:`export type ListboxSelectionMode = 'single' | 'multiple'`,relatedTypes:[]},"type:b33c6344b36814f6":{declaration:`export type LinearAxis = 'vertical' | 'horizontal'`,relatedTypes:[]},"type:6b5d02c2259f5197":{declaration:`export interface LinearLayoutState<ID extends StableID = StableID> {
  readonly [linearLayoutStateBrand]: true
  readonly domain: Sequence<ID>
  readonly extents: ExtentIndex
  readonly axis: LinearAxis
  readonly flow: LinearFlow
  readonly gap: number
  readonly crossOffset: number
  readonly crossExtent: number
  readonly generation: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:2680f080e8126207`,`type:65302c03e9c26494`,`type:b33c6344b36814f6`,`type:ad3824762e38a77c`],typeSummary:`{ domain, extents, axis, flow, gap, crossOffset, crossExtent, generation }`},"type:d23b2afb7ec86c9d":{declaration:`type ListenerArgs<Props, Key extends string> = Props extends unknown
  ? Parameters<Extract<Props[Key & keyof Props], Handler>>
  : never`,relatedTypes:[`type:7b8a57f95a02243b`]},"type:94e5d6d3b4ddf1e6":{declaration:`type ListenerProps<Props> = [Props] extends [never]
  ? {}
  : {
      [
        Key in Exclude<
          keyof Props & \`on\${Capitalize<string>}\`,
          keyof VNodeProps | 'on'
        > as [Listener<Props, Key>] extends [never] ? never : EventName<Key>
      ]?: Listener<Props, Key>
    }`,description:"컴포넌트 자체의 리스너 속성에서 `on` 접두사를 이벤트 이름으로 변환합니다.",relatedTypes:[`type:1e8ef5e476076170`,`type:a9320debc8d3e6b5`],typeSummary:`조건부 타입`},"type:98f274ed3f246631":{declaration:`export interface LayerHostPolicy {
  /** Identity of the complete admitted paint profile. The caller owns CSS admission. */
  readonly key: string
  /** Number of backdrop/panel pairs, including retained exits. */
  readonly capacity: number
  /**
   * Paint hosted layers in the browser top layer as manual popovers, in Core
   * layer order. Sectile keeps dismissal, focus and modality; the caller owns
   * neutralizing the UA \`[popover]\` style. Ignored without the Popover API.
   */
  readonly topLayer?: boolean
}`,relatedTypes:[],typeSummary:`{ key, capacity, topLayer? }`},"type:ab7541edc7abf045":{declaration:`export type LayerHostErrorCode =
  | 'dom.layer-host-policy'
  | 'dom.layer-host-conflict'
  | 'dom.layer-host-unavailable'
  | 'dom.layer-host-participants'
  | 'dom.layer-host-capacity'
  | 'dom.layer-host-stale'`,relatedTypes:[]},"type:de35643fd34cbddb":{declaration:`export interface ListboxTypeaheadOptions<ID extends StableID = StableID> {
  readonly textValue: (id: ID) => string
  readonly normalize?: (text: string) => string
  readonly timeoutMs?: number
  readonly now?: () => number
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:14a5a1b812347ca3":{declaration:"type Length =\n  | StyleToken<'length'>\n  | '0'\n  | `${number}${'px' | 'rem' | 'em' | '%' | 'vw' | 'vh'}`\n  | `calc(${string})`\n  | `min(${string})`\n  | `max(${string})`\n  | `clamp(${string})`",relatedTypes:[`style-token`]},"type:ad3824762e38a77c":{declaration:`export type LinearFlow = 'forward' | 'reverse'`,relatedTypes:[]},"type:1e8ef5e476076170":{declaration:`type Listener<Props, Key extends keyof Props> = (
  Props extends unknown ? (handler: DeclaredHandler<Props[Key]>) => void : never
) extends (handler: infer Value) => void
  ? Value
  : never`,relatedTypes:[`type:ee48750cdb10b25f`]},"type:0515ae4906c74076":{declaration:`type LocalStyle = Readonly<{
  color?: StyleToken<'color'>
  backgroundColor?: StyleToken<'color'>
  borderColor?: StyleToken<'color'>
  gap?: StyleToken<'length'>
  padding?: StyleToken<'length'>
  borderRadius?: StyleToken<'length'>
  fontSize?: StyleToken<'length'>
  fontFamily?: StyleToken<'font'>
  boxShadow?: StyleToken<'shadow'>
}>`,relatedTypes:[`style-token`],typeSummary:`Readonly<…>`},"type:10de346e949836bc":{declaration:`type ListenerSignature<Value> = Value extends Handler
  ? ListenerWithIgnoredReturn<Value> extends Value
    ? ListenerWithIgnoredReturn<Value>
    : Value
  : never`,relatedTypes:[`type:7b8a57f95a02243b`,`type:c54e662a8d17192d`]},"type:c54e662a8d17192d":{declaration:`type ListenerWithIgnoredReturn<Value extends Handler> = (
  ...args: Parameters<Value>
) => unknown`,relatedTypes:[`type:7b8a57f95a02243b`]}}})))()}n();export{t as default};