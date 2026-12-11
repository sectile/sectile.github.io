import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={"radar-chart":{members:[{name:`label`,type:`string`,required:!0,description:`보조 기술에 전달하는 차트 이름입니다.`,guideNote:{guide:`radar-chart`,name:`label`}},{name:`styles`,type:`ChartStyles<"line" | "area" | "point"> | undefined`,description:"`line`과 `point`로 계열의 선과 점, `area`로 채우기를 켠 계열의 면을 꾸밉니다. 계열마다 다르게 꾸밀 때는 `bySeries`의 키로 계열 ID를 사용합니다.",relatedTypes:[`chart-styles`],guideNote:{guide:`radar-chart`,name:`styles`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`플롯의 등장, 퇴장과 데이터 갱신에 Chart와 같은 애니메이션 설정을 사용합니다.`,guideNote:{guide:`radar-chart`,name:`animate`,example:`radar-chart-timeline`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`tooltip`,type:`boolean | undefined`,description:"기본 툴팁에 마크의 제목과 값을 표시합니다. `false`를 지정하면 숨깁니다.",guideNote:{guide:`radar-chart`,name:`tooltip`,example:`chart#chart-tooltip`}},{name:`data`,type:`ChartRadarDefinition<StableID>`,required:!0,description:`지표(spokes), 공통 수치 범위(domain), 지표별 값이 들어 있는 계열(series)을 전달합니다.`,relatedTypes:[`type:a86b5000e330dfd4`,`type:a807f85bc3d02e54`],guideNote:{guide:`radar-chart`,name:`data`}},{name:`legend`,type:`boolean | undefined`,description:`차트의 색과 대응하는 범례를 표시합니다.`,guideNote:{guide:`radar-chart`,name:`legend`}},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<StableID>) => unknown`,relatedTypes:[`chart-tooltip-datum`,`type:a807f85bc3d02e54`],description:'가리키거나 포커스한 마크의 제목, 값과 계열을 받아 기본 툴팁 내용을 바꿉니다. `:tooltip="false"`이면 슬롯도 표시하지 않습니다.',guideNote:{guide:`radar-chart`,name:`#tooltip`,example:`chart#chart-tooltip`}}],methods:[]},"radio-group":{members:[{name:`name`,type:`string | undefined`,description:`폼으로 보낼 선택값의 필드 이름입니다.`,guideNote:{guide:`radio-group`,name:`name`,example:`radio-form`}},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`options`,type:`readonly RadioGroupOption[]`,required:!0,description:`각 선택지의 value와 label을 전달합니다. description, icon과 disabled는 선택 사항입니다.`,relatedTypes:[`radio-group-option`],guideNote:{guide:`radio-group`,name:`options`,example:`radio-example`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`variant`,type:`"plain" | "card" | undefined`,description:`컴포넌트의 시각적 강조 방식을 선택합니다.`},{name:`orientation`,type:`"horizontal" | "vertical" | undefined`,description:`항목의 배치 방향과 그룹 내부의 방향키 탐색을 지정합니다.`,guideNote:{guide:`radio-group`,name:`orientation`,example:`radio-example`}},{name:`model-value`,type:`string | undefined`,description:`선택된 항목의 value를 읽고 변경합니다.`,guideNote:{guide:`radio-group`,name:`v-model`,example:`usage`}},{name:`default-value`,type:`string | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`disabled`,type:`boolean | undefined`,description:`그룹의 모든 선택지를 비활성화합니다.`,guideNote:{guide:`radio-group`,name:`disabled`,example:`radio-example`,default:`false`}},{name:`readonly`,type:`boolean | undefined`,description:`선택값을 유지하며 읽고 탐색할 수 있습니다.`,guideNote:{guide:`radio-group`,name:`readonly`,example:`radio-example`,default:`false`}},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: string) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`#label`,type:`() => unknown`,description:`기본 레이블을 대신할 이름이나 콘텐츠를 렌더링합니다.`},{name:`#optionLabel`,type:`(
  state: RadioGroupItemSlotProps & { option: RadioGroupOption }
) => unknown`,relatedTypes:[`type:ceb05b17e24629b4`,`radio-group-option`],description:`라디오 옵션의 레이블을 직접 렌더링합니다.`}],methods:[]},"radio-group-option":{declaration:`export interface RadioGroupOption extends SelectionOption {}`,type:`RadioGroupOption`,relatedTypes:[`type:89c8fed6c8ea8e30`]},"range-calendar":{members:[{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`range-calendar`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`DateRange | null | undefined`,description:`확정된 시작일과 종료일을 가진 날짜 범위를 연결합니다.`,relatedTypes:[`type:e289de5a19102f82`]},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`range-calendar`,name:`readonly`}},{name:`default-value`,type:`DateRange | null | undefined`,description:`시작일과 종료일로 구성한 초기 날짜 범위입니다.`,relatedTypes:[`type:e289de5a19102f82`],guideNote:{guide:`range-calendar`,name:`default-value`}},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: DateRange | null) => unknown`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`type:e289de5a19102f82`]},{name:`shift`,type:`boolean | undefined`,description:`Overrides cross-axis shifting inherited from avoidCollisions.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`default-highlighted-value`,type:`DateValue | undefined`,description:`탐색 중인 날짜를 외부에서 제어하지 않을 때 초기로 강조할 날짜입니다.`,relatedTypes:[`date-value`]},{name:`name`,type:`string | undefined`,description:`시작일과 종료일을 start와 end로 묶어서 폼에 제출할 때 사용합니다.`,guideNote:{guide:`range-calendar`,name:`name`}},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`open`,type:`boolean | undefined`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`Overrides the flip policy inherited from avoidCollisions.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => unknown`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(value: boolean) => unknown`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`@update:highlighted-value`,eventName:`update:highlightedValue`,type:`(value: DateValue) => unknown`,description:`달력에서 탐색 중인 날짜가 바뀌면 그 날짜를 전달합니다.`,relatedTypes:[`date-value`]},{name:`highlighted-value`,type:`DateValue | undefined`,description:`달력에서 키보드로 탐색 중인 날짜를 연결합니다.`,relatedTypes:[`date-value`]},{name:`reference-date`,type:`DateValue | undefined`,description:`오늘 표시와 초기 탐색의 기준이 되는 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`default-view`,type:`CalendarViewMode | undefined`,description:`날짜 달력의 초기 보기를 주, 월 또는 연도 단위로 지정합니다.`,relatedTypes:[`type:65999a21987427d1`]},{name:`min-time`,type:`TimeValue | undefined`,description:`양쪽 시간 목록에서 선택할 수 있는 가장 이른 시각입니다.`,relatedTypes:[`time-value`],guideNote:{guide:`range-calendar`,name:`min-time`}},{name:`max-time`,type:`TimeValue | undefined`,description:`양쪽 시간 목록에서 선택할 수 있는 가장 늦은 시각입니다.`,relatedTypes:[`time-value`],guideNote:{guide:`range-calendar`,name:`max-time`}},{name:`hour-step`,type:`number | undefined`,description:`시 단위 선택 간격을 지정합니다.`},{name:`minute-step`,type:`number | undefined`,description:`분 단위 선택 간격을 지정합니다.`},{name:`second-step`,type:`number | undefined`,description:`초 단위 선택 간격을 지정합니다.`},{name:`millisecond-step`,type:`number | undefined`,description:`밀리초 단위 선택 간격을 지정합니다.`},{name:`start-time`,type:`TimeValue | null | undefined`,description:`시작 시간 목록을 표시하고 선택값을 연결합니다.`,relatedTypes:[`time-value`],guideNote:{guide:`range-calendar`,name:`v-model:start-time`,example:`range-calendar-with-time`}},{name:`end-time`,type:`TimeValue | null | undefined`,description:`종료 시간 목록을 표시하고 선택값을 연결합니다.`,relatedTypes:[`time-value`],guideNote:{guide:`range-calendar`,name:`v-model:end-time`,example:`range-calendar-with-time`}},{name:`time-precision`,type:`TimeFieldPrecision | undefined`,description:`양쪽 시간 목록에 사용할 정밀도를 지정합니다.`,relatedTypes:[`type:8c162af4784fa045`],guideNote:{guide:`range-calendar`,name:`time-precision`}},{name:`@update:start-time`,eventName:`update:startTime`,type:`(time: TimeValue | null) => void`,description:`확정한 시작 시각을 전달합니다.`,relatedTypes:[`time-value`]},{name:`@update:end-time`,eventName:`update:endTime`,type:`(time: TimeValue | null) => void`,description:`확정한 종료 시각을 전달합니다.`,relatedTypes:[`time-value`]},{name:`week-starts-on`,type:`1 | 3 | 4 | 2 | 5 | 6 | 7 | undefined`,description:`한 주의 첫 요일을 지정합니다. 1은 월요일, 7은 일요일입니다.`},{name:`max-scan`,type:`number | undefined`,description:`선택 가능한 날짜를 찾을 때 검사할 후보의 최대 개수를 지정합니다.`},{name:`unavailable`,type:`((value: DateValue) => boolean) | undefined`,description:"콜백이 `true`를 반환한 날짜를 선택 불가로 표시합니다.",relatedTypes:[`date-value`]},{name:`max`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 늦은 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`min`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 이른 날짜를 지정합니다.`,relatedTypes:[`date-value`]}],methods:[]},rating:{members:[{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`rating`,name:`disabled`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`string | undefined`,description:`현재 값을 외부 상태와 연결합니다.`},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`rating`,name:`readonly`}},{name:`default-value`,type:`string | undefined`,description:`처음 표시할 별점입니다.`,guideNote:{guide:`rating`,name:`default-value`}},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`items`,type:`readonly string[]`,required:!0,description:`선택 가능한 별점 값입니다.`,guideNote:{guide:`rating`,name:`items`}},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`label`,type:`string | undefined`,description:`평가할 대상의 이름입니다.`,guideNote:{guide:`rating`,name:`label`}},{name:`icon`,type:`Component | undefined`,description:`각 점수에 사용할 모양입니다.`,guideNote:{guide:`rating`,name:`icon`,example:`rating-icons`,default:`Star`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`}],methods:[],description:`A score is a horizontal radio group over ordered values, shown as icons.`},"reorder-feedback":{members:[{name:`interaction`,type:`ReorderInteractionSnapshot<ID>`,required:!0,description:`현재 이동 조작의 원본, 포인터 위치, 배치 후보가 담긴 상태를 전달합니다.`,relatedTypes:[`reorder-interaction`]},{name:`lift-class`,type:`string | undefined`,description:`이동을 시작한 항목의 미리보기 요소에 적용할 CSS 클래스입니다.`},{name:`pointer-origin`,type:`{ x: number; y: number } | undefined`,description:`드래그 미리보기의 위치를 계산할 최초 포인터 좌표입니다.`},{name:`#lift`,type:`(props: { id: ID; label: string; count: number }) => unknown`,description:`이동 중인 항목의 식별자, 이름, 개수를 받아 미리보기를 렌더링합니다.`},{name:`#lift-handle`,type:`(props: { id: ID; label: string; count: number }) => unknown`,description:`포인터를 따라가는 카드에 손잡이 모양을 표시합니다.`,guideNote:{guide:`reorder`,name:`#lift-handle`}}],methods:[]},"reorder-grid-item":{members:[{name:`value`,type:`ID`,required:!0,description:`순서 변경에서 이 항목을 식별하는 값을 지정합니다.`},{name:`items`,type:`readonly ID[]`,required:!0,description:`배치 계산에 사용할 항목의 현재 순서를 식별자 목록으로 전달합니다.`},{name:`parent-id`,type:`ID | null`,required:!0,description:"트리에서 항목이 속한 부모를 지정합니다. 최상위 항목에는 `null`을 사용합니다."},{name:`pointer-source-id`,type:`ID | null | undefined`,description:`포인터로 이동을 시작한 항목의 식별자를 지정합니다.`},{name:`#default`,type:`(props: {
  value: string
  position: number
  level: number
  setSize: number
  disabled: boolean
  selected: boolean
  selectable: boolean
  toggleSelected(): void
}) => any`,description:`드래그 중 그리드 셀과 인접 여백을 하나의 드롭 위치로 연결합니다.`,typeSummary:`(props: { value, position, level, setSize, disabled, selected, selectable, toggleSelected() }) => any`}],methods:[]},"reorder-group":{members:[{name:`as`,type:`string | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`},{name:`layout`,type:`"horizontal" | "grid" | "wrap" | "list" | undefined`,description:`순서를 조정할 항목들을 목록, 그리드, 가로 또는 줄바꿈 배치로 표시합니다.`},{name:`preview-item-class`,type:`string | undefined`,description:`이동 위치를 보여 주는 미리보기 항목에 적용할 CSS 클래스입니다.`},{name:`parent-id`,type:`NoInfer<ID> | null | undefined`,description:"트리에서 항목이 속한 부모를 지정합니다. 최상위 항목에는 `null`을 사용합니다."},{name:`tree-nodes`,type:`readonly TreeNodeInput<ID>[] | undefined`,description:`트리 미리보기의 계층을 구성할 노드 목록을 전달합니다.`,relatedTypes:[`type:f8984eddfd8db417`]},{name:`framed`,type:`boolean | undefined`,description:`순서 변경 영역에 패널 테두리와 배경을 표시합니다.`},{name:`min-rows`,type:`number | undefined`,description:`표시할 항목 수가 적을 때도 목록에 확보할 최소 행 수를 지정합니다.`},{name:`interaction`,type:`ReorderInteractionSnapshot<ID> | undefined`,description:`현재 이동 조작의 원본, 포인터 위치, 배치 후보가 담긴 상태를 전달합니다.`,relatedTypes:[`reorder-interaction`]},{name:`get-preview-state`,type:`| (() =>
      | { readonly ok: false; readonly error: SectileError<CoreErrorCode> }
      | { readonly ok: true; readonly value: SequenceReorderState<NoInfer<ID>> }
      | { readonly ok: true; readonly value: TreeReorderState<NoInfer<ID>> })
  | undefined`,description:`현재 드래그 후보를 표시하는 데 사용할 순서 또는 트리 상태를 반환합니다.`,relatedTypes:[`type:cf4337478b28377d`,`type:8d008efdafedd382`,`type:e1917c573052bdcc`,`type:357de78bd198a377`],typeSummary:`(() => { ok: false, error } | { ok: true, value } | { ok: true, value }) | undefined`},{name:`#default`,type:`(scope: { items: readonly { id: ID; level: number }[] }) => unknown`,description:`목록과 그리드의 예상 배치를 Vue TransitionGroup으로 표시합니다.`},{name:`#preview`,type:`(props: { id: ID; level: number }) => unknown`,description:`미리보기 항목의 식별자와 계층 깊이를 받아 내용을 렌더링합니다.`},{name:`#preview-handle`,type:`(props: { id: ID; level: number }) => unknown`,description:`예상 배치에 손잡이 모양을 표시합니다.`,guideNote:{guide:`reorder`,name:`#preview-handle`}}],methods:[]},"reorder-interaction":{declaration:`export interface ReorderInteraction<ID extends StableID = StableID> {
  readonly sourceID: ID | null
  readonly sourceIDs?: readonly ID[]
  readonly input: 'pointer' | 'keyboard' | null
  readonly target: TreeReorderDropTarget<ID> | null
  readonly allowed: boolean
  readonly clientPoint: {
    readonly x: number
    readonly y: number
  } | null
}`,type:`ReorderInteractionSnapshot<ID>`,relatedTypes:[`type:a807f85bc3d02e54`,`type:4053e0b2e5c9cb98`],typeSummary:`{ sourceID, sourceIDs?, input: 'pointer' | 'keyboard' | null, target, allowed, clientPoint }`},"reorder-interaction-change":{declaration:`export interface ReorderInteractionChange<ID extends StableID = StableID> {
  readonly type: 'start' | 'preview' | 'commit' | 'cancel' | 'end'
  readonly interaction: ReorderInteractionSnapshot<ID>
  /** Present on commit; controlled owners may accept the proposal later. */
  readonly accepted?: boolean
}`,type:`ReorderInteractionChange<ID>`,relatedTypes:[`type:a807f85bc3d02e54`,`reorder-interaction`]},ruler:{members:[{name:`start`,type:`number | undefined`,description:`눈금이 시작하는 좌표입니다. 음수로 시작해 0을 눈금 가운데에 둘 수 있습니다.`,guideNote:{guide:`ruler`,name:`start`,example:`ruler-scale`,default:`0`}},{name:`end`,type:`number`,required:!0,description:`눈금이 끝나는 좌표입니다. 시작 좌표보다 큰 값을 지정합니다.`,guideNote:{guide:`ruler`,name:`end`,example:`ruler-scale`}},{name:`orientation`,type:`"horizontal" | "vertical" | undefined`,description:`가로 또는 세로 방향으로 눈금을 배치합니다.`,guideNote:{guide:`ruler`,name:`orientation`,example:`ruler-scale`,default:`horizontal`}},{name:`step`,type:`number | undefined`,description:`눈금 사이의 간격입니다. 생략하면 표시 공간에 맞춰 정합니다.`,guideNote:{guide:`ruler`,name:`step`,example:`ruler-scale`}},{name:`major-every`,type:`number | undefined`,description:`몇 번째 눈금마다 긴 선과 라벨을 표시할지 정합니다.`,guideNote:{guide:`ruler`,name:`major-every`,example:`ruler-scale`,default:`5`}},{name:`unit`,type:`string | undefined`,description:`눈금의 단위를 한 곳에 표시합니다.`,guideNote:{guide:`ruler`,name:`unit`,example:`ruler-scale`}},{name:`label`,type:`string | undefined`,description:`눈금 그래픽의 접근성 이름입니다.`,guideNote:{guide:`ruler`,name:`label`,example:`ruler-scale`}},{name:`format-label`,type:`((value: number) => string) | undefined`,description:`큰 눈금의 값을 받아 표시할 문자열을 반환합니다.`,guideNote:{guide:`ruler`,name:`format-label`,example:`ruler-scale`}}],methods:[]},"type:d92f39c85a24b151":{declaration:`export type Result<T, Code extends string = CoreErrorCode> =
  | {
      readonly ok: true
      readonly value: T
    }
  | {
      readonly ok: false
      readonly error: SectileError<Code>
    }`,relatedTypes:[`type:8d008efdafedd382`,`type:cf4337478b28377d`]},"type:aac44cfe9821d68f":{declaration:`export interface ReinitializeOptions {
  readonly preserve?: {
    readonly touched?: boolean
    readonly validation?: boolean
    readonly submission?: boolean
  }
}`,relatedTypes:[]},"type:dc436ef5caf462e0":{declaration:`export type RectSide = 'top' | 'right' | 'bottom' | 'left'`,relatedTypes:[]},"type:a06fc31ada83397d":{declaration:`export type RectAlign = 'start' | 'center' | 'end'`,relatedTypes:[]},"type:ad8c66384a7254ea":{declaration:`export interface ReorderItemSlotProps<ID extends string = string> {
  readonly value: ID
  readonly position: number
  readonly level: number
  readonly setSize: number
  readonly disabled: boolean
  /** Whether the item is in the root's \`multiple\` selection. */
  readonly selected: boolean
  /** Whether the item can join or leave the selection: the root takes \`multiple\` and neither is disabled. */
  readonly selectable: boolean
  /** Adds the item to the selection or removes it, as the selection gestures do; for an item's own checkbox. */
  toggleSelected(): void
}`,relatedTypes:[],typeSummary:`{ value, position, level, setSize, disabled, selected, selectable, toggleSelected() }`},"type:9b607670dba54089":{declaration:`export type ReorderOrientation = 'horizontal' | 'vertical'`,relatedTypes:[]},"type:f24ba1435c19f6e1":{declaration:`export interface ReorderRootSlotProps<ID extends string = string> {
  readonly items: readonly ID[]
  readonly disabled: boolean
  readonly interaction: ReorderInteractionSnapshot<ID>
  getPreviewState: SequenceReorderConnection<ID>['getPreviewState']
  cancelInteraction(): void
  refreshDropTarget(): void
}`,relatedTypes:[`reorder-interaction`,`type:9d7df0b855f1c2f8`]},"type:ceb05b17e24629b4":{declaration:`export interface RadioGroupItemSlotProps {
  readonly value: string
  readonly checked: boolean
  readonly highlighted: boolean
  readonly disabled: boolean
}`,relatedTypes:[]},"type:85aaaea660ce9a6f":{declaration:`export interface RangePickerRootSlotProps<
  Value extends DateRange | DateTimeRange | null
