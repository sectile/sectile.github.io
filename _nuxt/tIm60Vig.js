import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={"navigation-menu":{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`탐색 영역의 접근성 이름입니다.`,guideNote:{guide:`navigation-menu`,name:`label`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`default-highlighted-value`,type:`string | null | undefined`,description:`강조 항목을 외부에서 제어하지 않을 때 처음 강조할 값을 지정합니다.`},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`@invoke`,eventName:`invoke`,type:`(_value: string) => any`,description:`항목을 실행하면 해당 항목의 값을 전달합니다.`},{name:`current`,type:`string | undefined`,description:`현재 페이지 링크의 id입니다. 링크에 aria-current가 적용됩니다. 단계별 하위 메뉴에서는 상위 분류도 함께 강조됩니다.`,guideNote:{guide:`navigation-menu`,name:`current`,example:`navigation-menu-current-page`}},{name:`text-value`,type:`((id: string) => string) | undefined`,description:`텍스트 기반 항목 탐색과 필터링에 사용할 값을 지정합니다.`},{name:`@update:open`,eventName:`update:open`,type:`(never) | (((_value: boolean) => any) & ((open: boolean) => void))`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`is-item-disabled`,type:`((id: string) => boolean) | undefined`,description:"콜백이 `true`를 반환한 항목을 비활성화합니다."},{name:`presentation`,type:`"menu" | undefined | "popover"`,description:"`menu`는 단계별 하위 메뉴를 펼치고, `popover`는 하위 링크를 하나의 패널에 그룹별로 표시합니다.",guideNote:{guide:`navigation-menu`,name:`presentation`,default:`menu`}},{name:`items`,type:`NavigationMenuItems | readonly NavigationMenuEntry[]`,required:!0,description:`항목에 id와 label을 지정하고 href 또는 to로 연결합니다. 하위 메뉴는 children에 배치합니다.`,relatedTypes:[`type:8a400b7141133b88`,`navigation-menu-entry`],guideNote:{guide:`navigation-menu`,name:`items`}},{name:`open`,type:`undefined | boolean | undefined`,description:'`presentation="popover"`에서 팝오버의 열림 상태를 연결합니다.',guideNote:{guide:`navigation-menu`,name:`v-model:open`}},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`#default`,type:`(props: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`단계별 메뉴를 직접 구성할 때 열린 경로, 강조 항목, 비활성 상태를 받습니다.`,guideNote:{guide:`navigation-menu`,name:`#default`}},{name:`#label`,type:`(state: {
  entry: NavigationMenuEntry
  open: boolean
}) => VNode<RendererNode, RendererElement, { [key: string]: any }>[]`,relatedTypes:[`navigation-menu-entry`],description:`팝오버를 여는 상위 항목의 entry와 open 상태를 받아 버튼의 이름이나 아이콘을 구성합니다.`,guideNote:{guide:`navigation-menu`,name:`#label`},typeSummary:`(state: { entry: NavigationMenuEntry; open: boolean; }) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]`}],methods:[]},"navigation-menu-entry":{declaration:`export interface NavigationMenuEntry extends LinkPrefetchProps {
  id: string
  label: string
  href?: string
  to?: LinkDestination
  external?: boolean
  description?: string
  icon?: Component
  disabled?: boolean
  children?: readonly NavigationMenuEntry[]
}`,type:`NavigationMenuEntry`,relatedTypes:[`type:c6139476af318fdb`,`type:00d819cd5eb6c4fd`],typeSummary:`{ id, label, href?, to?, external?, description?, icon?, disabled?, … }`},"navigation-menu-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`value`,type:`string`,required:!0,description:`이 트리거에 연결할 탐색 메뉴의 식별자를 지정합니다.`},{name:`#default`,type:`(props: MenuItemSlotProps) => VNodeChild`,relatedTypes:[`type:d748f5e8dda38a9f`],description:`컨트롤을 실행하거나 콘텐츠를 여는 버튼입니다.`}],methods:[]},"number-field":{members:[{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`number-field`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`model-value`,type:`string | null | undefined`,description:`확정된 숫자 문자열을 외부 상태에 연결합니다.`,guideNote:{guide:`number-field`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`확정값은 표시하고 편집은 막습니다.`,guideNote:{guide:`number-field`,name:`readonly`}},{name:`default-value`,type:`string | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`native`,type:`boolean | undefined`,description:`브라우저의 네이티브 숫자 입력 요소를 사용합니다.`},{name:`required`,type:`boolean | undefined`,description:`값을 입력하거나 선택해야 한다는 제약을 적용합니다.`},{name:`clearable`,type:`boolean | undefined`,description:"입력값을 비우고 모델에 `null`을 전달할 수 있게 합니다.",guideNote:{guide:`number-field`,name:`clearable`}},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`},{name:`unit`,type:`string | undefined`,description:`입력창 안쪽 끝에 표시할 단위입니다. 모델과 제출에는 숫자 문자열이 사용됩니다.`,guideNote:{guide:`number-field`,name:`unit`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`placeholder`,type:`string | undefined`,description:`입력창이 비었을 때 허용되는 숫자의 예를 표시합니다.`,guideNote:{guide:`number-field`,name:`placeholder`,example:`basic-example`}},{name:`min`,type:`string | undefined`,description:`확정할 수 있는 최솟값입니다.`,guideNote:{guide:`number-field`,name:`min`}},{name:`max`,type:`string | undefined`,description:`확정할 수 있는 최댓값입니다.`,guideNote:{guide:`number-field`,name:`max`}},{name:`evaluate`,type:`((expression: string) => Result<NumericExpressionResult>) | undefined`,description:`입력한 수식 문자열을 평가하고 숫자 값 또는 오류 결과를 반환합니다.`,relatedTypes:[`type:d92f39c85a24b151`,`type:3afa3c2934bae522`]},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: string | null) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`}],methods:[{name:`getText`,type:`() => string | null`,description:`현재 입력 요소에 표시된 문자열을 반환합니다.`},{name:`commitValue`,type:`(value: string | null) => Promise<NumberFieldEditResult>`,relatedTypes:[`type:c8c0bdd9a8803bf3`],description:`지정한 값을 필드에 확정하고 처리 결과를 반환합니다.`},{name:`clear`,type:`() => Promise<NumberFieldEditResult>`,relatedTypes:[`type:c8c0bdd9a8803bf3`],description:`현재 입력 값을 지웁니다.`},{name:`stepBy`,type:`(delta: string) => Promise<NumberFieldEditResult>`,relatedTypes:[`type:c8c0bdd9a8803bf3`],description:`인스턴스에서 현재 값에 지정한 증감량을 적용합니다.`,guideNote:{guide:`number-field`,name:`stepBy(delta)`}}]},"type:9b7bb2b1f09b25f5":{declaration:`type NodeID<Stages extends readonly ChartFlowStage[]> =
  Stages[number]['nodes'][number]['id']`,relatedTypes:[`type:316f29040085f3c0`]},"type:f2572e50b1a133d2":{declaration:`export interface NavigationMessages {
  /** Scrolls an overflowing document tab strip back by one tab. */
  readonly previousTab: string
  /** Scrolls an overflowing document tab strip forward by one tab. */
  readonly nextTab: string
  /** Name of the pagination landmark. */
  readonly pagination: string
  /** Name of one page button. */
  readonly page: (page: number) => string
  readonly firstPage: string
  readonly previousPage: string
  readonly nextPage: string
  readonly lastPage: string
  /** Name of a navigation menu shown as a popover without a label. */
  readonly menu: string
  /** Stepper action that returns to the previous step. */
  readonly previousStep: string
  /** Stepper action that moves to the next step. */
  readonly nextStep: string
}`,relatedTypes:[],typeSummary:`{ previousTab, nextTab, pagination, page(), firstPage, previousPage, nextPage, lastPage, … }`},"type:8a400b7141133b88":{declaration:`type NavigationMenuItems = readonly NavigationMenuEntry[] | MenuNodes`,relatedTypes:[`navigation-menu-entry`,`type:852acb7c47e404af`]},"type:3afa3c2934bae522":{declaration:`export interface NumericExpressionResult {
  readonly expression: string
  readonly value: string
}`,relatedTypes:[]},"type:c8c0bdd9a8803bf3":{declaration:`export type NumberFieldEditResult =
  | {
      readonly status: 'accepted'
      readonly value: string | null
    }
  | {
      readonly status: 'rejected'
      readonly reason:
        | 'unavailable'
        | 'disabled'
        | 'readonly'
        | 'composing'
        | 'busy'
        | 'invalid'
        | 'refused'
    }`,relatedTypes:[],typeSummary:`{ status: 'accepted', value } | { status: 'rejected', reason: 'unavailable' | 'disabled' | 'readonly' | 'composing' | 'busy' | 'invalid' | 'refused' }`},"type:b96978b5be5ab243":{declaration:`type Numeric = number | null | undefined`,relatedTypes:[]},"type:9c6faa8b9b18ad6f":{declaration:`export type NamedKeysOnly<Value> = {
  [
    Key in keyof Value as string extends Key
      ? never
      : number extends Key
        ? never
        : symbol extends Key
          ? never
          : Key
  ]: Value[Key]
}`,description:`선언에 개별 이름이 지정된 키를 골라냅니다.`,relatedTypes:[]},"type:849041f03c42974a":{declaration:`export type NativeFileListErrorCode =
  | 'dom.file-input-capability-missing'
  | 'dom.file-input-file-invalid'
  | 'dom.file-input-write-failed'
  | 'dom.file-input-rollback-failed'
  | 'dom.file-input-disconnected'`,relatedTypes:[]},"type:0ef5ebd7d49162de":{declaration:`export type NormalizedChartCoordinateDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> =
  | NormalizedChartCartesianCoordinateDefinition<Datum, ID>
  | ChartRadialCoordinateDefinition`,relatedTypes:[`type:a807f85bc3d02e54`,`type:7399cad6d5bfcdfe`,`type:bcea8a0745fc85e6`]},"type:2af28e189e2a0b3e":{declaration:'export interface NavigationMenuRootProps extends MenuRootProps {\n  /** The item for the current page: its link gets `aria-current="page"`, and it and its ancestors get `data-current`. */\n  readonly current?: string\n}',relatedTypes:[`type:3b9270359b89c4e3`]},"type:7399cad6d5bfcdfe":{declaration:`export interface NormalizedChartCartesianCoordinateDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> {
  readonly kind: 'cartesian'
  readonly axes: readonly NormalizedChartAxisDefinition<Datum, ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:088192f4e35a3e61`]},"type:088192f4e35a3e61":{declaration:`export interface NormalizedChartAxisDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends Omit<ChartAxisDefinition<Datum, ID>, 'domain'> {
  readonly domain: ChartAxisDomain
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:bac619cb4ffcd294`,`type:2471ffc5e7af094e`]}}})))()}n();export{t as default};