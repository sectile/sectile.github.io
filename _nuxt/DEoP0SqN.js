import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={"heatmap-chart":{members:[{name:`data`,type:`readonly Datum[]`,required:!0,description:`열, 행과 수치를 담은 관측값 배열입니다. 기본 필드는 x, y, value입니다.`,guideNote:{guide:`heatmap-chart`,name:`data`}},{name:`get-id`,type:`((row: NoInfer<Datum>) => ChartID) | undefined`,description:`행의 고유 키를 반환합니다. 생략하면 행의 id 또는 배열 인덱스를 사용합니다.`,relatedTypes:[`type:696b3a94bf60f220`],guideNote:{guide:`heatmap-chart`,name:`get-id`}},{name:`label`,type:`string`,required:!0,description:`보조 기술에 전달하는 차트 이름입니다.`,guideNote:{guide:`heatmap-chart`,name:`label`}},{name:`styles`,type:`ChartStyles<"cell"> | undefined`,description:"`scale.low`, `scale.mid`, `scale.high`는 값의 색상 척도를 정합니다. `cell`로 셀의 여백과 모서리를 바꿀 수 있습니다.",relatedTypes:[`chart-styles`],guideNote:{guide:`heatmap-chart`,name:`styles`,example:`basic-example`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`플롯의 등장, 퇴장과 데이터 갱신에 Chart와 같은 애니메이션 설정을 사용합니다.`,guideNote:{guide:`heatmap-chart`,name:`animate`,example:`heatmap-chart-timeline`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`tooltip`,type:`boolean | undefined`,description:"기본 툴팁에 마크의 제목과 값을 표시합니다. `false`를 지정하면 숨깁니다.",guideNote:{guide:`heatmap-chart`,name:`tooltip`,example:`chart#chart-tooltip`}},{name:`x`,type:`ChartFieldAxis<NoInfer<Datum>, ChartID> | undefined`,description:`필드, 스케일, 범위, 눈금과 단위 등 축의 표시 방식을 지정합니다.`,relatedTypes:[`type:e875ae18a7d1004c`,`type:696b3a94bf60f220`],guideNote:{guide:`heatmap-chart`,name:`x`}},{name:`y`,type:`ChartFieldAxis<NoInfer<Datum>, ChartID> | undefined`,description:`필드, 스케일, 범위, 눈금과 단위 등 축의 표시 방식을 지정합니다.`,relatedTypes:[`type:e875ae18a7d1004c`,`type:696b3a94bf60f220`],guideNote:{guide:`heatmap-chart`,name:`y`}},{name:`value`,type:`ChartValueField<NoInfer<Datum>> | undefined`,description:`셀의 색을 정할 수치 필드입니다.`,relatedTypes:[`type:2fca2342d5b27c23`],guideNote:{guide:`heatmap-chart`,name:`value`}},{name:`value-label`,type:`string | undefined`,description:`색 범례와 툴팁에 사용할 값의 이름입니다.`,guideNote:{guide:`heatmap-chart`,name:`value-label`}},{name:`reduction`,type:`ChartHeatmapReduction | undefined`,description:`같은 셀에 있는 관측값을 합계, 평균, 최솟값 또는 최댓값으로 집계합니다.`,relatedTypes:[`type:b1c842bd7ea8ea6b`],guideNote:{guide:`heatmap-chart`,name:`reduction`}},{name:`legend`,type:`boolean | undefined`,description:`차트의 색과 대응하는 범례를 표시합니다.`,guideNote:{guide:`heatmap-chart`,name:`legend`}},{name:`format-tick`,type:`ChartTickFormatter | undefined`,description:`축의 눈금 텍스트를 바꿉니다. undefined는 기본 서식을, 빈 문자열은 숨김을 의미합니다.`,relatedTypes:[`type:1684157262b37af5`],guideNote:{guide:`heatmap-chart`,name:`format-tick`}},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<StableID>) => unknown`,relatedTypes:[`chart-tooltip-datum`,`type:a807f85bc3d02e54`],description:'가리키거나 포커스한 마크의 제목, 값과 계열을 받아 기본 툴팁 내용을 바꿉니다. `:tooltip="false"`이면 슬롯도 표시하지 않습니다.',guideNote:{guide:`heatmap-chart`,name:`#tooltip`,example:`chart#chart-tooltip`}}],methods:[]},"hierarchy-chart":{members:[{name:`label`,type:`string`,required:!0,description:`보조 기술에 전달하는 차트 이름입니다.`,guideNote:{guide:`hierarchy-chart`,name:`label`}},{name:`styles`,type:`ChartStyles<"slice" | "tile"> | undefined`,description:"팔레트는 트리맵의 최상위 그룹에 배정됩니다. `tile`은 트리맵 타일, `slice`는 선버스트 조각의 외형을 바꿉니다.",relatedTypes:[`chart-styles`],guideNote:{guide:`hierarchy-chart`,name:`styles`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`플롯의 등장, 퇴장과 데이터 갱신에 Chart와 같은 애니메이션 설정을 사용합니다.`,guideNote:{guide:`hierarchy-chart`,name:`animate`,example:`hierarchy-chart-timeline`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`tooltip`,type:`boolean | undefined`,description:"기본 툴팁에 마크의 제목과 값을 표시합니다. `false`를 지정하면 숨깁니다.",guideNote:{guide:`hierarchy-chart`,name:`tooltip`,example:`chart#chart-tooltip`}},{name:`data`,type:`readonly ChartHierarchyNode<StableID>[]`,required:!0,description:`고유 ID, 부모 ID, 이름과 가중치를 담은 노드 배열입니다.`,relatedTypes:[`type:1d85bbe2b1f391cd`,`type:a807f85bc3d02e54`],guideNote:{guide:`hierarchy-chart`,name:`data`}},{name:`layout`,type:`"treemap" | "sunburst" | undefined`,description:`트리맵(treemap) 또는 선버스트(sunburst)를 지정합니다.`,guideNote:{guide:`hierarchy-chart`,name:`layout`}},{name:`root-id`,type:`ChartID | undefined`,description:`현재 화면에서 루트로 사용할 노드의 ID입니다.`,relatedTypes:[`type:696b3a94bf60f220`],guideNote:{guide:`hierarchy-chart`,name:`root-id`}},{name:`visible-depth`,type:`number | undefined`,description:`루트 아래에 표시할 계층 깊이입니다.`,guideNote:{guide:`hierarchy-chart`,name:`visible-depth`}},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<StableID>) => unknown`,relatedTypes:[`chart-tooltip-datum`,`type:a807f85bc3d02e54`],description:'가리키거나 포커스한 마크의 제목, 값과 계열을 받아 기본 툴팁 내용을 바꿉니다. `:tooltip="false"`이면 슬롯도 표시하지 않습니다.',guideNote:{guide:`hierarchy-chart`,name:`#tooltip`,example:`chart#chart-tooltip`}}],methods:[]},"histogram-chart":{members:[{name:`label`,type:`string`,required:!0,description:`보조 기술에 전달하는 차트 이름입니다.`,guideNote:{guide:`histogram-chart`,name:`label`}},{name:`styles`,type:`ChartStyles<"bar"> | undefined`,description:"`bar`로 구간 막대의 폭, 색, 모서리를 바꿉니다. `byId`의 키는 해당 구간의 하한입니다.",relatedTypes:[`chart-styles`],guideNote:{guide:`histogram-chart`,name:`styles`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`플롯의 등장, 퇴장과 데이터 갱신에 Chart와 같은 애니메이션 설정을 사용합니다.`,guideNote:{guide:`histogram-chart`,name:`animate`,example:`histogram-chart-timeline`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`tooltip`,type:`boolean | undefined`,description:"기본 툴팁에 마크의 제목과 값을 표시합니다. `false`를 지정하면 숨깁니다.",guideNote:{guide:`histogram-chart`,name:`tooltip`,example:`chart#chart-tooltip`}},{name:`data`,type:`readonly number[]`,required:!0,description:`구간별로 집계할 원본 수치 배열입니다.`,guideNote:{guide:`histogram-chart`,name:`data`}},{name:`bin-width`,type:`number | undefined`,description:`양수 구간 너비입니다. 생략하면 관측값에서 계산합니다. 한 번에 표시하는 구간 수에 맞춰 너비를 늘릴 수 있습니다.`,guideNote:{guide:`histogram-chart`,name:`bin-width`}},{name:`x-axis`,type:`ChartAxisOptions | undefined`,description:`축의 범위, 눈금 수, 라벨과 단위를 설정합니다.`,relatedTypes:[`type:5edfb849ce8b7a0f`],guideNote:{guide:`histogram-chart`,name:`x-axis`}},{name:`y-axis`,type:`ChartAxisOptions | undefined`,description:`축의 범위, 눈금 수, 라벨과 단위를 설정합니다.`,relatedTypes:[`type:5edfb849ce8b7a0f`],guideNote:{guide:`histogram-chart`,name:`y-axis`}},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<StableID>) => unknown`,relatedTypes:[`chart-tooltip-datum`,`type:a807f85bc3d02e54`],description:'가리키거나 포커스한 마크의 제목, 값과 계열을 받아 기본 툴팁 내용을 바꿉니다. `:tooltip="false"`이면 슬롯도 표시하지 않습니다.',guideNote:{guide:`histogram-chart`,name:`#tooltip`,example:`chart#chart-tooltip`}}],methods:[]},"host-portal":{members:[{name:`to`,type:`HostPortalTarget | undefined`,description:`콘텐츠를 렌더링할 포털 대상을 지정합니다.`,relatedTypes:[`type:2de0414f434ca250`]},{name:`disabled`,type:`boolean | undefined`,description:`포털 이동을 끄고 현재 위치에 콘텐츠를 렌더링합니다.`},{name:`defer`,type:`boolean | undefined`,description:`같은 렌더링 주기에서 포털 대상이 준비된 뒤 콘텐츠를 옮깁니다.`}],methods:[]},"host-provider":{members:[{name:`direction`,type:`HostDirection | undefined`,description:`하위 컴포넌트에 전달할 글의 방향입니다.`,relatedTypes:[`type:fb76f16a3d3bc41b`],guideNote:{guide:`host-provider`,name:`direction`}},{name:`portal-target`,type:`HostPortalTarget | undefined`,description:`포털을 연결할 DOM 요소 또는 CSS 선택자입니다. 포털을 렌더링하기 전에 대상 요소를 마운트합니다.`,relatedTypes:[`type:2de0414f434ca250`],guideNote:{guide:`host-provider`,name:`portal-target`,example:`host-provider-modal-portal`}},{name:`create-id`,type:`HostIdGenerator | undefined`,description:`하위 컴포넌트가 사용하는 식별자를 생성할 함수를 지정합니다.`,relatedTypes:[`type:957fc23b2c4d6983`]},{name:`layer-host`,type:`MaybeRefOrGetter<LayerHostConnection | null | undefined>`,description:`하위 오버레이에서 사용할 레이어 호스트를 지정합니다.`,relatedTypes:[`type:e14716b2941f1c26`]},{name:`active`,type:`MaybeRefOrGetter<boolean> | undefined`,description:`이 호스트의 하위 컴포넌트가 상호작용할 수 있는 상태인지 지정합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`이 Provider에서 설정한 상태나 동작을 사용해야 하는 하위 컴포넌트를 배치합니다.`}],methods:[]},"type:f14f2a791a8e8149":{declaration:`type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6`,relatedTypes:[]},"type:6c166b75d9a69617":{declaration:`export interface HierarchicalMessages {
  /** Disclosure button that shows or hides the children of one tree item. */
  readonly subitems: (label: string) => string
  /** Name of the tree select search input outside a form field. */
  readonly search: string
  /** Placeholder of the tree select input without a \`placeholder\`. */
  readonly searchOrSelect: string
  /** Tree select search without matches. */
  readonly noResults: string
  /** Placeholder of the cascade select without a \`placeholder\`. */
  readonly selectItem: string
  /** Description of a read-only cascade select trigger. */
  readonly readOnly: string
}`,relatedTypes:[],typeSummary:`{ subitems(), search, searchOrSelect, noResults, selectItem, readOnly }`},"type:2de0414f434ca250":{declaration:`export type HostPortalTarget = string | HTMLElement`,relatedTypes:[]},"type:46aa80516d198fcd":{declaration:`export interface HostProviderProps {
  readonly direction?: HostDirection
  readonly portalTarget?: HostPortalTarget
  readonly createId?: HostIdGenerator
  /** Undefined inherits the parent; null requires managed admission that is not yet available. */
  readonly layerHost?: MaybeRefOrGetter<LayerHostConnection | null | undefined>
  /** Suspend native presentation without changing descendant accepted models. */
  readonly active?: MaybeRefOrGetter<boolean>
}`,relatedTypes:[`type:fb76f16a3d3bc41b`,`type:2de0414f434ca250`,`type:957fc23b2c4d6983`,`type:e14716b2941f1c26`]},"type:fb76f16a3d3bc41b":{declaration:`export type HostDirection = 'ltr' | 'rtl'`,relatedTypes:[]},"type:957fc23b2c4d6983":{declaration:`export type HostIdGenerator = () => string`,relatedTypes:[]},"type:7b8a57f95a02243b":{declaration:`type Handler = (...args: never[]) => unknown`,relatedTypes:[]},"type:5d0ca3d6d0576962":{declaration:`export interface HostConnection {
  disconnect(): void
  refresh(force?: boolean): void
  getProjection(): {
    readonly generation: number
  }
  getColumnSizeState(): DataTableColumnSizeState
  setHeaderCellAttributes?(
    element: HTMLTableCellElement,
    options: HeaderReference
  ): void
  setColumnHeaderAttributes?(element: HTMLElement, options: HeaderReference): void
  registerRow(
    element: HTMLElement,
    options: {
      readonly rowID: TabularRowID | TabularGroupID
      readonly expectedProjectionGeneration?: number
    }
  ): {
    readonly ok: boolean
    readonly value?: () => void
  }
  registerCell(
    element: HTMLElement,
    options: {
      readonly cell: TabularCellAddress
      readonly expectedProjectionGeneration?: number
    }
  ): {
    readonly ok: boolean
    readonly value?: () => void
  }
  bindSortTrigger(
    element: HTMLElement,
    options: {
      readonly columnID: string
      readonly comparator: string
    }
  ): () => void
  bindFilterControl(
    element: HTMLInputElement | HTMLSelectElement,
    options: unknown
  ): () => void
  bindSelectionControl?(element: HTMLElement, options: unknown): () => void
  bindRowSelectionControl?(element: HTMLElement, options: unknown): () => void
  bindBulkSelectionControl(element: HTMLElement, options: unknown): () => void
  bindDisclosure?(element: HTMLElement, options: unknown): () => void
  bindRowDisclosure?(element: HTMLElement, options: unknown): () => void
  bindEditor(
    element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
    options: unknown
  ): () => void
  bindColumnResizeHandle(element: HTMLElement, options: unknown): () => void
  syncControlledValues?(values: Readonly<Record<string, unknown>>): {
    readonly ok: boolean
  }
}`,relatedTypes:[`type:8ea7e9ef5026a0d9`,`type:5eaa47894eb24b18`,`type:9a43641e8202c666`,`type:014b91a6a62a2652`,`type:37bc3dc878d3f76a`],typeSummary:`{ disconnect(), refresh(), getProjection(), getColumnSizeState(), setHeaderCellAttributes?(), setColumnHeaderAttributes?(), registerRow(), registerCell(), … }`},"type:5eaa47894eb24b18":{declaration:`type HeaderReference =
  | {
      readonly columnID: TabularColumnID
      readonly headerNodeID?: never
    }
  | {
      readonly headerNodeID: TabularHeaderNodeID
      readonly columnID?: never
    }`,relatedTypes:[`type:af1a64b39be9b727`,`type:8de03ed497922000`]}}})))()}n();export{t as default};