> extends PickerRootSlotProps<Value> {
  readonly rangeAnchor: DateValue | null
}`,relatedTypes:[`type:e289de5a19102f82`,`date-time-range`,`type:6a73f428bc5f85cd`,`date-value`]},"type:dcb39cae14658ee7":{declaration:`export interface RangePickerContentSlotProps<
  Value extends DateRange | DateTimeRange | null
> extends PickerContentSlotProps<Value> {
  readonly rangeAnchor: DateValue | null
}`,relatedTypes:[`type:e289de5a19102f82`,`date-time-range`,`type:588c942a0a3466c1`,`date-value`]},"type:4ae6b4517ea90021":{declaration:`export interface Rect extends Point, Size {}`,relatedTypes:[`type:47f28a62521ba566`,`type:5eba9013031be7bf`]},"type:f2a5d25cf5bf6fcf":{declaration:`export interface RulerProps extends ScaleProps {
  start?: number | undefined
  end: number
  orientation?: 'horizontal' | 'vertical' | undefined
}`,relatedTypes:[`type:60378fd0d0fd8ee3`]},"type:884b64a1fb0a6785":{declaration:`export interface RevisionSnapshot<State> {
  readonly revision: number
  readonly state: State
}`,relatedTypes:[]},"type:6875ec22d74d19b3":{declaration:`export interface ResolvedChartLayer<ID extends StableID = StableID> {
  readonly id: ID
  readonly kind: ChartLayerDefinition['kind']
  readonly profile: ChartProfile
  readonly label?: string
  readonly xAxis?: ID
  readonly yAxis?: ID
  readonly projection: 'exact' | 'density' | 'heatmap-aggregate'
  readonly reduction?: ChartHeatmapReduction
  readonly barPlacement?: ChartBarPlacement
  /** Compact boundaries between connected observations in an explicitly gapped line. */
  readonly lineRuns?: Uint32Array
  readonly interpolation?: 'step-after'
  readonly sizing?: Readonly<{
    readonly maximumRadius: number
    readonly domainMaximum: number
    readonly largestRadius: number
  }>
  readonly heatmap?: ChartHeatmapGeometry
  readonly candlestickBody?: Readonly<{
    readonly ratio: number
    readonly maximum: number
  }>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:a00bb3a55b0b671c`,`type:c01d69f22ee76571`,`type:b1c842bd7ea8ea6b`,`type:a2215b0bce1ae86b`,`type:0b6c4d5e9ca2751a`],typeSummary:`{ id, kind, profile, label?, xAxis?, yAxis?, projection: 'exact' | 'density' | 'heatmap-aggregate', reduction?, … }`},"type:2c945f96a2a98ce1":{declaration:`export interface ResolvedChartAxis<ID extends StableID = StableID> {
  readonly id: ID
  readonly orientation: ChartAxisOrientation
  readonly side?: ChartAxisSide
  readonly scale: ChartScaleKind
  readonly domain: ResolvedChartAxisDomain
  readonly ticks: number
  readonly label?: string
  readonly unit?: UnitID
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6fe7727478e853dc`,`type:28f89ca6b542ddd9`,`type:e186a7a62b1af0b8`,`type:960267d515dce69c`,`type:0f21087d8121a715`],typeSummary:`{ id, orientation, side?, scale, domain, ticks, label?, unit? }`},"type:08eb6c760ca8959b":{declaration:`type Rows<Row extends object> = Pick<ChartRowsProps<Row>, 'data' | 'getId'>`,relatedTypes:[`type:3f005d58b89b5084`]},"type:12a70567345c8547":{declaration:`type RegisteredComponentName = keyof {
  [
    Name in keyof GlobalComponents as string extends Name ? never : Name & string
  ]: unknown
}`,description:"Vue의 `GlobalComponents`에 이름으로 등록한 컴포넌트의 이름입니다.",relatedTypes:[]},"type:63571478f47b4b1a":{declaration:`export type ResolveComponent<Source> = Source extends PublicComponentName &
  keyof PublicComponentTypes
  ? PublicComponentTypes[Source]
  : Source extends keyof GlobalComponents
    ? GlobalComponents[Source]
    : Source`,description:`이름을 해당 Vue 컴포넌트 타입으로 해석합니다. 컴포넌트를 직접 넘기면 그 타입을 사용합니다.`,relatedTypes:[`type:28c1383c1f939cc4`,`type:068df5ed9a85f365`]},"type:960267d515dce69c":{declaration:`export type ResolvedChartAxisDomain = Exclude<ChartAxisDomain, 'auto'>`,relatedTypes:[`type:2471ffc5e7af094e`]},"type:325cb1c4ad848ba0":{declaration:`export interface Rgba8 {
  readonly red: number
  readonly green: number
  readonly blue: number
  readonly alpha: number
}`,relatedTypes:[]},"type:68f77ab35e3cbf7f":{declaration:`interface ReorderInteractionConnection<ID extends StableID, State> {
  getInteractionSnapshot(): ReorderInteractionSnapshot<ID>
  getPreviewState(): Result<State>
  cancelInteraction(): void
  refreshDropTarget(): void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`reorder-interaction`,`type:d92f39c85a24b151`]},"type:a880b3a8ce8c2846":{declaration:`interface ReorderHostOptions<ID extends StableID> {
  readonly root: HTMLElement
  readonly orientation?: ReorderOrientation
  readonly disabled?: boolean
  readonly controlled?: boolean
  readonly handleOnly?: boolean
  readonly label?: string
  readonly roleDescription?: string
  readonly onUpdate?: () => void
  readonly keyboardMode?: 'immediate' | 'preview'
  readonly getSourceIDs?: (primaryID: ID) => readonly ID[] | undefined
  /**
   * Requests that an item join or leave the caller's move selection, which \`getSourceIDs\` then reads. A primary
   * press with Ctrl or Meta on an enabled item outside its handles and native controls, or Shift+Space on a focused
   * item, asks for the toggle instead of starting a move. The connection keeps no selection of its own.
   */
  readonly onSelectionToggle?: (id: ID) => void
  readonly onInteractionChange?: (change: ReorderInteractionChange<ID>) => void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:9b607670dba54089`,`reorder-interaction-change`],typeSummary:`{ root, orientation?, disabled?, controlled?, handleOnly?, label?, roleDescription?, onUpdate?(), … }`},"type:10f3dd6f3fb0d120":{declaration:`export type ReadingDirection = 'ltr' | 'rtl'`,relatedTypes:[]},"type:e84db6424ce10810":{declaration:`type RoleSettings = {
  button: Pick<Settings, 'size' | 'appearance' | 'buttonLayout' | 'shape'> & {
    width?: 'fit' | 'block'
  }
  field: Pick<Settings, 'size' | 'layout'> & {
    appearance?: 'outline' | 'soft'
  }
  'selection-panel': {
    width?: 'fit' | 'trigger'
  }
  'choice-row': never
  'overlay-surface': Pick<Settings, 'presentation'>
}`,relatedTypes:[`type:b8640d61f51e27c7`],typeSummary:`{ button, field, 'selection-panel', 'choice-row', 'overlay-surface' }`},"type:3a699de3f0dd6802":{declaration:`export interface RadialSegmentDatum<ID extends StableID = StableID> {
  readonly id: ID
  readonly value: number
  readonly innerRadius?: number
  readonly outerRadius?: number
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:46f3b8428cf83305":{declaration:`type Result<Output> = SuccessResult<Output> | FailureResult`,description:`검증에 성공하면 출력값을, 실패하면 문제 목록을 받습니다.`,relatedTypes:[`type:8ccf7da731041adf`,`type:082f7f39491adc4d`]}}})))()}n();export{t as default};