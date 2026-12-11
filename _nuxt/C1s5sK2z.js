import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={"table-cell":{declaration:`export type TableCell<
  Cells extends WireCells<Cells> = TabularCellRecord,
  ID extends string = ColumnID<Cells>
> = {
  [Key in ID]: {
    columnID: Key
    column: TableColumn<Key>
    row: TableRow<Cells>
    value: CellValue<Cells, Key>
  }
}[ID]`,type:`TableCell<Cells, ID>`,relatedTypes:[`type:4fc3b9b95f0e1477`,`type:ac9109859120fec9`,`type:a6e2db2f99f378e7`,`table-column`,`table-row`,`type:b2b06a1ecff2e084`],typeSummary:`{ columnID: Key; column: TableColumn<Key>; row: TableRow<Cells>; value: CellValue<Cells, Key>; }`},"table-column":{declaration:`export interface TableColumn<ID extends string = string> {
  id: ID
  label: string
  align?: 'start' | 'center' | 'end'
}`,type:`TableColumn<ID>`,relatedTypes:[]},"table-data":{declaration:`export interface TableData<
  Cells extends WireCells<Cells> = TabularCellRecord,
  ID extends string = ColumnID<Cells>
> {
  readonly rows: readonly TableRow<Cells>[]
  readonly columns: readonly TableColumn<ID>[]
}`,type:`TableData<Cells, ID>`,relatedTypes:[`type:4fc3b9b95f0e1477`,`type:ac9109859120fec9`,`type:a6e2db2f99f378e7`,`table-row`,`table-column`]},"table-row":{declaration:`export interface TableRow<Cells extends WireCells<Cells> = TabularCellRecord> {
  id: string
  cells: Cells
}`,type:`TableRow<Cells>`,relatedTypes:[`type:4fc3b9b95f0e1477`,`type:ac9109859120fec9`]},tabs:{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`string | undefined`,description:`선택된 탭의 식별자를 연결합니다.`,guideNote:{guide:`tabs`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`default-value`,type:`string | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`orientation`,type:`"horizontal" | "vertical" | undefined`,description:`항목이나 조작 영역의 가로 또는 세로 방향을 지정합니다.`},{name:`@highlight`,eventName:`highlight`,type:`(_value: string | null) => any`,description:"키보드나 포인터로 강조한 항목의 값을 전달합니다. 강조가 해제되면 `null`을 받습니다."},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`@activate`,eventName:`activate`,type:`(_value: string) => any`,description:`항목을 활성화할 때 해당 조작에 대한 정보를 전달합니다.`},{name:`activation-mode`,type:`TabsActivationMode | undefined`,description:`포커스만으로 탭을 활성화할지, 키로 확정할지 지정합니다.`,relatedTypes:[`type:7ec9ab8a44ce4937`],guideNote:{guide:`tabs`,name:`activation-mode`}},{name:`@close-request`,eventName:`closeRequest`,type:`(value: string) => void`,description:`닫으려는 탭의 value를 전달합니다. 사용하는 화면에서 탭을 닫고 다음 활성 탭을 선택합니다.`,guideNote:{guide:`tabs`,name:`@close-request`}},{name:`@reorder-request`,eventName:`reorderRequest`,type:`(values: readonly string[]) => void`,description:"드래그 또는 <kbd>Alt</kbd>+<kbd>방향키</kbd>가 요청한 `value` 순서를 전달합니다. 사용하는 화면에서 `items`에 새 순서를 반영합니다.",guideNote:{guide:`tabs`,name:`@reorder-request`}},{name:`items`,type:`readonly (string | TabbedItem)[]`,required:!0,description:`탭의 value, label, description과 disabled를 지정합니다. icon으로 탭 이름 앞에 아이콘을 표시합니다.`,relatedTypes:[`type:8669a72f182b7d82`],guideNote:{guide:`tabs`,name:`items`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`variant`,type:`"segmented" | "document" | undefined`,description:"`document`는 편집기용 가로 탭입니다. Workspace의 작업 영역에 배치할 수 있습니다.",guideNote:{guide:`tabs`,name:`variant`}},{name:`#panel`,type:`(state: { item: TabbedItem }) => VNodeChild`,relatedTypes:[`type:8669a72f182b7d82`],description:`현재 탭의 item으로 콘텐츠를 직접 구성합니다.`,guideNote:{guide:`tabs`,name:`#panel`}},{name:`#actions`,type:`(state: Pick<TabsRootSlotProps, "disabled" | "readonly">) => VNodeChild`,relatedTypes:[`type:38a45bd2df060bd1`],description:`작업 탭 목록 옆에 새 탭처럼 목록 전체에 적용되는 동작을 놓습니다.`,guideNote:{guide:`tabs`,name:`#actions`}},{name:`#empty`,type:`() => VNodeChild`,description:`열린 작업 탭이 없을 때 표시할 본문입니다.`,guideNote:{guide:`tabs`,name:`#empty`}}],methods:[]},"tabular-edit-trigger":{members:[{name:`@click`,eventName:`click`,type:`(event: MouseEvent) => any`,description:`편집 트리거의 클릭 이벤트를 전달합니다.`},{name:`#default`,type:`(props: {}) => any`,description:`편집할 값과 셀 끝의 연필 아이콘을 표시합니다. 텍스트 편집기를 열면 현재 값 전체를 선택합니다.`}],methods:[]},"tabular-filter-popover":{members:[{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`value`,type:`string | undefined`,description:`선택 또는 필터 조작이 대상으로 삼을 값을 연결합니다.`},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`#default`,type:`(scope: { value: string }) => unknown`,description:`표의 열 머리글에서 필터 편집 패널을 엽니다.`}],methods:[]},"tabular-group-selection-aggregate":{declaration:`export interface TabularGroupSelectionAggregate {
  readonly scope: TabularGroupSelectionScope
  readonly totalLeafCount: number
  readonly selectedLeafCount: number
}`,type:`TabularGroupSelectionAggregate`,relatedTypes:[`type:81e4d99901b97e0a`]},"tabular-rows":{members:[{name:`#default`,type:`(props: {}) => any`,description:`키가 유지되는 행을 정렬하거나 펼칠 때 위치 전환을 적용합니다.`}],methods:[],description:`직접 구성한 행의 key를 유지하면 정렬이나 펼치기에서 같은 행이 새 위치로 이동합니다.`},"tabular-row-selection":{declaration:`export type TabularRowSelection =
  | {
      readonly kind: 'explicit-rows'
      readonly rowIDs: readonly TabularRowID[]
    }
  | {
      readonly kind: 'all-matching'
      readonly sourceGeneration: number
      readonly queryRevision: number
      readonly excludedRowIDs: readonly TabularRowID[]
    }`,type:`TabularRowSelection`,relatedTypes:[`type:9a43641e8202c666`],typeSummary:`{ kind: 'explicit-rows', rowIDs } | { kind: 'all-matching', sourceGeneration, queryRevision, excludedRowIDs }`},"tabular-source-options":{declaration:`export interface TabularSourceOptions<Row extends TabularRow = TabularRow> {
  readonly columns: TabularColumnSchema['columns']
  readonly headers?: TabularColumnSchema['headers']
  readonly source: DataSource<TabularRequest, TabularSourceResult<Row>>
}`,type:`TabularSourceOptions<Row>`,relatedTypes:[`type:58f5354b9816ee79`,`type:d73fb767580a2964`,`data-source`,`type:66b05d5b1f74657e`,`tabular-source-result`]},"tabular-source-result":{declaration:`export type TabularSourceResult<Row extends TabularRow = TabularRow> = Omit<
  TabularResponseInput<Row>,
  'columns' | 'headers'
>`,type:`TabularSourceResult<Row>`,relatedTypes:[`type:58f5354b9816ee79`,`type:2ed7112426d4ea4a`]},"tags-input":{members:[{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`readonly string[] | undefined`,description:`태그 배열을 외부에서 읽거나 변경합니다.`,guideNote:{guide:`tags-input`,name:`v-model`}},{name:`default-value`,type:`readonly string[] | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`input-value`,type:`string | undefined`,description:`아직 등록하지 않은 입력 내용을 연결합니다.`,guideNote:{guide:`tags-input`,name:`v-model:input-value`}},{name:`default-input-value`,type:`string | undefined`,description:`아직 태그로 추가하지 않은 입력의 초기 문자열을 지정합니다.`},{name:`remove-label`,type:`TagsInputRemoveLabelResolver | undefined`,description:`개별 태그 제거 버튼의 접근성 이름을 지정합니다.`,relatedTypes:[`type:e9f22e8e5a889da5`]},{name:`split-paste`,type:`boolean | undefined`,description:`쉼표 또는 줄바꿈으로 나뉜 텍스트를 여러 태그로 추가합니다.`,guideNote:{guide:`tags-input`,name:`split-paste`}},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`tags-input`,name:`disabled`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`tags-input`,name:`readonly`}},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`variant`,type:`"outline" | "soft" | undefined`,description:`컴포넌트의 시각적 강조 방식을 선택합니다.`},{name:`placeholder`,type:`string | undefined`,description:`추가할 태그의 입력창이 비었을 때 표시합니다.`,guideNote:{guide:`tags-input`,name:`placeholder`,example:`basic-example`,default:`태그 추가`}},{name:`reorderable`,type:`boolean | undefined`,description:`칩의 이동 손잡이를 표시합니다.`,guideNote:{guide:`tags-input`,name:`reorderable`}},{name:`max-tags`,type:`number | undefined`,description:`한 번에 등록할 수 있는 태그 수를 제한합니다.`,guideNote:{guide:`tags-input`,name:`max-tags`}},{name:`normalize`,type:`((value: string) => string) | undefined`,description:`추가할 태그에 적용할 정규화 함수입니다.`,guideNote:{guide:`tags-input`,name:`normalize`}},{name:`allow-duplicate`,type:`boolean | undefined`,description:`같은 값을 가진 태그의 추가를 허용합니다.`},{name:`@paste`,eventName:`paste`,type:`(added: readonly string[], skipped: readonly string[]) => any`,description:"`split-paste`로 붙여넣으면 추가한 태그와 제외한 값을 차례로 받습니다.",guideNote:{guide:`tags-input`,name:`@paste`,example:`tags-input-paste`}},{name:`@update:input-value`,eventName:`update:inputValue`,type:`(value: string) => any`,description:`입력 중인 문자열이 바뀌면 새 값을 전달합니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: readonly string[]) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`#tag-icon`,type:`(state: { tag: string }) => unknown`,description:`tag를 받아 칩 이름 앞에 장식 아이콘을 표시합니다.`,guideNote:{guide:`tags-input`,name:`#tag-icon`}}],methods:[]},"temporal-display-formats":{declaration:`export type TemporalDisplayFormats = Partial<Record<DisplayPart, CivilDateFormat>>`,type:`Partial<Record<DisplayPart, CivilDateFormat>>`,relatedTypes:[`type:dc6f293f90090b59`,`type:51fb2b25be42fb89`]},"temporal-input-formats":{declaration:`export interface TemporalInputFormats {
  date?:
    | {
        order?: DateFieldFormatOptions['order']
        separator?: string
      }
    | undefined
  time?:
    | {
        hourCycle?: TimeFieldHourCycle
        separator?: string
        fractionSeparator?: string
        dayPeriodPosition?: 'before' | 'after'
        dayPeriods?: readonly [string, string]
      }
    | undefined
  dateTime?: Pick<DateTimeFieldFormatOptions, 'order' | 'separator'> | undefined
}`,type:`TemporalInputFormats`,relatedTypes:[`type:c6de0b38e9e6f230`,`type:4d4b9eb28e76dad5`,`type:beb7b2e692cc81c8`],typeSummary:`{ date?, time?, dateTime? }`},"temporal-provider":{members:[{name:`reference-date`,type:`DateValue | undefined`,description:`날짜 입력과 달력의 공통 기준일입니다.`,relatedTypes:[`date-value`],guideNote:{guide:`temporal-provider`,name:`reference-date`}},{name:`formatting`,type:`Partial<TemporalFormatterOptions> | undefined`,description:`locale과 timeZone으로 날짜 순서, 숫자, 시간제와 기준일의 시간대를 설정합니다. 기본값은 en-US와 UTC이며, UIAppProvider의 locale이 있으면 그 locale을 씁니다.`,relatedTypes:[`type:99a96e9912209b72`],guideNote:{guide:`temporal-provider`,name:`formatting`}},{name:`formats`,type:`Partial<Record<DisplayPart, CivilDateFormat>> | undefined`,description:`yearMonth, year, month, day, weekday, date, dateTime에 Intl 옵션을 지정해 달력과 선택값의 표시를 바꿉니다.`,relatedTypes:[`type:dc6f293f90090b59`,`type:51fb2b25be42fb89`],guideNote:{guide:`temporal-provider`,name:`formats`}},{name:`input-formats`,type:`TemporalInputFormats | undefined`,description:`날짜 순서, 구분자, 시간제 등 입력과 확정 서식을 지정합니다. 생략한 값은 상위 Provider 또는 로케일에서 가져옵니다.`,relatedTypes:[`temporal-input-formats`],guideNote:{guide:`temporal-provider`,name:`input-formats`}},{name:`reference-instant`,type:`number | undefined`,description:`Provider의 시간대로 기준 날짜를 계산할 시점을 Unix 밀리초로 지정합니다.`}],methods:[]},"temporal-provider-props":{declaration:`export interface TemporalProviderProps {
  formatting?: Partial<TemporalFormatterOptions>
  formats?: TemporalDisplayFormats
  inputFormats?: TemporalInputFormats
  referenceDate?: DateValue
  referenceInstant?: number
}`,type:`TemporalProviderProps`,relatedTypes:[`type:99a96e9912209b72`,`temporal-display-formats`,`temporal-input-formats`,`date-value`]},"theme-definition":{declaration:`export interface ThemeDefinition {
  readonly colorScheme?: 'light' | 'dark' | 'normal' | undefined
  readonly tokens?: ThemeOverrides | undefined
}`,type:`ThemeDefinition`,relatedTypes:[`theme-overrides`]},"theme-overrides":{declaration:`export type ThemeOverrides = {
  readonly [
    Key in ThemeTokenName
  ]?: (typeof styleTokens)[Key]['kind'] extends keyof ThemeValues
    ? ThemeValues[(typeof styleTokens)[Key]['kind']]
    : never
}`,type:`ThemeOverrides`,relatedTypes:[`type:bea187c53edec411`,`type:d2463226199029d9`]},"theme-provider":{members:[{name:`theme`,type:`ThemeDefinition | undefined`,description:`defineTheme에서 정의한 색과 밀도 토큰을 현재 범위에 적용합니다.`,relatedTypes:[`theme-definition`],guideNote:{guide:`theme-provider`,name:`theme`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => unknown`,description:`이 Provider에서 설정한 상태나 동작을 사용해야 하는 하위 컴포넌트를 배치합니다.`}],methods:[]},"time-field":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`id`,type:`string | undefined`,description:`입력 요소의 id를 지정합니다. 외부 레이블에서 입력과 연결할 때 사용할 수 있습니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`time-field`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`inline`,type:`boolean | undefined`,description:`시간 목록을 화면에 직접 배치합니다. 선택한 시각은 폼에 제출할 수 있습니다.`,guideNote:{guide:`time-field`,name:`inline`,example:`time-picker-inline`,default:`false`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`TimeValue | null | undefined`,description:"확정된 시간 객체 또는 `null`을 연결합니다.",relatedTypes:[`time-value`],guideNote:{guide:`time-field`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`time-field`,name:`readonly`}},{name:`default-value`,type:`TimeValue | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`,relatedTypes:[`time-value`]},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: TimeValue | null) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`time-value`]},{name:`anchor`,type:`HTMLElement | null | undefined`,description:`Positioned roots prefer this element over a rendered Anchor or Trigger.`},{name:`shift`,type:`boolean | undefined`,description:`Overrides cross-axis shifting inherited from avoidCollisions.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`format`,type:`TimeFieldFormat | undefined`,description:`createTimeFieldFormat으로 입력과 시간 목록의 형식을 지정합니다.`,relatedTypes:[`time-field-format`],guideNote:{guide:`time-field`,name:`format`}},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`open`,type:`boolean | undefined`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`Overrides the flip policy inherited from avoidCollisions.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => any`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(open: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`close-on-interact-outside`,type:`boolean | undefined`,description:`팝업 바깥을 조작하면 팝업을 닫습니다.`},{name:`hover`,type:`PopoverHover | undefined`,description:`Also open from a pointer resting on the Trigger, with timing from \`createPopoverHover\`. Such an
opening closes once the pointer has left the Trigger and the content and focus is not inside
it, and it neither takes nor returns focus unless focus moved inside. Clicks and keys keep
their behavior.`,relatedTypes:[`type:a22f1047619208a7`]},{name:`@after-close`,eventName:`afterClose`,type:`() => any`,description:`팝업을 닫는 절차가 완료되면 호출됩니다.`},{name:`@interact-outside`,eventName:`interactOutside`,type:`(event: InteractOutsideEvent) => any`,description:`팝업 바깥에서 일어난 상호작용을 전달합니다.`,relatedTypes:[`type:380f36bc14cb14df`]},{name:`close-on-escape`,type:`boolean | undefined`,description:`<kbd>Escape</kbd>를 누르면 팝업을 닫습니다.`},{name:`arrow-padding`,type:`number | undefined`,description:`팝업 화살표가 팝업 양 끝에 닿지 않도록 여백을 픽셀로 지정합니다.`},{name:`modal`,type:`boolean | undefined`,description:`팝업이 열려 있는 동안 바깥 영역의 조작을 제한하는 모달 모드를 켭니다.`},{name:`described-by`,type:`string | null | undefined`,description:`Omit for the compound Description ID; null removes optional description association.`},{name:`initial-focus`,type:`HTMLElement | undefined`,description:`팝업이 열릴 때 먼저 포커스를 받을 요소를 지정합니다.`},{name:`auto-focus`,type:`boolean | undefined`,description:`팝업이 열릴 때 내부로 포커스를 자동으로 옮길지 지정합니다.`},{name:`restore-focus`,type:`boolean | undefined`,description:`팝업이 닫힐 때 이전 포커스로 돌아갈지 지정합니다.`},{name:`restore-focus-target`,type:`HTMLElement | null | undefined`,description:`Explicit initiating element; null uses the ordinary Trigger fallback.`},{name:`trap-focus`,type:`boolean | undefined`,description:`팝업이 열려 있는 동안 <kbd>Tab</kbd> 이동을 내부에 가둡니다.`},{name:`interact-outside-exclusions`,type:`readonly HTMLElement[] | undefined`,description:`팝업 바깥에 있어도 닫기 조건에서 제외할 요소를 지정합니다.`},{name:`portal`,type:`boolean | undefined`,description:`팝업의 시간 목록을 포털에 렌더링합니다.`,guideNote:{guide:`time-field`,name:`portal`,example:`time-picker-portal`,default:`false`}},{name:`picker`,type:`boolean | undefined`,description:`시간 목록을 팝업으로 연결합니다.`,guideNote:{guide:`time-field`,name:`picker`,example:`time-picker-seconds`,default:`false`}},{name:`precision`,type:`TimeFieldPrecision | undefined`,description:`편집과 시간 목록에서 사용할 시간 정밀도를 지정합니다.`,relatedTypes:[`type:8c162af4784fa045`],guideNote:{guide:`time-field`,name:`precision`}},{name:`max`,type:`TimeValue | undefined`,description:`확정할 수 있는 가장 늦은 시각을 지정합니다.`,relatedTypes:[`time-value`]},{name:`min`,type:`TimeValue | undefined`,description:`확정할 수 있는 가장 이른 시각을 지정합니다.`,relatedTypes:[`time-value`]},{name:`hour-step`,type:`number | undefined`,description:`시 단위 선택 간격을 지정합니다.`},{name:`minute-step`,type:`number | undefined`,description:`분 단위 선택 간격을 지정합니다.`},{name:`second-step`,type:`number | undefined`,description:`초 단위 선택 간격을 지정합니다.`},{name:`millisecond-step`,type:`number | undefined`,description:`밀리초 단위 선택 간격을 지정합니다.`},{name:`clearable`,type:`boolean | undefined`,description:`확정된 값을 비울 수 있는 지우기 버튼을 표시합니다.`},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`}],methods:[{name:`select`,type:`() => void`,description:`편집 입력에 표시된 시각 문자열 전체를 선택합니다.`},{name:`focus`,type:`(options?: FocusOptions | undefined) => void`,description:`노출된 컨트롤에 프로그래밍 방식으로 포커스를 옮깁니다.`},{name:`requestClose`,type:`(reason?: PopupCloseReason | undefined) => void`,relatedTypes:[`type:e4c6e8b4d5622532`],description:"Closes the picker popup; `closeRequest` reports `reason`, which defaults to `'programmatic'`."},{name:`selectChoice`,type:`(part: TimeFieldFormatPart, choice: number) => boolean`,relatedTypes:[`type:6e7865b4cf40b7da`],description:`시간 목록의 항목을 프로그래밍 방식으로 선택합니다.`}]},"time-field-format":{declaration:`export interface TimeFieldFormat {
  readonly [timeFieldFormatBrand]: true
  readonly precision: TimeFieldPrecision
  readonly hourCycle: TimeFieldHourCycle
  readonly order: readonly TimeFieldFormatPart[]
  readonly literals: readonly string[]
  readonly digits: FieldDigits
  readonly dayPeriods?: readonly [string, string]
}`,type:`TimeFieldFormat`,relatedTypes:[`type:8c162af4784fa045`,`type:4d4b9eb28e76dad5`,`type:6e7865b4cf40b7da`,`type:488b74f81ae06553`],typeSummary:`{ precision, hourCycle, order, literals, digits, dayPeriods? }`},timer:{members:[{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`auto-start`,type:`boolean | undefined`,description:`타이머가 초기화되면 바로 시작합니다.`},{name:`countdown`,type:`boolean | undefined`,description:`시간을 남은 시간 기준으로 표시하는 카운트다운 모드를 사용합니다.`},{name:`start-ms`,type:`number | undefined`,description:`타이머가 시작할 시간 값을 밀리초로 지정합니다.`},{name:`target-ms`,type:`number | null | undefined`,description:`타이머가 도달해야 할 목표 시간 값을 밀리초로 지정합니다.`},{name:`interval-ms`,type:`number | undefined`,description:`타이머 값을 갱신하는 간격을 밀리초로 지정합니다.`},{name:`@tick`,eventName:`tick`,type:`TimerTickHandler`,description:`타이머가 갱신될 때 새 시간값을 밀리초로 전달합니다.`,relatedTypes:[`type:3661d2a6e7f63db7`]},{name:`@complete`,eventName:`complete`,type:`TimerCompleteHandler`,description:`타이머가 완료 시점에 도달하면 호출됩니다.`,relatedTypes:[`type:0031a4a12d525641`]},{name:`@running-change`,eventName:`runningChange`,type:`TimerRunningChangeHandler`,description:"실행 여부가 바뀌면 새 실행 여부와, 바꾼 동작 또는 목표 도달을 뜻하는 `complete`를 차례로 받습니다.",relatedTypes:[`type:92c738aea4c852fe`]},{name:`#controls`,type:`(state: TimerSlotProps) => VNodeChild`,relatedTypes:[`type:dbe8803f8c97a7fe`],description:"`running`, `completed` 등의 상태를 사용해 시작, 정지, 초기화 버튼을 배치합니다.",guideNote:{guide:`timer`,name:`#controls`,example:`timer-countdown`}},{name:`#footer`,type:`(state: TimerSlotProps) => VNodeChild`,relatedTypes:[`type:dbe8803f8c97a7fe`],description:`타이머 아래에 진행 중이나 완료 등의 상태를 표시합니다.`,guideNote:{guide:`timer`,name:`#footer`,example:`timer-countdown`}},{name:`#display`,type:`(state: TimerSlotProps) => VNodeChild`,relatedTypes:[`type:dbe8803f8c97a7fe`],description:"`valueMs`로 현재 시간을 받아 표시 형식이나 마크업을 직접 구성합니다.",guideNote:{guide:`timer`,name:`#display`}}],methods:[]},"timer-action-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`action`,type:`TimerAction`,required:!0,description:`이 트리거로 실행할 타이머 동작을 지정합니다.`,relatedTypes:[`type:ace9b5f3c8d7c585`]}],methods:[]},"time-range-field":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`time-range-field`,name:`disabled`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`TimeRange | null | undefined`,description:`시작과 종료 시각을 포함한 범위 객체입니다.`,relatedTypes:[`type:6fdb400f7940d427`],guideNote:{guide:`time-range-field`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`time-range-field`,name:`readonly`}},{name:`default-value`,type:`TimeRange | null | undefined`,description:`두 입력에 처음 표시할 시간을 전달합니다.`,relatedTypes:[`type:6fdb400f7940d427`],guideNote:{guide:`time-range-field`,name:`default-value`}},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: TimeRange | null) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`type:6fdb400f7940d427`]},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`unmount-on-exit`,type:`boolean | undefined`,description:`선택 창이 닫힌 뒤 시간 목록을 제거합니다.`,guideNote:{guide:`time-range-field`,name:`unmount-on-exit`,default:`true`}},{name:`format`,type:`TimeFieldFormat | undefined`,description:`createTimeFieldFormat으로 두 입력과 시간 목록의 형식을 지정합니다.`,relatedTypes:[`time-field-format`],guideNote:{guide:`time-range-field`,name:`format`}},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`open`,type:`boolean | undefined`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => void`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(value: boolean) => void`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`@after-close`,eventName:`afterClose`,type:`() => void`,description:`팝업을 닫는 절차가 완료되면 호출됩니다.`},{name:`@interact-outside`,eventName:`interactOutside`,type:`InteractOutsideHandler`,description:`팝업 바깥에서 일어난 상호작용을 전달합니다.`,relatedTypes:[`type:b8131dbdc40e6e52`]},{name:`close-on-escape`,type:`boolean | undefined`,description:`<kbd>Escape</kbd>를 누르면 팝업을 닫습니다.`},{name:`portal`,type:`boolean | undefined`,description:`시작과 종료 시간 목록을 포털에 표시합니다.`,guideNote:{guide:`time-range-field`,name:`portal`,default:`false`}},{name:`picker`,type:`boolean | undefined`,description:`시작과 종료 시각을 고르는 선택 창을 연결합니다.`,guideNote:{guide:`time-range-field`,name:`picker`,example:`basic-example`,default:`false`}},{name:`precision`,type:`TimeFieldPrecision | undefined`,description:"시간의 표시 및 편집 정밀도입니다. `minute`, `second`, `millisecond`를 지정할 수 있습니다.",relatedTypes:[`type:8c162af4784fa045`],guideNote:{guide:`time-range-field`,name:`precision`}},{name:`start-label`,type:`string | undefined`,description:`시작 값 입력에 접근성 이름을 지정합니다.`},{name:`end-label`,type:`string | undefined`,description:`종료 값 입력에 접근성 이름을 지정합니다.`},{name:`max`,type:`TimeValue | undefined`,description:`확정할 수 있는 가장 늦은 시각을 지정합니다.`,relatedTypes:[`time-value`]},{name:`min`,type:`TimeValue | undefined`,description:`확정할 수 있는 가장 이른 시각을 지정합니다.`,relatedTypes:[`time-value`]},{name:`hour-step`,type:`number | undefined`,description:`시 단위 선택 간격을 지정합니다.`},{name:`minute-step`,type:`number | undefined`,description:`분 단위 선택 간격을 지정합니다.`},{name:`second-step`,type:`number | undefined`,description:`초 단위 선택 간격을 지정합니다.`},{name:`millisecond-step`,type:`number | undefined`,description:`밀리초 단위 선택 간격을 지정합니다.`},{name:`clearable`,type:`boolean | undefined`,description:`확정된 값을 비울 수 있는 지우기 버튼을 표시합니다.`},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: TimeRangeFieldRootSlotProps) => VNodeChild`,relatedTypes:[`type:e1858a5e5299518e`],description:`선택값과 현재 탐색 상태를 받아 구성 부품을 직접 배치합니다.`}],methods:[]},"time-range-field-end-input":{members:[],methods:[]},"time-range-field-start-input":{members:[],methods:[]},"timer-running-change-cause":{declaration:`export type TimerRunningChangeCause = TimerAction | 'complete'`,type:`TimerRunningChangeCause`,description:"The action that started or stopped the timer, or `complete` when a tick reached the target.",relatedTypes:[`type:ace9b5f3c8d7c585`]},"time-value":{declaration:`export interface TimeValue {
  readonly hour: number
  readonly minute: number
  readonly second: number
  readonly millisecond: number
}`,type:`TimeValue`,relatedTypes:[]},toast:{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`value`,type:`string`,required:!0,description:`이 요소가 표시하는 알림의 식별자를 지정합니다.`},{name:`icon`,type:`Component | undefined`,description:`알림 제목 앞에 표시할 아이콘입니다. 생략하면 성공 알림에 기본 체크 아이콘을 표시합니다.`,guideNote:{guide:`toast`,name:`icon`,example:`toast-icon`}},{name:`#default`,type:`(props: ToastRootSlotProps) => VNodeChild`,relatedTypes:[`type:e2b4e3042ffed27b`],description:`제목과 설명 외에 앱의 버튼, 파일 정보 등 필요한 콘텐츠를 배치합니다.`,guideNote:{guide:`toast`,name:`#default`}}],methods:[]},"toast-close":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`}],methods:[]},"toast-description":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`}],methods:[]},"toast-portal":{members:[{name:`to`,type:`string | HTMLElement | undefined`,description:`콘텐츠를 렌더링할 포털 대상을 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`포털 이동을 끄고 현재 위치에 콘텐츠를 렌더링합니다.`},{name:`defer`,type:`boolean | undefined`,description:`같은 렌더링 주기에서 포털 대상이 준비된 뒤 콘텐츠를 옮깁니다.`}],methods:[]},"toast-position":{declaration:"export type ToastPosition = `${'top' | 'bottom'}-${'start' | 'center' | 'end'}`",type:`| 'bottom-start'
  | 'bottom-end'
  | 'bottom-center'
  | 'top-start'
  | 'top-end'
  | 'top-center'`,relatedTypes:[]},"toast-provider":{members:[{name:`toasts`,type:`readonly ToastInput<string>[] | undefined`,description:`표시할 알림 목록을 외부 상태에 양방향으로 연결합니다.`,relatedTypes:[`type:504db1ae1cc7e11c`],guideNote:{guide:`toast`,name:`Provider v-model:toasts`}},{name:`initial-toasts`,type:`readonly ToastInput<string>[] | undefined`,description:`Provider가 처음 표시할 알림 목록을 지정합니다.`,relatedTypes:[`type:504db1ae1cc7e11c`],guideNote:{guide:`toast`,name:`Provider initial-toasts`}},{name:`default-duration-ms`,type:`number | null | undefined`,description:"기본 표시 시간을 밀리초로 지정합니다. 알림별 durationMs로 덮어쓸 수 있고 `null`이면 직접 닫을 때까지 남습니다.",guideNote:{guide:`toast`,name:`Provider default-duration-ms`}},{name:`max-visible`,type:`number | undefined`,description:`한 화면에 표시할 최대 개수입니다. 초과하면 가장 오래된 알림부터 닫힙니다.`,guideNote:{guide:`toast`,name:`Provider max-visible`}},{name:`close-label`,type:`string | undefined`,description:`닫기 버튼에 보조 기술이 읽을 이름을 설정합니다. 아이콘만 있는 버튼에도 적용됩니다.`,guideNote:{guide:`toast`,name:`Provider close-label`}},{name:`hotkey`,type:`false | readonly string[] | undefined`,description:'알림 영역으로 포커스를 옮기는 키 조합입니다. 기본값은 `["F8"]`이며 `false`로 끌 수 있습니다.',guideNote:{guide:`toast`,name:`Provider hotkey`}},{name:`pause-on-window-blur`,type:`boolean | undefined`,description:`창에서 포커스가 벗어난 동안 자동 닫힘을 멈춥니다.`,guideNote:{guide:`toast`,name:`Provider pause-on-window-blur`}},{name:`dismiss-on-escape`,type:`boolean | undefined`,description:`알림 영역에 포커스가 있을 때 <kbd>Escape</kbd>로 닫을지 정합니다.`,guideNote:{guide:`toast`,name:`Provider dismiss-on-escape`}},{name:`swipe-direction`,type:`"left" | "right" | "down" | "up" | undefined`,description:"알림을 밀어서 닫을 방향을 지정합니다. 기본값은 `right`입니다.",guideNote:{guide:`toast`,name:`Provider swipe-direction`,example:`toast-swipe`}},{name:`swipe-threshold`,type:`number | undefined`,description:"알림을 밀어서 닫는 데 필요한 이동 거리입니다. 기본값은 `50px`입니다.",guideNote:{guide:`toast`,name:`Provider swipe-threshold`,example:`toast-swipe`}},{name:`@update:toasts`,eventName:`update:toasts`,type:`(_items: readonly ToastInput<string>[]) => any`,description:`알림의 추가나 닫기가 반영된 새 목록을 전달합니다.`,relatedTypes:[`type:504db1ae1cc7e11c`]},{name:`#default`,type:`(props: ToastProviderSlotProps) => VNodeChild`,relatedTypes:[`toast-provider-slot-props`],description:`표시할 toasts와 toast, update, dismiss, dismissAll 함수를 받습니다.`,guideNote:{guide:`toast`,name:`Provider #default`}}],methods:[]},"toast-provider-slot-props":{declaration:`export interface ToastProviderSlotProps {
  readonly toasts: readonly ToastItem<string>[]
  readonly paused: boolean
  toast(input: ToastInput<string>): void
  update(id: string, toast: Partial<Omit<ToastInput<string>, 'id'>>): void
  dismiss(id: string): void
  dismissAll(): void
}`,type:`ToastProviderSlotProps`,relatedTypes:[`type:2097ff4b278f8cbe`,`type:504db1ae1cc7e11c`]},"toast-title":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`}],methods:[]},"toast-viewport":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`키보드로 알림 영역에 이동했을 때 보조 기술이 읽는 이름입니다.`,guideNote:{guide:`toast`,name:`Viewport label`}},{name:`position`,type:`| 'bottom-start'
  | 'bottom-end'
  | 'bottom-center'
  | 'top-start'
  | 'top-end'
  | 'top-center'
  | undefined`,description:"`top` 또는 `bottom`을 `start`, `center`, `end` 중 하나와 조합합니다. 기본값은 `bottom-end`입니다. `start`와 `end`는 글의 방향을 따릅니다.",guideNote:{guide:`toast`,name:`Viewport position`}},{name:`expand`,type:`boolean | undefined`,description:`항상 스택을 펼쳐 표시합니다. 기본 스택은 마우스를 올리거나 키보드 포커스가 들어오면 펼쳐집니다.`,guideNote:{guide:`toast`,name:`Viewport expand`}},{name:`#default`,type:`(props: {}) => any`,description:`최근 알림을 앞에 쌓고 마우스나 키보드 포커스로 펼칩니다.`}],methods:[]},"toggle-button":{members:[{name:`default-value`,type:`boolean | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`model-value`,type:`boolean | undefined`,description:`켜짐과 꺼짐을 불리언으로 연결합니다. 현재 값은 aria-pressed에도 반영됩니다.`,guideNote:{guide:`toggle-button`,name:`v-model`,example:`ToggleButton`}},{name:`disabled`,type:`boolean | undefined`,description:`토글과 키보드 포커스를 비활성화합니다.`,guideNote:{guide:`toggle-button`,name:`disabled`,example:`ToggleButton`}},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 표시하고 전환 동작을 막습니다.`,guideNote:{guide:`toggle-button`,name:`readonly`,example:`ToggleButton`}},{name:`icon`,type:`Component | undefined`,description:`라벨 앞에 아이콘을 표시합니다. 본문 없이 아이콘 하나만 전달하면 원형 버튼이 됩니다.`,guideNote:{guide:`toggle-button`,name:`icon`,example:`button-toggle-icon`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`label`,type:`string | undefined`,description:`버튼의 접근성 이름을 지정합니다. 같은 동작을 켜고 끌 때 이름을 유지합니다.`,guideNote:{guide:`toggle-button`,name:`label`,example:`ToggleButton`}},{name:`trailing-icon`,type:`Component | undefined`,description:`라벨 뒤에 아이콘을 표시합니다. 토글 상태에 따라 다른 아이콘을 전달할 수 있습니다.`,guideNote:{guide:`toggle-button`,name:`trailing-icon`}},{name:`variant`,type:`"ghost" | "outline" | "soft" | "solid" | undefined`,description:`컴포넌트의 시각적 강조 방식을 선택합니다.`},{name:`layout`,type:`ButtonLayout | undefined`,description:`버튼의 텍스트와 아이콘 배치 방식을 지정합니다.`,relatedTypes:[`button-layout`]},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(pressed: boolean) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`#default`,type:`(state: ToggleButtonSlotProps) => unknown`,relatedTypes:[`type:b5d1d2c8d6b2fffb`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#leading`,type:`(state: ToggleButtonSlotProps) => unknown`,relatedTypes:[`type:b5d1d2c8d6b2fffb`],description:`가로 배치의 시작 쪽에 콘텐츠나 동작을 배치합니다.`},{name:`#trailing`,type:`(state: ToggleButtonSlotProps) => unknown`,relatedTypes:[`type:b5d1d2c8d6b2fffb`],description:`가로 배치의 끝 쪽에 콘텐츠나 동작을 배치합니다.`}],methods:[]},"toggle-group":{members:[{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`toggle-group`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`readonly string[] | undefined`,description:`그룹이 채택한 선택값을 연결합니다.`,guideNote:{guide:`toggle-group`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`toggle-group`,name:`readonly`}},{name:`default-value`,type:`readonly string[] | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: readonly string[]) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`orientation`,type:`"horizontal" | "vertical" | undefined`,description:`항목이나 조작 영역의 가로 또는 세로 방향을 지정합니다.`},{name:`@highlight`,eventName:`highlight`,type:`(_value: string | null) => any`,description:"키보드나 포인터로 강조한 항목의 값을 전달합니다. 강조가 해제되면 `null`을 받습니다."},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`multiple`,type:`boolean | undefined`,description:`여러 항목을 동시에 선택할 수 있게 합니다.`},{name:`deselectable`,type:`boolean | undefined`,description:`이미 선택한 항목을 다시 눌러 선택 해제할 수 있게 합니다.`},{name:`items`,type:`readonly string[] | undefined`,description:`선택 그룹에 포함할 항목의 식별자 목록을 지정합니다.`},{name:`options`,type:`readonly Option[] | undefined`,description:`value, label, 선택 사항인 icon과 disabled로 버튼을 구성합니다.`,relatedTypes:[`type:6caadd0d9325ec8d`],guideNote:{guide:`toggle-group`,name:`options`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`}],methods:[]},toolbar:{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`string | null | undefined`,description:`키보드 탐색에서 현재 포커스 대상으로 사용하는 도구의 값을 연결합니다.`,guideNote:{guide:`toolbar`,name:`v-model`}},{name:`default-value`,type:`string | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string | null) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`orientation`,type:`"horizontal" | "vertical" | undefined`,description:"`horizontal`에서는 <kbd>←</kbd> 또는 <kbd>→</kbd>, `vertical`에서는 <kbd>↑</kbd> 또는 <kbd>↓</kbd>로 도구 사이를 이동합니다.",guideNote:{guide:`toolbar`,name:`orientation`}},{name:`items`,type:`readonly string[]`,required:!0,description:`도구에 연결할 값의 순서입니다.`,guideNote:{guide:`toolbar`,name:`items`}},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`키보드 탐색과 실행에서 제외할 항목의 값입니다.`,guideNote:{guide:`toolbar`,name:`disabled-items`}},{name:`@invoke`,eventName:`invoke`,type:`(_value: string) => any`,description:`사용자가 실행한 도구 항목의 id를 받습니다.`,guideNote:{guide:`toolbar`,name:`@invoke`}},{name:`eligible`,type:`((id: string) => boolean) | undefined`,description:`이동하거나 선택할 수 있는 후보를 제한하는 조건을 지정합니다.`},{name:`boundary`,type:`"wrap" | "stop" | undefined`,description:`키보드로 이동하다 가장자리에 도달했을 때 멈추거나 순환하는 방식을 지정합니다.`},{name:`max-scan`,type:`number | undefined`,description:`탐색 시 적합한 항목을 찾기 위해 검사할 최대 후보 수를 지정합니다.`},{name:`actions`,type:`Readonly<Record<string, ActionBinding>> | undefined`,description:`명령을 식별자별로 매핑해 각 항목에서 실행할 동작을 지정합니다.`,relatedTypes:[`action-binding`]},{name:`#default`,type:`(props: ToolbarRootSlotProps) => VNodeChild`,relatedTypes:[`type:672453961c5c1600`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"toolbar-item":{members:[{name:`value`,type:`string`,required:!0,description:`도구 모음의 탐색이나 실행에서 이 항목을 식별할 값을 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`pressed`,type:`boolean | undefined`,description:`켜짐과 꺼짐을 aria-pressed에 반영합니다. 한 번 실행하는 도구는 이 속성을 생략합니다.`,guideNote:{guide:`toolbar`,name:`Item pressed`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`아이콘 전용 도구의 접근성 이름을 지정합니다. 버튼에 텍스트가 있으면 해당 텍스트를 이름으로 사용할 수 있습니다.`,guideNote:{guide:`toolbar`,name:`Item label`,example:`toolbar-icons`}},{name:`icon`,type:`Component | undefined`,description:`꾸밈용 아이콘을 표시합니다. as-child 조합에서는 자식 컴포넌트에서 아이콘을 지정합니다.`,guideNote:{guide:`toolbar`,name:`Item icon`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`#default`,type:`(state: ToolbarItemSlotProps) => unknown`,relatedTypes:[`type:f98ea2d4655394c4`],description:`기본 버튼의 텍스트나 as-child로 사용할 자식 컴포넌트를 넣습니다.`,guideNote:{guide:`toolbar`,name:`Item #default`}}],methods:[]},"toolbar-separator":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`}],methods:[]},tooltip:{members:[{name:`anchor`,type:`HTMLElement | null | undefined`,description:`팝업의 배치 기준이 되는 요소를 연결합니다.`},{name:`open`,type:`boolean | undefined`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`default-open`,type:`boolean | undefined`,description:`초기 표시 상태를 지정합니다.`,guideNote:{guide:`tooltip`,name:`default-open`}},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`close-on-escape`,type:`boolean | undefined`,description:`<kbd>Escape</kbd>를 누르면 팝업을 닫습니다.`},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side`,type:`RectSide | undefined`,description:`트리거를 기준으로 도움말이 표시되는 방향입니다.`,relatedTypes:[`type:dc436ef5caf462e0`],guideNote:{guide:`tooltip`,name:`side`}},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`arrow-padding`,type:`number | undefined`,description:`팝업 화살표가 팝업 양 끝에 닿지 않도록 여백을 픽셀로 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`지정한 방향에 공간이 부족하면 반대쪽도 검토합니다. 이 옵션은 avoid-collisions의 뒤집기 설정을 덮어씁니다.`},{name:`shift`,type:`boolean | undefined`,description:`팝업을 열린 방향에 수직인 축에서 이동해 경계 안에 맞춥니다. 이 옵션은 avoid-collisions의 이동 설정을 덮어씁니다.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`open-delay`,type:`number | undefined`,description:`포인터를 올렸을 때 표시까지 기다리는 시간입니다. 밀리초 단위로 지정합니다.`,guideNote:{guide:`tooltip`,name:`open-delay`,default:`500`}},{name:`close-delay`,type:`number | undefined`,description:`도움말을 닫기 전 기다릴 시간을 지정합니다.`},{name:`group`,type:`TooltipGroup | undefined`,description:`같은 createTooltipGroup 결과를 전달하면 첫 도구에서만 대기하고, 그룹 안에서 이어서 이동할 때는 즉시 표시합니다.`,relatedTypes:[`type:e2048d8cf6a4e955`],guideNote:{guide:`tooltip`,name:`group`}},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => any`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(open: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`@after-close`,eventName:`afterClose`,type:`() => any`,description:`팝업을 닫는 절차가 완료되면 호출됩니다.`},{name:`@interact-outside`,eventName:`interactOutside`,type:`(event: InteractOutsideEvent) => any`,description:`팝업 바깥에서 일어난 상호작용을 전달합니다.`,relatedTypes:[`type:380f36bc14cb14df`]},{name:`@anchor-positioned`,eventName:`anchorPositioned`,type:`(anchor: HTMLElement) => any`,description:`열려 있는 도움말에 새 배치 기준이 적용되면 해당 HTMLElement를 한 번 전달합니다.`},{name:`text`,type:`string | undefined`,description:`도움말에 표시할 텍스트를 지정합니다.`},{name:`#default`,type:`(state: PopupRootSlotProps) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trigger`,type:`(state: PopupRootSlotProps) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`],description:`팝업을 열거나 실행할 트리거를 직접 구성합니다.`}],methods:[{name:`requestClose`,type:`(reason?: PopupCloseReason | undefined) => void`,relatedTypes:[`type:e4c6e8b4d5622532`],description:"Closes the popup; `closeRequest` reports `reason`, which defaults to `'programmatic'`."}]},"tooltip-arrow":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`팝업이 어떤 트리거에 붙어 있는지 시각적으로 나타냅니다.`}],methods:[]},"tooltip-content":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`트리거 또는 현재 값에 연결된 콘텐츠를 담습니다.`}],methods:[]},"tooltip-portal":{members:[{name:`to`,type:`HostPortalTarget | undefined`,description:`콘텐츠를 렌더링할 포털 대상을 지정합니다.`,relatedTypes:[`type:2de0414f434ca250`]},{name:`disabled`,type:`boolean | undefined`,description:`포털 이동을 끄고 현재 위치에 콘텐츠를 렌더링합니다.`},{name:`defer`,type:`boolean | undefined`,description:`같은 렌더링 주기에서 포털 대상이 준비된 뒤 콘텐츠를 옮깁니다.`}],methods:[]},"tooltip-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`컨트롤을 실행하거나 콘텐츠를 여는 버튼입니다.`}],methods:[]},"track-grid-layout-strategy":{type:`VirtualLayoutStrategy<
  TrackGridLayoutState<StableID>,
  StableID,
  GridTrackMeasurement,
  TrackGridMutation<StableID>
>`,relatedTypes:[`type:d0c650a01ff143f7`,`type:78cfe4b362100366`,`type:a807f85bc3d02e54`,`type:067012afc762019b`,`type:fabf79a59b5eeb68`],typeSummary:`VirtualLayoutStrategy<…>`},transfer:{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`nodes`,type:`readonly TreeNodeInput<ID>[]`,required:!0,description:`두 목록의 부모 노드와 이동할 항목을 포함하는 계층 데이터를 연결합니다.`,relatedTypes:[`type:f8984eddfd8db417`],guideNote:{guide:`transfer`,name:`v-model:nodes`}},{name:`disabled-items`,type:`readonly NoInfer<ID>[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`target-value`,type:`readonly NoInfer<ID>[] | undefined`,description:`도착 목록에서 선택한 항목의 식별자를 연결합니다.`},{name:`controlled`,type:`boolean | undefined`,description:`항목이 이동한 결과를 외부 상태에서 반영하는 제어 모드로 동작합니다.`},{name:`source-id`,type:`NoInfer<ID>`,required:!0,description:`사용 가능한 항목 목록이 참조하는 부모 노드의 ID입니다.`,guideNote:{guide:`transfer`,name:`source-id`}},{name:`target-id`,type:`NoInfer<ID>`,required:!0,description:`선택한 항목 목록이 참조하는 부모 노드의 ID입니다.`,guideNote:{guide:`transfer`,name:`target-id`}},{name:`source-value`,type:`readonly NoInfer<ID>[] | undefined`,description:`출발 목록에서 선택한 항목의 식별자를 연결합니다.`},{name:`default-source-value`,type:`readonly NoInfer<ID>[] | undefined`,description:`출발 목록에서 처음 선택할 항목의 식별자를 지정합니다.`},{name:`default-target-value`,type:`readonly NoInfer<ID>[] | undefined`,description:`도착 목록에서 처음 선택할 항목의 식별자를 지정합니다.`},{name:`source-highlighted-value`,type:`NoInfer<ID> | null | undefined`,description:`출발 목록에서 강조 중인 항목을 연결합니다.`},{name:`default-source-highlighted-value`,type:`NoInfer<ID> | null | undefined`,description:`출발 목록에서 처음 강조할 항목을 지정합니다.`},{name:`target-highlighted-value`,type:`NoInfer<ID> | null | undefined`,description:`도착 목록에서 강조 중인 항목을 연결합니다.`},{name:`default-target-highlighted-value`,type:`NoInfer<ID> | null | undefined`,description:`도착 목록에서 처음 강조할 항목을 지정합니다.`},{name:`typeahead`,type:`TransferTypeaheadOptions<NoInfer<ID>> | undefined`,description:`입력한 문자로 목록의 항목을 탐색하는 기능을 켭니다.`,relatedTypes:[`type:0515737c369ee070`]},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`transfer`,name:`disabled`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`transfer`,name:`readonly`}},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`source-label`,type:`string | undefined`,description:`사용 가능한 항목 목록의 제목과 접근성 이름입니다.`,guideNote:{guide:`transfer`,name:`source-label`}},{name:`target-label`,type:`string | undefined`,description:`선택한 항목 목록의 제목과 접근성 이름입니다.`,guideNote:{guide:`transfer`,name:`target-label`}},{name:`icon-for`,type:`((id: NoInfer<ID>) => Component | undefined) | undefined`,description:`항목 id에 맞는 아이콘을 반환합니다. 항목을 다른 목록으로 옮겨도 같은 아이콘을 사용합니다.`,guideNote:{guide:`transfer`,name:`icon-for`,example:`transfer-icons`}},{name:`eligible`,type:`((id: NoInfer<ID>) => boolean) | undefined`,description:`이동하거나 선택할 수 있는 후보를 제한하는 조건을 지정합니다.`},{name:`can-move`,type:`((id: NoInfer<ID>, from: TransferSide, to: TransferSide) => boolean) | undefined`,description:`현재 항목을 반대편 목록으로 이동할 수 있는지 판단하는 콜백입니다.`,relatedTypes:[`type:21d9f95e202a1187`]},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`source-capacity`,type:`number | undefined`,description:`출발 목록에 수용할 수 있는 항목 수의 상한을 지정합니다.`},{name:`target-capacity`,type:`number | undefined`,description:`도착 목록에 수용할 수 있는 항목 수의 상한을 지정합니다.`},{name:`max-scan`,type:`number | undefined`,description:`탐색 시 적합한 항목을 찾기 위해 검사할 최대 후보 수를 지정합니다.`},{name:`@activate`,eventName:`activate`,type:`(side: TransferSide, id: NoInfer<ID>) => any`,description:`항목을 활성화할 때 해당 조작에 대한 정보를 전달합니다.`,relatedTypes:[`type:21d9f95e202a1187`]},{name:`@move`,eventName:`move`,type:`(proposal: TransferMoveProposal<NoInfer<ID>>) => any`,description:`이동한 항목과 출발 및 도착 목록 정보를 전달합니다.`,relatedTypes:[`type:78932450671811e1`]},{name:`@update:nodes`,eventName:`update:nodes`,type:`(nodes: readonly TreeNodeInput<NoInfer<ID>>[]) => any`,description:`이동을 반영한 항목 구조를 전달합니다.`,relatedTypes:[`type:f8984eddfd8db417`]},{name:`@update:source-highlighted-value`,eventName:`update:sourceHighlightedValue`,type:`(value: NoInfer<ID> | null) => any`,description:`출발 목록에서 새로 강조된 항목을 전달합니다.`},{name:`@update:source-value`,eventName:`update:sourceValue`,type:`(value: readonly NoInfer<ID>[]) => any`,description:`출발 목록의 선택값이 바뀌면 새 값을 전달합니다.`},{name:`@update:target-highlighted-value`,eventName:`update:targetHighlightedValue`,type:`(value: NoInfer<ID> | null) => any`,description:`도착 목록에서 새로 강조된 항목을 전달합니다.`},{name:`@update:target-value`,eventName:`update:targetValue`,type:`(value: readonly NoInfer<ID>[]) => any`,description:`도착 목록의 선택값이 바뀌면 새 값을 전달합니다.`},{name:`#default`,type:`(state: TransferRootSlotProps<ID>) => unknown`,relatedTypes:[`type:dc867657623b5df0`],description:`직접 구성할 때 sourceItems와 targetItems로 각 목록의 현재 항목을 받습니다.`,guideNote:{guide:`transfer`,name:`#default`}},{name:`#item`,type:`(item: { id: ID; side: TransferSide }) => unknown`,relatedTypes:[`type:21d9f95e202a1187`],description:`기본 목록에서 id와 side를 받아 항목에 표시할 내용을 바꿉니다.`,guideNote:{guide:`transfer`,name:`#item`}}],methods:[{name:`focus`,type:`(side?: TransferSide | undefined) => void | undefined`,relatedTypes:[`type:21d9f95e202a1187`],description:`노출된 컨트롤에 프로그래밍 방식으로 포커스를 옮깁니다.`},{name:`move`,type:`(from: TransferSide, ids?: readonly ID[] | undefined) => boolean`,relatedTypes:[`type:21d9f95e202a1187`],description:`출발 목록과 항목을 지정해 반대편으로 이동하고 적용 여부를 반환합니다.`},{name:`moveAll`,type:`(from: TransferSide) => boolean`,relatedTypes:[`type:21d9f95e202a1187`],description:`출발 목록에서 비활성화되지 않고 이동할 수 있는 항목을 모두 반대편으로 옮기고 적용 여부를 반환합니다.`}]},"tree-grid":{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`string | null | undefined`,description:`현재 값을 외부 상태와 연결합니다.`},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`default-value`,type:`string | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string | null) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`default-highlighted-value`,type:`string | null | undefined`,description:`강조 항목을 외부에서 제어하지 않을 때 처음 강조할 값을 지정합니다.`},{name:`@update:highlighted-value`,eventName:`update:highlightedValue`,type:`(_value: string | null) => any`,description:`강조된 항목의 값이 바뀌면 새 값을 전달합니다.`},{name:`highlighted-value`,type:`string | null | undefined`,description:`키보드 탐색이나 포인터로 강조한 항목의 값을 연결합니다.`},{name:`rows`,type:`readonly TreeGridRowInput<string, string>[]`,required:!0,description:`그리드에서 계층으로 표시할 행을 전달합니다.`,relatedTypes:[`type:b0e4c5a4133a8379`]},{name:`edit-mode`,type:`TreeGridEditMode | undefined`,description:`그리드에서 셀을 편집하는 모드를 외부 상태와 연결합니다.`,relatedTypes:[`type:8269dfb1ad807c16`]},{name:`default-edit-mode`,type:`TreeGridEditMode | undefined`,description:`편집 모드를 외부에서 제어하지 않을 때 사용할 초기 모드입니다.`,relatedTypes:[`type:8269dfb1ad807c16`]},{name:`@update:edit-mode`,eventName:`update:editMode`,type:`(_value: TreeGridEditMode) => any`,description:`셀 탐색과 편집 사이에서 모드가 바뀌면 새 모드를 전달합니다.`,relatedTypes:[`type:8269dfb1ad807c16`]},{name:`headers`,type:`readonly string[] | undefined`,description:`열 머리글과 열 구조를 지정합니다.`},{name:`get-cell-value`,type:`(id: string) => string`,required:!0,description:`행과 열에서 셀에 표시할 값을 가져옵니다.`},{name:`set-cell-value`,type:`(id: string, value: string) => void`,required:!0,description:`셀에서 확정한 값을 행 데이터에 반영합니다.`},{name:`expanded-value`,type:`readonly string[] | undefined`,description:`펼쳐진 행의 식별자를 외부 상태와 연결합니다.`},{name:`default-expanded-value`,type:`readonly string[] | undefined`,description:`처음 펼칠 행의 식별자를 지정합니다.`},{name:`@update:expanded-value`,eventName:`update:expandedValue`,type:`(_value: readonly string[]) => any`,description:`펼쳐진 행의 식별자가 바뀌면 새 값을 전달합니다.`},{name:`eligible`,type:`((id: string) => boolean) | undefined`,description:`이동하거나 선택할 수 있는 후보를 제한하는 조건을 지정합니다.`},{name:`boundary`,type:`"stop" | "wrap-axis" | undefined`,description:`키보드로 이동하다 가장자리에 도달했을 때 멈추거나 순환하는 방식을 지정합니다.`},{name:`max-scan`,type:`number | undefined`,description:`탐색 시 적합한 항목을 찾기 위해 검사할 최대 후보 수를 지정합니다.`},{name:`#default`,type:`(props: TreeGridRootSlotProps) => VNodeChild`,relatedTypes:[`type:a63b0a41b2aa6b53`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"tree-grid-cell":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`value`,type:`string`,required:!0,description:`트리 그리드에서 이 셀을 탐색할 때 사용할 식별자를 지정합니다.`},{name:`column-index`,type:`number`,required:!0,description:`셀의 열 위치를 지정합니다.`,guideNote:{guide:`tree-grid`,name:`Cell column-index`}},{name:`#default`,type:`(props: TreeGridCellSlotProps) => VNodeChild`,relatedTypes:[`type:15d1ebc6847bee2e`],description:`그리드에서 선택하거나 탐색할 항목입니다.`}],methods:[]},"tree-grid-disclosure":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`for`,type:`string`,required:!0,description:`이 컨트롤이 펼칠 행의 id입니다.`,guideNote:{guide:`tree-grid`,name:`Disclosure for`}},{name:`#default`,type:`(props: TreeGridRowSlotProps) => VNodeChild`,relatedTypes:[`type:e126838430144df7`],description:`하위 항목을 펼치거나 접습니다.`}],methods:[]},"tree-grid-editor":{members:[{name:`force-present`,type:`boolean | undefined`,description:`현재 표시 조건과 무관하게 해당 요소를 DOM에 유지합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`for`,type:`string`,required:!0,description:`이 부품으로 조작할 행이나 셀의 식별자를 지정합니다.`}],methods:[]},"tree-grid-group":{members:[{name:`force-present`,type:`boolean | undefined`,description:`현재 표시 조건과 무관하게 해당 요소를 DOM에 유지합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`for`,type:`string`,required:!0,description:`이 부품으로 조작할 행이나 셀의 식별자를 지정합니다.`},{name:`#default`,type:`(props: TreeGridRootSlotProps) => VNodeChild`,relatedTypes:[`type:a63b0a41b2aa6b53`],description:`상위 항목에 속한 하위 항목을 묶습니다.`}],methods:[],description:`TreeGrid의 펼침 상태에 맞춰 하위 행 그룹을 표시합니다.`},"tree-grid-header":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: { readonly headers: readonly string[] }) => VNodeChild`,description:`본문 앞에 놓이는 제목이나 설명을 담습니다.`}],methods:[],description:`트리 그리드에 열 제목 행을 배치합니다. 전체 행 수와 데이터 행 번호는 TreeGrid에서 관리합니다.`},"tree-grid-header-cell":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`column-index`,type:`number`,required:!0,description:`이 셀이 속하는 열의 인덱스를 지정합니다.`},{name:`#default`,type:`(props: TreeGridHeaderCellSlotProps) => VNodeChild`,relatedTypes:[`type:65250d1d67171dd5`],description:`그리드 열의 이름을 표시합니다.`}],methods:[]},"tree-grid-row":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`level`,type:`number | undefined`,description:`트리 계층에서 이 행이 들어갈 깊이를 지정합니다.`},{name:`expandable`,type:`boolean | undefined`,description:`이 행에 펼치거나 접을 수 있는 하위 행이 있음을 지정합니다.`},{name:`value`,type:`string`,required:!0,description:`행 컨트롤과 연결할 행 id입니다.`,guideNote:{guide:`tree-grid`,name:`Row value`}},{name:`row-index`,type:`number`,required:!0,description:`이 행이 차지하는 그리드의 행 인덱스를 지정합니다.`},{name:`#default`,type:`(props: TreeGridRowSlotProps) => VNodeChild`,relatedTypes:[`type:e126838430144df7`],description:`그리드에서 같은 행에 놓이는 셀을 묶습니다.`}],methods:[]},"tree-reorder":{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`layout`,type:`"columns" | "tree" | undefined`,description:`순서를 조정할 항목들을 목록, 그리드, 가로 또는 줄바꿈 배치로 표시합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`orientation`,type:`ReorderOrientation | undefined`,description:`항목이나 조작 영역의 가로 또는 세로 방향을 지정합니다.`,relatedTypes:[`type:9b607670dba54089`]},{name:`nodes`,type:`readonly TreeReorderNode<ID>[]`,required:!0,description:`id와 parentID를 가진 노드 배열을 연결합니다. 이동 결과가 배열에 반영됩니다.`,relatedTypes:[`type:4cb11cbf2366b764`],guideNote:{guide:`tree-reorder`,name:`v-model:nodes`}},{name:`direction`,type:`"ltr" | "rtl" | undefined`,description:`트리의 들여쓰기와 키보드 계층 이동이 따를 읽기 방향을 지정합니다.`},{name:`multiple`,type:`boolean | undefined`,description:`선택한 항목을 한 묶음으로 이동합니다. 부모와 자식을 함께 선택하면 부모의 하위 트리로 이동합니다. 이동 규칙과 정원은 묶음 전체에 적용합니다.`,guideNote:{guide:`tree-reorder`,name:`multiple`}},{name:`keyboard-mode`,type:`"preview" | "immediate" | undefined`,description:`키보드 이동을 미리보기 후 확정할지 즉시 적용할지 지정합니다.`},{name:`get-source-i-ds`,type:`((primaryID: NoInfer<ID>) => readonly NoInfer<ID>[] | undefined) | undefined`,description:`이동 시작 시 기준 항목을 포함할 묶음의 ID를 직접 반환합니다.`,guideNote:{guide:`tree-reorder`,name:`getSourceIDs`}},{name:`controlled`,type:`boolean | undefined`,description:`순서 변경 결과를 외부 상태에서 반영하는 제어 모드로 동작합니다.`},{name:`handle-only`,type:`boolean | undefined`,description:`포인터 드래그를 TreeReorderHandle에서만 시작하도록 제한합니다.`,guideNote:{guide:`tree-reorder`,name:`handle-only`}},{name:`role-description`,type:`string | undefined`,description:`순서를 변경할 수 있는 영역을 보조 기술에 설명할 텍스트를 지정합니다.`},{name:`can-move`,type:`((move: TreeReorderMove<NoInfer<ID>>) => boolean) | undefined`,description:`이동 정보로 새 위치에 놓을 수 있는지 판단합니다.`,relatedTypes:[`type:de3b7dee603503b6`],guideNote:{guide:`tree-reorder`,name:`can-move`}},{name:`capacity`,type:`((parent: NoInfer<ID> | null) => number | undefined) | undefined`,description:`부모 항목으로 직접 포함할 수 있는 최대 항목 수를 반환합니다.`,guideNote:{guide:`tree-reorder`,name:`capacity`}},{name:`selected`,type:`readonly ID[] | undefined`,description:`이동할 항목의 ID를 배열로 관리합니다. 선택한 항목을 들면 묶음이 이동하고, 선택하지 않은 항목을 들면 그 항목만 이동합니다.`,guideNote:{guide:`tree-reorder`,name:`v-model:selected`}},{name:`@interaction-change`,eventName:`interactionChange`,type:`(change: ReorderInteractionChange<NoInfer<ID>>) => any`,description:`이동 조작의 상태나 미리보기 대상이 바뀌면 변경 종류, 새 상호작용 상태와 적용 여부를 받습니다.`,relatedTypes:[`reorder-interaction-change`]},{name:`@update:nodes`,eventName:`update:nodes`,type:`(nodes: readonly TreeReorderNode<NoInfer<ID>>[]) => any`,description:`이동을 반영한 트리 노드 목록을 전달합니다.`,relatedTypes:[`type:4cb11cbf2366b764`]},{name:`@update:selected`,eventName:`update:selected`,type:`(value: readonly ID[]) => any`,description:`선택한 항목의 식별자 목록이 바뀌면 새 목록을 전달합니다.`},{name:`#default`,type:`(state: TreeReorderRootSlotProps<ID>) => unknown`,relatedTypes:[`type:1b57c03137a15ec9`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[{name:`move`,type:`(id: NoInfer<ID>, target: TreeReorderTarget<NoInfer<ID>>) => boolean`,relatedTypes:[`type:b3e36b3a5e9108e8`],description:`트리 항목을 지정한 부모와 형제 위치로 이동하고 적용 여부를 반환합니다.`},{name:`focus`,type:`(id?: NoInfer<ID> | undefined) => void | undefined`,description:`노출된 컨트롤에 프로그래밍 방식으로 포커스를 옮깁니다.`}]},"tree-reorder-drop-target":{members:[{name:`parent-i-d`,type:`string | null | undefined`,description:"트리에서 놓을 위치의 부모 식별자를 지정합니다. 최상위 위치에는 `null`을 사용합니다."},{name:`before-i-d`,type:`string | null | undefined`,description:`이동한 항목이 놓일 위치 바로 다음 항목의 식별자를 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`}],methods:[]},"tree-reorder-handle":{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`}],methods:[]},"tree-reorder-item":{members:[{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`value`,type:`string`,required:!0,description:`순서 변경에서 이 항목을 식별하는 값을 지정합니다.`},{name:`#default`,type:`(state: ReorderItemSlotProps<string>) => VNodeChild`,relatedTypes:[`type:ad8c66384a7254ea`],description:`계층 항목을 표시합니다. disabled를 켜면 해당 항목의 드래그와 키보드 순서 변경이 잠깁니다.`}],methods:[]},"tree-select":{members:[{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`readonly NoInfer<ID>[] | undefined`,description:`선택된 항목의 id 배열을 연결합니다.`,guideNote:{guide:`tree-select`,name:`v-model`}},{name:`default-value`,type:`readonly NoInfer<ID>[] | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`default-highlighted-value`,type:`NoInfer<ID> | null | undefined`,description:`강조 항목을 외부에서 제어하지 않을 때 처음 강조할 값을 지정합니다.`},{name:`disabled-items`,type:`readonly NoInfer<ID>[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`position`,type:`boolean | undefined`,description:`트리 목록을 기준 요소에 맞춰 배치할지 지정합니다.`},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`expanded-values`,type:`readonly NoInfer<ID>[] | undefined`,description:`펼쳐진 하위 항목의 식별자 목록을 연결합니다.`},{name:`default-expanded-values`,type:`readonly NoInfer<ID>[] | undefined`,description:`처음 표시할 하위 항목의 상위 노드를 지정합니다.`,guideNote:{guide:`tree-select`,name:`default-expanded-values`}},{name:`highlighted-value`,type:`NoInfer<ID> | null | undefined`,description:`키보드 탐색이나 포인터로 강조한 항목의 값을 연결합니다.`},{name:`selection-mode`,type:`"single" | "multiple" | undefined`,description:`트리에서 한 항목 또는 여러 항목을 선택할지 지정합니다.`,guideNote:{guide:`tree-select`,name:`selection-mode`}},{name:`selected-label`,type:`((selected: readonly NoInfer<ID>[]) => string | null) | undefined`,description:`검색 목록을 닫았을 때 입력에 표시할 선택 이름을 지정합니다. 기본값은 선택한 노드의 label을 쉼표로 연결합니다.`,guideNote:{guide:`tree-select`,name:`selected-label`}},{name:`query`,type:`string | undefined`,description:`현재 검색어를 외부 상태와 연결합니다.`},{name:`default-query`,type:`string | undefined`,description:`검색어를 외부에서 제어하지 않을 때 초기 검색어를 지정합니다.`},{name:`matches`,type:`readonly NoInfer<ID>[] | undefined`,description:`검색어에 일치한 트리 항목의 식별자를 전달합니다.`},{name:`results`,type:`| {
      readonly request: TreeSelectSearchRequest
      readonly results: readonly NoInfer<ID>[] | TreeSelectResults<NoInfer<ID>>
    }
  | undefined`,description:`검색 결과로 표시할 트리 항목을 전달합니다.`,relatedTypes:[`type:97eb8fd25124010d`,`type:0806042c289f933d`],typeSummary:`{ request, results } | undefined`},{name:`clearable`,type:`boolean | undefined`,description:`선택과 검색어를 지울 수 있는 버튼을 표시합니다.`,guideNote:{guide:`tree-select`,name:`clearable`}},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`},{name:`open`,type:`boolean | undefined`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`tree-select`,name:`disabled`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`tree-select`,name:`readonly`}},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`nodes`,type:`readonly (TreeNodeInput<ID> & LabeledTreeNode<ID>)[]`,required:!0,description:`id, parentID, 선택 사항인 label과 icon을 전달합니다. 목록에는 아이콘을 표시하고 검색과 선택값에는 label을 사용합니다.`,relatedTypes:[`type:f8984eddfd8db417`,`type:c0314f11c4613438`],guideNote:{guide:`tree-select`,name:`nodes`}},{name:`placeholder`,type:`string | undefined`,description:`검색어와 선택값이 비어 있을 때 입력에 표시합니다.`,guideNote:{guide:`tree-select`,name:`placeholder`,example:`basic-example`,default:`검색 또는 선택`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`eligible`,type:`((id: NoInfer<ID>) => boolean) | undefined`,description:`이동하거나 선택할 수 있는 후보를 제한하는 조건을 지정합니다.`},{name:`selectable`,type:`((id: NoInfer<ID>, leaf: boolean) => boolean) | undefined`,description:`항목 식별자와 리프 여부를 받아 해당 항목을 선택할 수 있는지 판단합니다.`},{name:`close-on-select`,type:`boolean | undefined`,description:`항목을 선택하면 열려 있는 트리 목록을 닫습니다.`},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => any`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@search`,eventName:`search`,type:`(request: TreeSelectSearchRequest) => any`,description:`트리를 검색할 때 사용할 검색어와 요청 정보를 전달합니다.`,relatedTypes:[`type:97eb8fd25124010d`]},{name:`@update:expanded-values`,eventName:`update:expandedValues`,type:`(value: readonly NoInfer<ID>[]) => any`,description:`펼침 상태가 바뀌면 펼쳐진 항목의 식별자 목록을 전달합니다.`},{name:`@update:highlighted-value`,eventName:`update:highlightedValue`,type:`(value: NoInfer<ID> | null) => any`,description:`강조된 항목의 값이 바뀌면 새 값을 전달합니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: readonly NoInfer<ID>[]) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`@update:open`,eventName:`update:open`,type:`(open: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`@update:query`,eventName:`update:query`,type:`(query: string) => any`,description:`검색어가 바뀌면 새 문자열을 전달합니다.`},{name:`#default`,type:`(state: TreeSelectRootSlotProps<ID>) => VNodeChild`,relatedTypes:[`type:1e664e04db4df021`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#item`,type:`(state: { id: ID; label: string }) => unknown`,description:`노드의 id와 label을 받아 행의 내용을 지정합니다.`,guideNote:{guide:`tree-select`,name:`#item`}},{name:`#empty`,type:`(state: { query: string }) => unknown`,description:`일치하는 노드가 없을 때 query를 받아 안내를 표시합니다.`,guideNote:{guide:`tree-select`,name:`#empty`,example:`tree-select-search-empty`}}],methods:[{name:`focus`,type:`(options: FocusOptions | undefined) => void | undefined`,description:`노출된 컨트롤에 프로그래밍 방식으로 포커스를 옮깁니다.`},{name:`resolveSearch`,type:`(
  request: TreeSelectSearchRequest,
  matches: readonly NoInfer<ID>[]
) => boolean`,relatedTypes:[`type:97eb8fd25124010d`],description:`검색 요청에 대한 결과를 반영합니다.`}]},"tree-view":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`readonly string[] | undefined`,description:`현재 값을 외부 상태와 연결합니다.`},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`default-value`,type:`readonly string[] | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: readonly string[]) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`nodes`,type:`readonly TreeNodeInput<string>[] & readonly LabeledTreeNode[]`,required:!0,description:`id, parentID, 선택 사항인 label과 icon으로 트리 항목을 구성합니다. icon으로 Vue 컴포넌트를 전달하면 라벨 앞에 나타납니다.`,relatedTypes:[`type:f8984eddfd8db417`,`type:c0314f11c4613438`],guideNote:{guide:`tree-view`,name:`nodes`}},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`default-highlighted-value`,type:`string | null | undefined`,description:`강조 항목을 외부에서 제어하지 않을 때 처음 강조할 값을 지정합니다.`},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`@update:expanded-values`,eventName:`update:expandedValues`,type:`(_value: readonly string[]) => any`,description:`펼침 상태가 바뀌면 펼쳐진 항목의 식별자 목록을 전달합니다.`},{name:`@update:highlighted-value`,eventName:`update:highlightedValue`,type:`(_value: string | null) => any`,description:`강조된 항목의 값이 바뀌면 새 값을 전달합니다.`},{name:`expanded-values`,type:`readonly string[] | undefined`,description:`현재 펼쳐진 노드 id를 외부 상태에 연결합니다.`,guideNote:{guide:`tree-view`,name:`v-model:expanded-values`}},{name:`default-expanded-values`,type:`readonly string[] | undefined`,description:`처음 펼칠 트리 항목의 식별자 목록을 지정합니다.`},{name:`highlighted-value`,type:`string | null | undefined`,description:`키보드 탐색이나 포인터로 강조한 항목의 값을 연결합니다.`},{name:`selection-mode`,type:`TreeViewSelectionMode | undefined`,description:`트리 항목을 한 개 또는 여러 개까지 선택할 수 있게 지정합니다.`,relatedTypes:[`type:4e183ff1dbd23aa2`]},{name:`eligible`,type:`((id: string) => boolean) | undefined`,description:`이동하거나 선택할 수 있는 후보를 제한하는 조건을 지정합니다.`},{name:`#item`,type:`(state: { id: string; label: string }) => VNodeChild`,description:`노드의 id와 label을 받아 행의 내용을 지정합니다.`,guideNote:{guide:`tree-view`,name:`#item`}}],methods:[]},"try-create-chart-flow-controller":{signature:{code:`declare function tryCreateChartFlowController<ID extends StableID>(
  options: ChartFlowOptions<ID>
): ChartResult<ChartFlowController<ID>>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:2b624fc30d91a7e3`,`type:a4938276f1f90f6a`,`type:4426fe54004ddc30`]},"try-create-chart-hierarchy-controller":{signature:{code:`declare function tryCreateChartHierarchyController<ID extends StableID>(
  options: ChartHierarchyOptions<ID>
): ChartResult<ChartHierarchyController<ID>>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:333b23f29b8da8c1`,`type:a4938276f1f90f6a`,`type:5b79c6d21ab90b27`]},"try-create-chart-radar-controller":{signature:{code:`declare function tryCreateChartRadarController<ID extends StableID>(
  options: ChartRadarOptions<ID>
): ChartResult<ChartRadarController<ID>>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:8571d93ed758ec13`,`type:a4938276f1f90f6a`,`type:bbc94d02e31d0250`]},"type:b5d1d2c8d6b2fffb":{declaration:`export interface ToggleButtonSlotProps {
  readonly pressed: boolean
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[]},"type:672453961c5c1600":{declaration:`export interface ToolbarRootSlotProps {
  readonly highlightedValue: string | null
  readonly disabled: boolean
  readonly orientation: 'horizontal' | 'vertical'
}`,relatedTypes:[]},"type:f98ea2d4655394c4":{declaration:`export interface ToolbarItemSlotProps {
  readonly value: string
  readonly highlighted: boolean
  readonly disabled: boolean
}`,relatedTypes:[]},"type:f8984eddfd8db417":{declaration:`export interface TreeNodeInput<ID extends StableID = StableID> {
  readonly id: ID
  readonly parentID: ID | null
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:97eb8fd25124010d":{declaration:`export interface TreeSelectSearchRequest {
  readonly query: string
  readonly [searchRequest]: true
}`,relatedTypes:[],typeSummary:`{ query }`},"type:0806042c289f933d":{declaration:`export interface TreeSelectResults<ID extends StableID = StableID> {
  readonly tree: Tree<ID>
  /** Application matches, without context-only ancestors, in source preorder. */
  readonly matches: readonly ID[]
  isMatch(id: ID): boolean
}`,description:`Search navigation only. Value membership and leaf eligibility use the source Tree.`,relatedTypes:[`type:a807f85bc3d02e54`,`type:70eb497628cb76ca`]},"type:1e664e04db4df021":{declaration:`export interface TreeSelectRootSlotProps<ID extends string = string> {
  readonly value: readonly ID[]
  readonly expandedValues: readonly ID[]
  readonly highlightedValue: ID | null
  readonly query: string
  readonly open: boolean
  readonly pending: boolean
  readonly disabled: boolean
  readonly: boolean
  readonly request: TreeSelectSearchRequest
  getChildren(parent: ID | null): readonly ID[]
  isBranch(id: ID): boolean
}`,relatedTypes:[`type:97eb8fd25124010d`],typeSummary:`{ value, expandedValues, highlightedValue, query, open, pending, disabled, readonly, … }`},"type:4e183ff1dbd23aa2":{declaration:`export type TreeViewSelectionMode = 'single' | 'multiple'`,relatedTypes:[]},"type:5dd60f347e1c4a32":{declaration:`export interface TabularMessages {
  /** Sort button of a column header without its own label, named by the column. */
  readonly sort: (column: string) => string
}`,relatedTypes:[]},"type:568495adc06d5bad":{declaration:`export interface TagsInputMessages {
  /** Placeholder of the tag input without a \`placeholder\`. */
  readonly placeholder: string
  /** Delete button of one tag without a \`removeLabel\`. */
  readonly remove: (tag: string) => string
  /** Reorder handle of one tag. */
  readonly move: (tag: string) => string
  /** Name of the reorderable tag list. */
  readonly order: string
  /** Validation message of a required tags input without tags. */
  readonly required: string
  /** Announcement after a paste splits into tags; \`skipped\` counts the tags the input rejected. */
  readonly pasted: (added: number, skipped: number) => string
}`,relatedTypes:[],typeSummary:`{ placeholder, remove(), move(), order, required, pasted() }`},"type:b8ee612d240fcdec":{declaration:`export interface TemporalMessages {
  /** Name of a date field, and the date input of a date-time field. */
  readonly date: string
  readonly month: string
  readonly year: string
  /** Name of a time field, and the time input of a date-time field or calendar. */
  readonly time: string
  readonly dateTime: string
  readonly dateRange: string
  readonly monthRange: string
  readonly yearRange: string
  readonly dateTimeRange: string
  /** Start input of a time range field. */
  readonly start: string
  /** End input of a time range field. */
  readonly end: string
  readonly startDate: string
  readonly endDate: string
  readonly startMonth: string
  readonly endMonth: string
  readonly startYear: string
  readonly endYear: string
  readonly startTime: string
  readonly endTime: string
  readonly startDateTime: string
  readonly endDateTime: string
  /** Placeholder of \`DateFieldValue\` without a date. */
  readonly datePlaceholder: string
  /** Placeholder of \`DateRangeFieldValue\` without a start date. */
  readonly startDatePlaceholder: string
  /** Placeholder of \`DateRangeFieldValue\` without an end date. */
  readonly endDatePlaceholder: string
  /** Picker trigger of a field, named after the field's label. */
  readonly openPicker: (label: string) => string
  /** Picker trigger used outside a field. */
  readonly openDatePicker: string
  readonly openDateRangePicker: string
  readonly openTimePicker: string
  readonly openTimeRangePicker: string
  /** Popup of a time range field. */
  readonly chooseTimeRange: string
  readonly previousWeek: string
  readonly nextWeek: string
  readonly previousMonth: string
  readonly nextMonth: string
  readonly previousYear: string
  readonly nextYear: string
  /** Moves the year list to the previous page of years. */
  readonly previousYears: string
  /** Moves the year list to the next page of years. */
  readonly nextYears: string
  readonly selectYear: string
  /** Opens the year and month view of a calendar; follows the shown year and month. */
  readonly chooseMonthYear: string
  /** Shown when no time can be chosen. */
  readonly noTimes: string
  /** Shown when a required inline time has no value. */
  readonly timeRequired: string
  /** Heading of a time picker column; \`unit\` is the unit name in the temporal display locale. */
  readonly timeColumn: (unit: string, column: TimeColumnUnit) => string
  /** Heading of the day period column; \`periods\` are its choices in the temporal display locale. */
  readonly dayPeriodColumn: (periods: string) => string
}`,relatedTypes:[`type:a8a9b012dbb2ffc4`],typeSummary:`{ date, month, year, time, dateTime, dateRange, monthRange, yearRange, … }`},"type:ef0b597a08514bdb":{declaration:`export interface TextInputMessages {
  /** Save button of an editable with actions. */
  readonly saveEdit: string
  /** Cancel button of an editable with actions. */
  readonly cancelEdit: string
  /** Preview text of an empty editable without a placeholder. */
  readonly edit: string
  /** Description of a read-only editable preview. */
  readonly readonly: string
  /** Increment button of a spin button; \`label\` is the spin button's label, if any. */
  readonly increase: (label?: string) => string
  /** Decrement button of a spin button; \`label\` is the spin button's label, if any. */
  readonly decrease: (label?: string) => string
  /** Name of the pin input cells when the pin input has no \`label\`. */
  readonly pinCode: string
  /** A pin input cell; \`index\` counts from 1. */
  readonly pinCell: (name: string, index: number, count: number) => string
  /** Shown when a required pin input is incomplete. */
  readonly pinRequired: string
  /** Placeholder of a quantity field without one. */
  readonly quantityPlaceholder: string
  /** Display unit select of a quantity field; \`label\` is the field's label, if any. */
  readonly displayUnit: (label?: string) => string
}`,relatedTypes:[],typeSummary:`{ saveEdit, cancelEdit, edit, readonly, increase(), decrease(), pinCode, pinCell(), … }`},"type:8669a72f182b7d82":{declaration:`type TabbedItem = {
  value: string
  label: string
  description?: string
  disabled?: boolean
  icon?: Component
  closeLabel?: string
}`,relatedTypes:[]},"type:7ec9ab8a44ce4937":{declaration:`export type TabsActivationMode = 'automatic' | 'manual'`,relatedTypes:[]},"type:38a45bd2df060bd1":{declaration:`export interface TabsRootSlotProps {
  readonly value: string
  readonly highlightedValue: string | null
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[]},"type:e2048d8cf6a4e955":{declaration:`export interface TooltipGroup {
  readonly [tooltipGroupBrand]: true
}`,relatedTypes:[],typeSummary:`{ … }`},"type:e2b4e3042ffed27b":{declaration:`export interface ToastRootSlotProps {
  readonly toast: ToastItem<string> | null
  readonly open: boolean
}`,relatedTypes:[`type:2097ff4b278f8cbe`]},"type:504db1ae1cc7e11c":{declaration:`export interface ToastInput<ID extends StableID = StableID> {
  readonly id: ID
  readonly title: string
  readonly description?: string
  readonly kind?: ToastKind /** \`null\` keeps the toast until dismissed. */
  readonly durationMs?: number | null
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:08065cf9a9d72d66`]},"type:2097ff4b278f8cbe":{declaration:`export interface ToastItem<ID extends StableID = StableID> {
  readonly id: ID
  readonly title: string
  readonly description: string | null
  readonly kind: ToastKind
  readonly durationMs: number | null
  readonly remainingMs: number | null
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:08065cf9a9d72d66`]},"type:3661d2a6e7f63db7":{declaration:`export type TimerTickHandler = (valueMs: number) => void`,relatedTypes:[]},"type:0031a4a12d525641":{declaration:`export type TimerCompleteHandler = (valueMs: number) => void`,relatedTypes:[]},"type:92c738aea4c852fe":{declaration:`export type TimerRunningChangeHandler = (
  running: boolean,
  cause: TimerRunningChangeCause
) => void`,relatedTypes:[`timer-running-change-cause`]},"type:dbe8803f8c97a7fe":{declaration:`export interface TimerSlotProps {
  readonly valueMs: number
  readonly running: boolean
  readonly completed: boolean
  readonly progress: number | null
  readonly parts: Readonly<Record<TimerItemType, number>>
  start(): void
  pause(): void
  resume(): void
  reset(): void
  restart(): void
}`,relatedTypes:[`type:a26b31e07ce8650b`],typeSummary:`{ valueMs, running, completed, progress, parts, start(), pause(), resume(), … }`},"type:ace9b5f3c8d7c585":{declaration:`export type TimerAction =
  'start' | 'pause' | 'resume' | 'reset' | 'restart' | 'toggle'`,relatedTypes:[]},"type:74347555f040a12d":{declaration:`export interface ToastProviderProps {
  readonly toasts?: readonly ToastInput<string>[]
  readonly initialToasts?: readonly ToastInput<string>[]
  readonly defaultDurationMs?: number | null
  readonly maxVisible?: number
  readonly closeLabel?: string
  readonly hotkey?: readonly string[] | false
  readonly pauseOnWindowBlur?: boolean
  readonly dismissOnEscape?: boolean
  readonly swipeDirection?: 'up' | 'right' | 'down' | 'left'
  readonly swipeThreshold?: number
}`,relatedTypes:[`type:504db1ae1cc7e11c`],typeSummary:`{ toasts?, initialToasts?, defaultDurationMs?, maxVisible?, closeLabel?, hotkey?, pauseOnWindowBlur?, dismissOnEscape?, … }`},"type:4cb11cbf2366b764":{declaration:`export type TreeReorderNode<ID extends string = string> = Omit<
  TreeReorderOptions<ID>['nodes'][number],
  'parentID'
> & {
  readonly parentID: NoInfer<ID> | null
}`,relatedTypes:[`type:23e1be0434b8b8e7`]},"type:de3b7dee603503b6":{declaration:`export interface TreeReorderMove<ID extends StableID = StableID> {
  readonly id: ID
  readonly previousParentID: ID | null
  readonly parentID: ID | null
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:1b57c03137a15ec9":{declaration:`export interface TreeReorderRootSlotProps<ID extends string = string> {
  readonly nodes: readonly TreeReorderNode<ID>[]
  readonly disabled: boolean
  readonly readonly: boolean
  readonly interaction: ReorderInteractionSnapshot<ID>
  getPreviewState: TreeReorderConnection<ID>['getPreviewState']
  cancelInteraction(): void
  refreshDropTarget(): void
  getChildren(parentID: NoInfer<ID> | null): readonly ID[]
  getParent(id: NoInfer<ID>): ID | null
  canMove(id: NoInfer<ID>, target: TreeReorderTarget<NoInfer<ID>>): boolean
}`,relatedTypes:[`type:4cb11cbf2366b764`,`reorder-interaction`,`type:13ad3335bb35833a`,`type:b3e36b3a5e9108e8`],typeSummary:`{ nodes, disabled, readonly, interaction, getPreviewState, cancelInteraction(), refreshDropTarget(), getChildren(), … }`},"type:b3e36b3a5e9108e8":{declaration:`export type TreeReorderTarget<ID extends string = string> = NativeDropTarget<ID>`,relatedTypes:[`type:4053e0b2e5c9cb98`]},"type:4053e0b2e5c9cb98":{declaration:`export interface TreeReorderDropTarget<ID extends StableID = StableID> {
  readonly parentID: ID | null
  readonly beforeID?: ID | null
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:357de78bd198a377":{declaration:`export interface TreeReorderState<ID extends StableID = StableID> {
  readonly nodes: readonly TreeNodeInput<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:f8984eddfd8db417`]},"type:0515737c369ee070":{declaration:`export type TransferTypeaheadOptions<ID extends StableID = StableID> =
  ListboxTypeaheadOptions<ID> & {
    /** Maximum buffered Unicode code points before restarting from the latest key. Default256. */
    readonly maxQueryLength?: number
  }`,relatedTypes:[`type:a807f85bc3d02e54`,`type:de35643fd34cbddb`],typeSummary:`ListboxTypeaheadOptions<ID> & { readonly maxQueryLength?: number; }`},"type:21d9f95e202a1187":{declaration:`export type TransferSide = 'source' | 'target'`,relatedTypes:[]},"type:78932450671811e1":{declaration:`export interface TransferMoveProposal<ID extends StableID = StableID> {
  readonly nodes: readonly TreeNodeInput<ID>[]
  readonly sourceValue: readonly ID[]
  readonly targetValue: readonly ID[]
  readonly sourceHighlightedValue: ID | null
  readonly targetHighlightedValue: ID | null
}`,description:`One complete move proposal, not independently committed pane updates.`,relatedTypes:[`type:a807f85bc3d02e54`,`type:f8984eddfd8db417`]},"type:dc867657623b5df0":{declaration:`export interface TransferRootSlotProps<ID extends string = string> {
  readonly nodes: readonly TreeNodeInput<ID>[]
  readonly sourceItems: readonly ID[]
  readonly targetItems: readonly ID[]
  readonly sourceValue: readonly ID[]
  readonly targetValue: readonly ID[]
  readonly sourceHighlightedValue: ID | null
  readonly targetHighlightedValue: ID | null
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[`type:f8984eddfd8db417`],typeSummary:`{ nodes, sourceItems, targetItems, sourceValue, targetValue, sourceHighlightedValue, targetHighlightedValue, disabled, … }`},"type:b0e4c5a4133a8379":{declaration:`export interface TreeGridRowInput<
  RowID extends StableID = StableID,
  CellID extends StableID = StableID
> {
  readonly id: RowID
  readonly parentID: RowID | null
  readonly cells: readonly (CellID | null)[]
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:8269dfb1ad807c16":{declaration:`export type TreeGridEditMode = 'navigation' | 'editing'`,relatedTypes:[]},"type:a63b0a41b2aa6b53":{declaration:`export interface TreeGridRootSlotProps {
  readonly value: string | null
  readonly expandedValue: readonly string[]
  readonly highlightedValue: string | null
  readonly editMode: TreeGridEditMode
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[`type:8269dfb1ad807c16`]},"type:5acb9ba6cdbf6360":{declaration:`export type TabularError = SectileError<TabularErrorCode>`,relatedTypes:[`type:cf4337478b28377d`,`type:5deeb733de45cadd`]},"type:ac9109859120fec9":{declaration:`export type TabularCellRecord = Readonly<Record<TabularColumnID, TabularWireValue>>`,relatedTypes:[`type:af1a64b39be9b727`,`type:6c1eb1dd88435719`]},"type:58f5354b9816ee79":{declaration:`export type TabularRow<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = TabularLeafRow<LeafCells> | TabularGroupRow<GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:720f1b603d30367f`,`type:1fce48dfe48c9403`]},"type:94d223cf9778b570":{declaration:`export interface TabularViewResponse<Row extends TabularRow = TabularRow> {
  readonly protocolVersion: 1
  readonly requestID: number
  readonly sourceGeneration: number
  readonly queryRevision: number
  readonly expansionRevision: number
  readonly viewRevision: number
  readonly access: TabularAccessRange
  readonly matchingLeafCount: TabularCount
  readonly visibleRowCount: TabularCount
  readonly rows: readonly Row[]
  readonly columnSchema: TabularColumnSchema
  readonly removedRowIDs: readonly TabularRowID[]
}`,relatedTypes:[`type:58f5354b9816ee79`,`type:9b4e3bfc699f4549`,`type:2120e2778c83faa2`,`type:d73fb767580a2964`,`type:9a43641e8202c666`],typeSummary:`{ protocolVersion: 1, requestID, sourceGeneration, queryRevision, expansionRevision, viewRevision, access, matchingLeafCount, … }`},"type:66b05d5b1f74657e":{declaration:`export interface TabularRequest {
  readonly protocolVersion: 1
  readonly requestID: number
  readonly sourceGeneration: number
  readonly queryRevision: number
  readonly expansionRevision: number
  readonly query: TabularQuery
  readonly expansion: readonly TabularGroupID[]
  readonly access: TabularAccessRange
  readonly columnSchemaRevision: number
}`,relatedTypes:[`type:92e5a903b83ae45d`,`type:014b91a6a62a2652`,`type:9b4e3bfc699f4549`],typeSummary:`{ protocolVersion: 1, requestID, sourceGeneration, queryRevision, expansionRevision, query, expansion, access, … }`},"type:d73fb767580a2964":{declaration:`export interface TabularColumnSchema {
  readonly revision: number
  readonly columns: readonly TabularColumnDefinition[]
  readonly headers: readonly TabularHeaderNode[]
}`,relatedTypes:[`type:fe343668c7b35743`,`type:b3f0a085da882bc0`]},"type:2ed7112426d4ea4a":{declaration:`export interface TabularResponseInput<Row extends TabularRow = TabularRow> {
  readonly columns: TabularColumnSchema['columns']
  readonly headers?: TabularColumnSchema['headers']
  readonly rows: readonly Row[]
  /** Defaults to the number of leaf rows in \`rows\`. */
  readonly matchingLeafCount?: number | 'unknown'
  /** Defaults to the number of rows in \`rows\`. */
  readonly visibleRowCount?: number | 'unknown'
  readonly removedRowIDs?: readonly TabularRowID[]
}`,description:`Rows and counts a remote source resolved for one request, with the column schema they belong to.`,relatedTypes:[`type:58f5354b9816ee79`,`type:d73fb767580a2964`,`type:9a43641e8202c666`],typeSummary:`{ columns, headers?, rows, matchingLeafCount?, visibleRowCount?, removedRowIDs? }`},"type:81e4d99901b97e0a":{declaration:`export interface TabularGroupSelectionScope {
  readonly groupID: TabularGroupID
  readonly sourceGeneration: number
  readonly queryRevision: number
  readonly rowSelectionRevision: number
  readonly membershipRevision: number
}`,relatedTypes:[`type:014b91a6a62a2652`]},"type:9a43641e8202c666":{declaration:`export type TabularRowID = string`,relatedTypes:[]},"type:65250d1d67171dd5":{declaration:`export interface TreeGridHeaderCellSlotProps {
  readonly columnIndex: number
  readonly label: string
}`,relatedTypes:[]},"type:e126838430144df7":{declaration:`export interface TreeGridRowSlotProps extends TreeGridRootSlotProps {
  readonly value: string
  readonly expanded: boolean
}`,relatedTypes:[`type:a63b0a41b2aa6b53`]},"type:15d1ebc6847bee2e":{declaration:`export interface TreeGridCellSlotProps extends TreeGridRootSlotProps {
  readonly value: string
  readonly selected: boolean
  readonly highlighted: boolean
  readonly editing: boolean
}`,relatedTypes:[`type:a63b0a41b2aa6b53`]},"type:e9f22e8e5a889da5":{declaration:`export type TagsInputRemoveLabelResolver = (
  value: string,
  index: number
) => string | undefined`,description:`Return undefined to use the owner's default removal name.`,relatedTypes:[]},"type:4d4b9eb28e76dad5":{declaration:`export type TimeFieldHourCycle = 'h11' | 'h12' | 'h23' | 'h24'`,relatedTypes:[]},"type:80541d7f03948c14":{declaration:`export interface TimeFieldFormatOptions {
  readonly precision: TimeFieldPrecision
  readonly hourCycle?: TimeFieldHourCycle
  readonly order?: readonly TimeFieldFormatPart[]
  readonly literals?: readonly string[]
  readonly digits?: FieldDigits
  readonly dayPeriods?: readonly [string, string]
}`,relatedTypes:[`type:8c162af4784fa045`,`type:4d4b9eb28e76dad5`,`type:6e7865b4cf40b7da`,`type:488b74f81ae06553`]},"type:8c162af4784fa045":{declaration:`export type TimeFieldPrecision = 'minute' | 'second' | 'millisecond'`,relatedTypes:[]},"type:6e7865b4cf40b7da":{declaration:`export type TimeFieldFormatPart =
  'hour' | 'minute' | 'second' | 'millisecond' | 'dayPeriod'`,relatedTypes:[]},"type:3d06fe2fc38c5bf2":{declaration:`export type TimeChoiceMode = boolean | 'hour'`,relatedTypes:[]},"type:6fdb400f7940d427":{declaration:`export interface TimeRange {
  readonly start: TimeValue
  readonly end: TimeValue
}`,relatedTypes:[`time-value`]},"type:e1858a5e5299518e":{declaration:`export interface TimeRangeFieldRootSlotProps {
  readonly value: TimeRange | null
  readonly startText: string
  readonly endText: string
  readonly active: 'start' | 'end'
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[`type:6fdb400f7940d427`]},"type:d90bb3a8bdd53dbf":{declaration:`export interface TemporalFormatter {
  readonly locale: string
  readonly timeZone: string
  readonly dateOrder: readonly DateSegment[]
  readonly capabilities: {
    readonly calendar: 'gregory'
    readonly dateParts: true
    readonly timePrecisions: readonly TemporalTimePrecision[]
  }
  date(value: DateValue): TemporalFormatResult<string>
  time(
    value: TimeValue,
    precision?: TemporalTimePrecision
  ): TemporalFormatResult<string>
  dateTime(
    value: DateTimeValue,
    precision?: TemporalTimePrecision
  ): TemporalFormatResult<string>
  month(
    value: CalendarMonthValue,
    width?: 'long' | 'short' | 'narrow'
  ): TemporalFormatResult<string>
  year(value: Pick<DateValue, 'year'>): TemporalFormatResult<string>
  weekday(
    value: DateValue,
    width?: 'long' | 'short' | 'narrow'
  ): TemporalFormatResult<string>
  /** Unix milliseconds to a civil date in the configured zone; never reads now. */
  dateAt(instant: number): TemporalFormatResult<DateValue>
  dateFieldFormat(): TemporalFormatResult<DateFieldFormat>
  timeFieldFormat(
    precision?: TemporalTimePrecision
  ): TemporalFormatResult<TimeFieldFormat>
  dateTimeFieldFormat(
    precision?: TemporalTimePrecision
  ): TemporalFormatResult<DateTimeFieldFormat>
}`,relatedTypes:[`type:f7e9efb435454e71`,`type:fa6d4480d9a40f7f`,`date-value`,`type:31671278d9ceb4a6`,`time-value`,`date-time-value`,`type:f890312fffc5ced6`,`type:8c322257b11c7305`,`time-field-format`,`date-time-field-format`],typeSummary:`{ locale, timeZone, dateOrder, capabilities, date(), time(), dateTime(), month(), … }`},"type:99a96e9912209b72":{declaration:`export interface TemporalFormatterOptions {
  readonly locale: string
  readonly timeZone: string
}`,relatedTypes:[]},"type:bfd7d83444ec8e2b":{declaration:`export interface TextFieldModelModifiers {
  readonly lazy?: boolean
  readonly number?: boolean
  readonly trim?: boolean
}`,relatedTypes:[]},"type:03fc32bba566672e":{declaration:`type Targets = Record<string, SlotTarget>`,relatedTypes:[`type:8250be7c3117e24a`]},"type:bea187c53edec411":{declaration:`export type ThemeTokenName = {
  [Key in StyleTokenName]: Definitions[Key][2] extends true ? Key : never
}[StyleTokenName]`,relatedTypes:[`style-token-name`,`type:5795e16e648c7914`]},"type:d2463226199029d9":{declaration:`type ThemeValues = {
  color: Color
  length: Length
  font: string
  number: \`\${number}\`
  shadow: string
}`,relatedTypes:[`type:8e0c2ac7d33828a3`,`type:14a5a1b812347ca3`]},"type:78cfe4b362100366":{declaration:`export interface TrackGridLayoutState<ID extends StableID = StableID> {
  readonly [trackGridLayoutStateBrand]: true
  readonly rows: ExtentIndex
  readonly columns: ExtentIndex
  readonly regions: VirtualIndexedView<GridRegion<ID>>
  readonly rowGap: number
  readonly columnGap: number
  readonly rowFlow: LinearFlow
  readonly columnFlow: LinearFlow
  readonly maxRegions: number
  readonly generation: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:65302c03e9c26494`,`type:42c25e0dd5e0a792`,`type:b95537f75d63ccb0`,`type:ad3824762e38a77c`],typeSummary:`{ rows, columns, regions, rowGap, columnGap, rowFlow, columnFlow, maxRegions, … }`},"type:6c5a805b97b91983":{declaration:`export interface TrackGridLayoutInput {
  readonly rowGap?: number
  readonly columnGap?: number
  readonly rowFlow?: LinearFlow
  readonly columnFlow?: LinearFlow
  readonly maxRegions?: number
}`,relatedTypes:[`type:ad3824762e38a77c`]},"type:fabf79a59b5eeb68":{declaration:`export type TrackGridMutation<ID extends StableID = StableID> =
  | {
      readonly type: 'replace-regions'
      readonly regions: readonly GridRegion<ID>[]
    }
  | {
      readonly type: 'patch-dense-regions'
      readonly patch: SequencePatch<ID>
    }
  | {
      readonly type: 'splice-tracks'
      readonly axis: 'row' | 'column'
      readonly index: number
      readonly deleteCount: number
      readonly inserted: readonly Extent[]
    }
  | {
      readonly type: 'reconfigure-dense'
      readonly rowPatch?: TrackGridExtentPatch
      readonly rowExtents?: ExtentIndex
      readonly columnPatch?: TrackGridExtentPatch
      readonly columnExtent?: Extent
      readonly regionPatch?: SequencePatch<ID>
      readonly rowGap?: number
      readonly columnGap?: number
      readonly invalidateMeasurements?: boolean
    }`,relatedTypes:[`type:a807f85bc3d02e54`,`type:b95537f75d63ccb0`,`type:4b929310326f7eb9`,`type:9aebe6173c84ae94`,`type:e23dc5f70e60766d`,`type:65302c03e9c26494`],typeSummary:`{ type: 'replace-regions', regions } | { type: 'patch-dense-regions', patch } | { type: 'splice-tracks', axis: 'row' | 'column', index, deleteCount, inserted } | { type: 'reconfigure-dense', rowPatch?, rowExtents?, columnPatch?, columnExtent?, regionPatch?, rowGap?, columnGap?, … }`},"type:626118aec8a27fb2":{declaration:`export type TabularResult<T> = Result<T, TabularErrorCode>`,relatedTypes:[`type:d92f39c85a24b151`,`type:5deeb733de45cadd`]},"type:4384989efd6601e9":{declaration:`export type TabularQueryValue =
  | null
  | boolean
  | number
  | string
  | readonly TabularQueryValue[]
  | {
      readonly [key: string]: TabularQueryValue
    }`,relatedTypes:[]},"type:70eb497628cb76ca":{declaration:`export interface Tree<ID extends StableID = StableID> {
  readonly size: number
  readonly roots: Sequence<ID>
  has(id: ID): boolean
  parentOf(id: ID): ID | null
  childrenOf(id: ID): Sequence<ID> | null
  isLeaf(id: ID): boolean | null
  depthOf(id: ID): number | null
  ancestorsOf(id: ID): readonly ID[] | null
  subtreeIntervalOf(id: ID): TreeSubtreeInterval | null
  preorder(): Sequence<ID>
  postorder(): Sequence<ID>
  normalizeExpansion(expanded: Iterable<ID>): Expansion<ID>
  visible(expansion: Expansion<ID> | Iterable<ID>): Sequence<ID>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:2680f080e8126207`,`type:cdd7e24b881223fb`,`type:f421f60fcbb9f6e2`],typeSummary:`{ size, roots, has(), parentOf(), childrenOf(), isLeaf(), depthOf(), ancestorsOf(), … }`},"type:a8a9b012dbb2ffc4":{declaration:`export type TimeColumnUnit = 'hour' | 'minute' | 'second' | 'millisecond'`,description:`A time picker column that shows a unit name.`,relatedTypes:[]},"type:08065cf9a9d72d66":{declaration:`export type ToastKind = string`,description:"User-defined notification category projected to `data-kind`.",relatedTypes:[]},"type:a26b31e07ce8650b":{declaration:`export type TimerItemType = keyof TimerParts`,relatedTypes:[`type:0a5494b8c547749d`]},"type:23e1be0434b8b8e7":{declaration:`export interface TreeReorderOptions<
  ID extends StableID = StableID
> extends ReorderHostOptions<ID> {
  readonly nodes: readonly TreeNodeInput<ID>[]
  readonly layout?: 'tree' | 'columns'
  readonly direction?: ReadingDirection
  readonly readOnly?: boolean
  readonly policies?: Pick<TreeReorderPolicies<NoInfer<ID>>, 'canMove' | 'capacity'>
  readonly onOrderChange?: (nodes: readonly TreeNodeInput<ID>[]) => void
  /** Delegate focus restoration to a host that replaces items after a keyboard move. */
  readonly onKeyboardFocus?: (
    id: ID,
    previous: HTMLElement,
    origin: Element,
    state: TreeReorderState<ID>
  ) => void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:a880b3a8ce8c2846`,`type:f8984eddfd8db417`,`type:10f3dd6f3fb0d120`,`type:8e36c718ded3c05f`,`type:357de78bd198a377`],typeSummary:`{ nodes, layout?: 'tree' | 'columns', direction?, readOnly?, policies?, onOrderChange?(), onKeyboardFocus?() }`},"type:13ad3335bb35833a":{declaration:`export interface TreeReorderConnection<
  ID extends StableID = StableID
> extends ReorderInteractionConnection<ID, TreeReorderState<ID>> {
  getSnapshot(): RevisionSnapshot<TreeReorderState<ID>>
  syncOrder(
    nodes: readonly TreeNodeInput<ID>[]
  ): Result<RevisionSnapshot<TreeReorderState<ID>>>
  setItemAttributes(element: HTMLElement, id: ID): void
  removeItem(element: HTMLElement): void
  setDropTarget(
    element: HTMLElement,
    target: TreeReorderDropTarget<NoInfer<ID>>
  ): void
  removeDropTarget(element: HTMLElement): void
  canMove(id: NoInfer<ID>, target: TreeReorderDropTarget<NoInfer<ID>>): boolean
  handleEvent(event: TreeReorderEvent<ID>): boolean
  /**
   * The tree layout's single Tab stop: the last focused registered item, otherwise the first registered item in
   * tree order. Columns layout keeps every item in the Tab sequence and returns null.
   */
  getTabStop(): ID | null
  disconnect(): void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:68f77ab35e3cbf7f`,`type:357de78bd198a377`,`type:884b64a1fb0a6785`,`type:f8984eddfd8db417`,`type:d92f39c85a24b151`,`type:4053e0b2e5c9cb98`,`type:3cfcfe64e1bdb803`],typeSummary:`{ getSnapshot(), syncOrder(), setItemAttributes(), removeItem(), setDropTarget(), removeDropTarget(), canMove(), handleEvent(), … }`},"type:a44252367f5015bd":{declaration:`export type TabularCommand =
  | {
      readonly type: 'request-view'
      readonly request: TabularRequest
    }
  | {
      readonly type: 'request-bulk-selection'
      readonly target: TabularSelectionTarget
    }`,relatedTypes:[`type:66b05d5b1f74657e`,`type:0365439baa5003fd`]},"type:37bc3dc878d3f76a":{declaration:`export interface TabularCellAddress {
  readonly rowID: TabularRowID
  readonly columnID: TabularColumnID
}`,relatedTypes:[`type:9a43641e8202c666`,`type:af1a64b39be9b727`]},"type:6c1eb1dd88435719":{declaration:`export type TabularWireValue = TabularQueryValue`,relatedTypes:[`type:4384989efd6601e9`]},"type:5deeb733de45cadd":{declaration:`export type TabularErrorCode =
  | TabularLimitErrorCode
  | 'invalid-limit'
  | 'invalid-id'
  | 'invalid-cell-codec'
  | 'invalid-column-definition'
  | 'invalid-header-node'
  | 'invalid-query-value'
  | 'invalid-query-descriptor'
  | 'invalid-query-event'
  | 'invalid-data-table-event'
  | 'invalid-source'
  | 'source-policy-failed'
  | 'missing-policy-key'
  | 'duplicate-identity'
  | 'invalid-controlled-shape'
  | 'controlled-value-required'
  | 'controller-disposed'
  | 'uncontrolled-value-update'
  | 'stale-revision'
  | 'revision-ceiling-reached'
  | 'profile-view-mismatch'
  | 'response-envelope-mismatch'
  | 'stale-request'
  | 'stale-source-generation'
  | 'stale-query-revision'
  | 'stale-view-revision'
  | 'invalid-selection-range'
  | 'group-selection-unavailable'
  | 'group-selection-pending'
  | 'invalid-group-selection-delta'
  | 'group-selection-failed'
  | 'invalid-edit-target'
  | 'duplicate-source-executor'`,relatedTypes:[`type:7c2298a61021d620`],typeSummary:`TabularLimitErrorCode | 'invalid-limit' | 'invalid-id' | 'invalid-cell-codec' | …`},"type:af1a64b39be9b727":{declaration:`export type TabularColumnID = string`,relatedTypes:[]},"type:720f1b603d30367f":{declaration:`export interface TabularLeafRow<Cells extends object = TabularCellRecord> {
  readonly kind: 'leaf'
  readonly id: TabularRowID
  readonly cells: TabularWireCells<Cells>
}`,relatedTypes:[`type:ac9109859120fec9`,`type:9a43641e8202c666`,`type:a9917a3eacad39b4`]},"type:1fce48dfe48c9403":{declaration:`export interface TabularGroupRow<Cells extends object = TabularCellRecord> {
  readonly kind: 'group'
  readonly id: TabularGroupID
  readonly parentGroupID: TabularGroupID | null
  readonly depth: number
  readonly expanded: boolean
  readonly cells: TabularWireCells<Cells>
  readonly contextOnly?: boolean
}`,relatedTypes:[`type:ac9109859120fec9`,`type:014b91a6a62a2652`,`type:a9917a3eacad39b4`]},"type:9b4e3bfc699f4549":{declaration:`export type TabularAccessRange =
  | {
      readonly kind: 'page'
      readonly page: number
      readonly itemsPerPage: number
    }
  | {
      readonly kind: 'window'
      readonly start: number
      readonly count: number
    }`,relatedTypes:[]},"type:2120e2778c83faa2":{declaration:`export type TabularCount =
  | {
      readonly kind: 'known'
      readonly value: number
    }
  | {
      readonly kind: 'unknown'
    }`,relatedTypes:[]},"type:92e5a903b83ae45d":{declaration:`export interface TabularQuery {
  readonly sort: readonly TabularSort[]
  readonly filters: readonly TabularFilter[]
  readonly groups: readonly TabularGroup[]
  readonly aggregates: readonly TabularAggregate[]
  readonly pivots: readonly TabularPivot[]
}`,relatedTypes:[`type:fd9bf9d0e85732c4`,`type:903f7d530c8e6904`,`type:bd7679ba7533a5dd`,`type:75a51957c597f17c`,`type:f362df69fad8ad83`]},"type:014b91a6a62a2652":{declaration:`export type TabularGroupID = string`,relatedTypes:[]},"type:fe343668c7b35743":{declaration:`export interface TabularColumnDefinition {
  readonly id: TabularColumnID
  readonly label?: string
  readonly capabilities?: readonly TabularColumnCapability[]
  readonly initialVisible?: boolean
  readonly initialPin?: TabularPinRegion
  readonly headerNodeID?: TabularHeaderNodeID
}`,relatedTypes:[`type:af1a64b39be9b727`,`type:51fb6cf0c426105d`,`type:175a3bc4363cfc06`,`type:8de03ed497922000`]},"type:b3f0a085da882bc0":{declaration:`export type TabularHeaderNode =
  | {
      readonly kind: 'column'
      readonly id: TabularHeaderNodeID
      readonly columnID: TabularColumnID
      readonly label?: string
    }
  | {
      readonly kind: 'group'
      readonly id: TabularHeaderNodeID
      readonly label?: string
      readonly children: readonly TabularHeaderNode[]
    }`,relatedTypes:[`type:8de03ed497922000`,`type:af1a64b39be9b727`],typeSummary:`{ kind: 'column', id, columnID, label? } | { kind: 'group', id, label?, children }`},"type:0b29b6aac22ae3b9":{declaration:`export interface TabularSnapshot {
  readonly revision: number
  readonly state: TabularState
}`,relatedTypes:[`type:32decd2ae1d202ff`]},"type:daba6c25b38689f4":{declaration:`export interface TabularComponent<Props, SlotProps> {
  new (props: TabularPublicProps<Props>): {
    $props: TabularPublicProps<Props>
    $slots: {
      readonly default?: (props: SlotProps) => VNodeChild
    }
  }
}`,relatedTypes:[`type:f6781ab76fd1d2a3`],typeSummary:`{ … }`},"type:1d4ddbba8aba9ef9":{declaration:`export interface TabularBodyComponent<
  Props extends {
    readonly manual?: boolean
  },
  RootSlotProps,
  BodySlotProps
> {
  new <Manual extends boolean = false>(
    props: Omit<TabularPublicProps<Props>, 'manual'> & {
      readonly manual?: Manual
    }
  ): {
    $props: Omit<TabularPublicProps<Props>, 'manual'> & {
      readonly manual?: Manual
    }
    $slots: {
      readonly default?: (
        props: Manual extends true ? RootSlotProps : BodySlotProps
      ) => VNodeChild
      readonly empty?: (props: RootSlotProps) => VNodeChild
    }
  }
}`,relatedTypes:[`type:f6781ab76fd1d2a3`],typeSummary:`{ … }`},"type:e9ec36f9f786ca0f":{declaration:`export interface TabularLimits {
  readonly maxIDCodeUnits: number
  readonly maxRows: number
  readonly maxColumns: number
  readonly maxProjectedCells: number
  readonly maxGroupDepth: number
  readonly maxSortRules: number
  readonly maxFilterRules: number
  readonly maxGroupDescriptors: number
  readonly maxAggregateDescriptors: number
  readonly maxPivotDescriptors: number
  readonly maxPivotColumns: number
  readonly maxSelectionIDs: number
  readonly maxScanRecords: number
  readonly maxQueryValueDepth: number
  readonly maxQueryValueCodeUnits: number
  readonly maxQueryValueNodes: number
}`,relatedTypes:[],typeSummary:`{ maxIDCodeUnits, maxRows, maxColumns, maxProjectedCells, maxGroupDepth, maxSortRules, maxFilterRules, maxGroupDescriptors, … }`},"type:fa6d4480d9a40f7f":{declaration:`export type TemporalTimePrecision = 'minute' | 'second' | 'millisecond'`,relatedTypes:[]},"type:31671278d9ceb4a6":{declaration:`export type TemporalFormatResult<T> = Result<T, TemporalFormatErrorCode>`,relatedTypes:[`type:d92f39c85a24b151`,`type:7c627d2b2094f3cf`]},"type:e23dc5f70e60766d":{declaration:`export interface TrackGridExtentPatch {
  readonly index: number
  readonly deleteCount: number
  readonly inserted: readonly Extent[]
}`,relatedTypes:[`type:9aebe6173c84ae94`]},"type:cdd7e24b881223fb":{declaration:`export interface TreeSubtreeInterval {
  readonly start: number
  readonly endExclusive: number
}`,relatedTypes:[]},"type:0a5494b8c547749d":{declaration:`export interface TimerParts {
  readonly days: number
  readonly hours: number
  readonly minutes: number
  readonly seconds: number
  readonly milliseconds: number
}`,relatedTypes:[]},"type:8e36c718ded3c05f":{declaration:`export interface TreeReorderPolicies<
  ID extends StableID = StableID
> extends TreeReorderConstraints {
  /** Roots may reorder, but cannot become children and children cannot become roots. */
  readonly preserveRoots?: boolean
  readonly canMove?: (move: TreeReorderMove<ID>) => boolean
  /** Direct-child limit. Queried once only when destination membership increases. */
  readonly capacity?: (parentID: ID | null) => number | undefined
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6776e7d4f2ae6356`,`type:de3b7dee603503b6`]},"type:3cfcfe64e1bdb803":{declaration:`export type TreeReorderEvent<ID extends StableID = StableID> =
  | {
      readonly type: 'move-node'
      readonly id: ID
      readonly parentID: ID | null
      readonly beforeID?: ID | null
    }
  /** Moves disjoint subtree roots in supplied order, publishing one atomic update. */
  | {
      readonly type: 'move-nodes'
      readonly ids: readonly ID[]
      readonly parentID: ID | null
      readonly beforeID?: ID | null
    }`,relatedTypes:[`type:a807f85bc3d02e54`],typeSummary:`{ type: 'move-node', id, parentID, beforeID? } | { type: 'move-nodes', ids, parentID, beforeID? }`},"type:0365439baa5003fd":{declaration:`export type TabularSelectionTarget =
  | TabularRowSelection
  | {
      readonly kind: 'group-leaves'
      readonly sourceGeneration: number
      readonly queryRevision: number
      readonly groupID: TabularGroupID
      readonly excludedRowIDs: readonly TabularRowID[]
      readonly intent?: TabularGroupSelectionIntent
    }`,relatedTypes:[`tabular-row-selection`,`type:014b91a6a62a2652`,`type:9a43641e8202c666`,`type:3831295321d767a4`],typeSummary:`TabularRowSelection | { kind: 'group-leaves', sourceGeneration, queryRevision, groupID, excludedRowIDs, intent? }`},"type:7c2298a61021d620":{declaration:`export type TabularLimitErrorCode =
  | 'id-code-unit-ceiling-exceeded'
  | 'row-ceiling-exceeded'
  | 'column-ceiling-exceeded'
  | 'projected-cell-ceiling-exceeded'
  | 'group-depth-ceiling-exceeded'
  | 'sort-rule-ceiling-exceeded'
  | 'filter-rule-ceiling-exceeded'
  | 'group-descriptor-ceiling-exceeded'
  | 'aggregate-descriptor-ceiling-exceeded'
  | 'pivot-descriptor-ceiling-exceeded'
  | 'pivot-column-ceiling-exceeded'
  | 'selection-id-ceiling-exceeded'
  | 'scan-record-ceiling-exceeded'
  | 'query-value-depth-ceiling-exceeded'
  | 'query-value-code-unit-ceiling-exceeded'
  | 'query-value-node-ceiling-exceeded'`,relatedTypes:[],typeSummary:`'id-code-unit-ceiling-exceeded' | 'row-ceiling-exceeded' | 'column-ceiling-exceeded' | 'projected-cell-ceiling-exceeded' | …`},"type:a9917a3eacad39b4":{declaration:`export type TabularWireCells<Cells extends object> = Readonly<{
  [Column in keyof Cells]: Extract<Cells[Column], TabularWireValue>
}>`,relatedTypes:[`type:6c1eb1dd88435719`]},"type:fd9bf9d0e85732c4":{declaration:`export interface TabularSort {
  readonly id: TabularDescriptorID
  readonly columnID: TabularColumnID
  readonly direction: 'ascending' | 'descending'
  readonly comparator: TabularPolicyKey
}`,relatedTypes:[`type:8497ca0afac24dcf`,`type:af1a64b39be9b727`,`type:7fe40ba0bb3feaae`]},"type:903f7d530c8e6904":{declaration:`export interface TabularFilter {
  readonly id: TabularDescriptorID
  readonly scope: 'global' | 'column'
  readonly columnID?: TabularColumnID
  readonly predicate: TabularPolicyKey
  readonly value: TabularQueryValue
  readonly enabled?: boolean
}`,relatedTypes:[`type:8497ca0afac24dcf`,`type:af1a64b39be9b727`,`type:7fe40ba0bb3feaae`,`type:4384989efd6601e9`]},"type:bd7679ba7533a5dd":{declaration:`export interface TabularGroup {
  readonly id: TabularDescriptorID
  readonly columnID: TabularColumnID
  readonly policy: TabularPolicyKey
}`,relatedTypes:[`type:8497ca0afac24dcf`,`type:af1a64b39be9b727`,`type:7fe40ba0bb3feaae`]},"type:75a51957c597f17c":{declaration:`export interface TabularAggregate {
  readonly id: TabularDescriptorID
  readonly columnID: TabularColumnID
  readonly policy: TabularPolicyKey
}`,relatedTypes:[`type:8497ca0afac24dcf`,`type:af1a64b39be9b727`,`type:7fe40ba0bb3feaae`]},"type:f362df69fad8ad83":{declaration:`export interface TabularPivot {
  readonly id: TabularDescriptorID
  readonly columnID: TabularColumnID
  readonly valuePolicy: TabularPolicyKey
  readonly aggregateIDs: readonly TabularDescriptorID[]
}`,relatedTypes:[`type:8497ca0afac24dcf`,`type:af1a64b39be9b727`,`type:7fe40ba0bb3feaae`]},"type:51fb6cf0c426105d":{declaration:`export type TabularColumnCapability =
  'sort' | 'filter' | 'group' | 'aggregate' | 'pivot' | 'edit'`,relatedTypes:[]},"type:175a3bc4363cfc06":{declaration:`export type TabularPinRegion = 'start' | 'center' | 'end'`,relatedTypes:[]},"type:8de03ed497922000":{declaration:`export type TabularHeaderNodeID = string`,relatedTypes:[]},"type:7d82d6bf68737102":{declaration:`export interface TabularControlledValues {
  readonly query?: TabularQuery
  readonly rowSelection?: TabularRowSelection
  readonly columnState?: TabularColumnState
  readonly accessState?: TabularAccessState
  readonly expansion?: readonly TabularGroupID[]
}`,relatedTypes:[`type:92e5a903b83ae45d`,`tabular-row-selection`,`type:62117f226cc816a2`,`type:c9daf44d3ee07fde`,`type:014b91a6a62a2652`]},"type:99ec446c2750c26c":{declaration:`export type TabularAcceptedViewState<Row extends TabularRow = TabularRow> =
  | {
      readonly kind: 'none'
    }
  | {
      readonly kind: 'stale'
      readonly view: TabularView<Row>
    }
  | {
      readonly kind: 'current'
      readonly view: TabularView<Row>
    }`,relatedTypes:[`type:58f5354b9816ee79`,`type:86321c67a5994e26`],typeSummary:`{ kind: 'none' } | { kind: 'stale', view } | { kind: 'current', view }`},"type:c93ea7247c6a879e":{declaration:`export type TabularRequestState =
  | {
      readonly kind: 'idle'
      readonly pendingRequest: null
    }
  | {
      readonly kind: 'pending'
      readonly pendingRequest: TabularRequest
    }
  | {
      readonly kind: 'ready'
      readonly pendingRequest: null
    }`,relatedTypes:[`type:66b05d5b1f74657e`],typeSummary:`{ kind: 'idle', pendingRequest: null } | { kind: 'pending', pendingRequest } | { kind: 'ready', pendingRequest: null }`},"type:32decd2ae1d202ff":{declaration:`export interface TabularState {
  readonly query: TabularQuery
  readonly rowSelection: TabularRowSelection
  readonly rowSelectionRevision: number
  readonly groupSelection: TabularGroupSelectionState
  readonly columnState: TabularColumnState
  readonly accessState: TabularAccessState
  readonly expansion: readonly TabularGroupID[]
  readonly queryRevision: number
  readonly expansionRevision: number
  readonly sourceGeneration: number
  readonly requestRevision: number
  readonly columnSchemaRevision: number
  readonly projectionGeneration: TabularProjectionGeneration
  readonly requestState: TabularRequestState
  readonly acceptedViewState: TabularAcceptedViewState
}`,relatedTypes:[`type:92e5a903b83ae45d`,`tabular-row-selection`,`type:0f32bdf64c41ade0`,`type:62117f226cc816a2`,`type:c9daf44d3ee07fde`,`type:014b91a6a62a2652`,`type:78ca526d3dc6ad42`,`type:c93ea7247c6a879e`,`type:99ec446c2750c26c`],typeSummary:`{ query, rowSelection, rowSelectionRevision, groupSelection, columnState, accessState, expansion, queryRevision, … }`},"type:62117f226cc816a2":{declaration:`export interface TabularColumnState {
  readonly order: readonly TabularColumnID[]
  readonly hidden: readonly TabularColumnID[]
  readonly pinnedStart: readonly TabularColumnID[]
  readonly pinnedEnd: readonly TabularColumnID[]
}`,relatedTypes:[`type:af1a64b39be9b727`]},"type:c9daf44d3ee07fde":{declaration:`export type TabularAccessState =
  | {
      readonly kind: 'page'
      readonly page: number
      readonly itemsPerPage: number
      readonly visibleRowCount: number | null
      readonly pagination: PaginationState | null
    }
  | {
      readonly kind: 'window'
      readonly window: CollectionWindowState<TabularRowID>
    }`,relatedTypes:[`type:0c8fab1067a7f6e9`,`type:2bc847f7a93a3b2e`,`type:9a43641e8202c666`],typeSummary:`{ kind: 'page', page, itemsPerPage, visibleRowCount, pagination } | { kind: 'window', window }`},"type:f6781ab76fd1d2a3":{declaration:`export type TabularPublicProps<Props> = Props &
  VNodeProps &
  AllowedComponentProps &
  ComponentCustomProps`,relatedTypes:[]},"type:fbff3b76a461b7cb":{declaration:`export interface TabularAutomaticBodyProps {
  readonly manual?: boolean
  /** Attributes for each automatic row; canonical identity and semantics remain owned. */
  readonly rowAttributes?: Readonly<Record<string, unknown>>
}`,relatedTypes:[]},"type:7c627d2b2094f3cf":{declaration:`export type TemporalFormatErrorCode =
  | TemporalErrorCode
  | 'dom.temporal-format-invalid'
  | 'dom.temporal-format-limit'
  | 'dom.temporal-locale-unavailable'
  | 'dom.temporal-zone-invalid'
  | 'dom.temporal-format-unavailable'`,relatedTypes:[`type:39b92db6942e50f5`]},"type:0863b9ff78b5f818":{declaration:`interface Types<Input = unknown, Output = Input> {
  readonly input: Input
  readonly output: Output
}`,description:`스키마의 입력과 출력 타입을 TypeScript에 알려줍니다.`,relatedTypes:[]},"type:6776e7d4f2ae6356":{declaration:`export interface TreeReorderConstraints {
  /** Per-call depth bound (root0), not retained in state; omitted means unrestricted. */
  readonly maxDepth?: number
}`,relatedTypes:[]},"type:3831295321d767a4":{declaration:`export interface TabularGroupSelectionIntent {
  readonly requestID: number
  readonly scope: TabularGroupSelectionScope
  readonly selected: boolean
  readonly rowSelection: TabularRowSelection
  readonly changedRowCount: number
}`,relatedTypes:[`type:81e4d99901b97e0a`,`tabular-row-selection`]},"type:8497ca0afac24dcf":{declaration:`export type TabularDescriptorID = string`,relatedTypes:[]},"type:7fe40ba0bb3feaae":{declaration:`export type TabularPolicyKey = string`,relatedTypes:[]},"type:86321c67a5994e26":{declaration:`export interface TabularView<Row extends TabularRow = TabularRow> {
  readonly requestID: number
  readonly sourceGeneration: number
  readonly queryRevision: number
  readonly expansionRevision: number
  readonly viewRevision: number
  readonly access: TabularAccessRange
  readonly matchingLeafCount: TabularCount
  readonly visibleRowCount: TabularCount
  readonly rows: readonly Row[]
  readonly columnSchema: TabularColumnSchema
}`,relatedTypes:[`type:58f5354b9816ee79`,`type:9b4e3bfc699f4549`,`type:2120e2778c83faa2`,`type:d73fb767580a2964`],typeSummary:`{ requestID, sourceGeneration, queryRevision, expansionRevision, viewRevision, access, matchingLeafCount, visibleRowCount, … }`},"type:0f32bdf64c41ade0":{declaration:`export interface TabularGroupSelectionState {
  readonly membershipRevision: number | null
  readonly requestRevision: number
  readonly pending: TabularGroupSelectionIntent | null
  readonly error: TabularError | null
}`,relatedTypes:[`type:3831295321d767a4`,`type:5acb9ba6cdbf6360`]},"type:78ca526d3dc6ad42":{declaration:`export type TabularProjectionGeneration = number`,relatedTypes:[]},"type:c1a33d2bed6eebbf":{declaration:`export interface TabularDOMColumnSizeState {
  readonly revision: number
  readonly values: Readonly<Record<TabularColumnID, number>>
}`,relatedTypes:[`type:af1a64b39be9b727`]},"type:39b92db6942e50f5":{declaration:`export type TemporalErrorCode = CoreErrorCode | TemporalOwnErrorCode`,relatedTypes:[`type:8d008efdafedd382`,`type:f1222b79c6ee89a4`]},"type:0d37b1b8ace29ab9":{declaration:`export interface TabularOptions {
  readonly columns: readonly TabularColumnDefinition[]
  readonly headers?: readonly TabularHeaderNode[]
  readonly limits?: Partial<TabularLimits>
  readonly controlled?: TabularControlledOwnership
  readonly initialValues?: TabularControlledValues
}`,relatedTypes:[`type:fe343668c7b35743`,`type:b3f0a085da882bc0`,`type:e9ec36f9f786ca0f`,`type:8d93d2dbbaff1a02`,`type:7d82d6bf68737102`]},"type:8d93d2dbbaff1a02":{declaration:`export interface TabularControlledOwnership {
  readonly query?: boolean
  readonly rowSelection?: boolean
  readonly columnState?: boolean
  readonly accessState?: boolean
  readonly expansion?: boolean
}`,relatedTypes:[]},"type:f1222b79c6ee89a4":{declaration:`export type TemporalOwnErrorCode =
  | 'calendar-month-unavailable'
  | 'calendar-reference-date-required'
  | 'calendar-scan-exhausted'
  | 'calendar-value-required'
  | 'calendar-value-unavailable'
  | 'date-field-composition-active'
  | 'date-field-draft-too-long'
  | 'date-field-format-draft-active'
  | 'date-field-value-above-maximum'
  | 'date-field-value-below-minimum'
  | 'date-field-value-missing'
  | 'date-field-value-required'
  | 'date-field-value-unavailable'
  | 'date-outside-supported-range'
  | 'date-range-field-value-required'
  | 'date-range-picker-value-required'
  | 'date-range-picker-value-unavailable'
  | 'date-time-field-composition-active'
  | 'date-time-field-draft-too-long'
  | 'date-time-field-format-draft-active'
  | 'date-time-field-value-above-maximum'
  | 'date-time-field-value-below-minimum'
  | 'date-time-field-value-missing'
  | 'date-time-field-value-required'
  | 'date-time-field-value-unavailable'
  | 'date-time-range-field-value-required'
  | 'date-time-picker-date-unavailable'
  | 'date-time-picker-time-above-maximum'
  | 'date-time-picker-time-below-minimum'
  | 'date-time-picker-value-above-maximum'
  | 'date-time-picker-value-below-minimum'
  | 'date-time-picker-value-required'
  | 'date-time-picker-value-unavailable'
  | 'date-time-range-picker-date-unavailable'
  | 'date-time-range-picker-end-time-above-maximum'
  | 'date-time-range-picker-end-time-below-minimum'
  | 'date-time-range-picker-start-time-above-maximum'
  | 'date-time-range-picker-start-time-below-minimum'
  | 'date-time-range-picker-value-above-maximum'
  | 'date-time-range-picker-value-below-minimum'
  | 'date-time-range-picker-value-required'
  | 'date-time-range-picker-value-unavailable'
  | 'invalid-calendar-max-scan'
  | 'invalid-calendar-unavailable-policy'
  | 'invalid-calendar-view-mode'
  | 'invalid-date-day'
  | 'invalid-date-day-delta'
  | 'invalid-date-format'
  | 'invalid-date-field-format'
  | 'invalid-time-field-format'
  | 'time-field-format-precision-loss'
  | 'time-field-format-draft-active'
  | 'invalid-date-month'
  | 'invalid-date-month-delta'
  | 'invalid-date-picker-open'
  | 'invalid-date-range-field-endpoint'
  | 'invalid-date-text'
  | 'invalid-date-time-delta'
  | 'invalid-date-time-field-step'
  | 'invalid-date-time-format'
  | 'invalid-date-time-field-format'
  | 'invalid-date-time-range-field-endpoint'
  | 'invalid-date-time-picker-unavailable-policy'
  | 'invalid-date-time-range-picker-unavailable-policy'
  | 'invalid-date-time-text'
  | 'invalid-date-time-unavailable-policy'
  | 'invalid-date-unavailable-policy'
  | 'invalid-date-year'
  | 'invalid-date-year-delta'
  | 'invalid-time-delta'
  | 'invalid-time-field-step'
  | 'invalid-time-format'
  | 'invalid-time-hour'
  | 'invalid-time-millisecond'
  | 'invalid-time-minute'
  | 'invalid-time-picker-choice'
  | 'invalid-time-picker-part'
  | 'invalid-time-range-field-endpoint'
  | 'invalid-time-range-picker-endpoint'
  | 'invalid-time-second'
  | 'invalid-time-text'
  | 'invalid-week-start'
  | 'invalid-year-picker-page-size'
  | 'invalid-year-picker-year'
  | 'inverted-calendar-bounds'
  | 'inverted-date-field-bounds'
  | 'inverted-date-range'
  | 'inverted-date-range-field'
  | 'inverted-date-time-field-bounds'
  | 'inverted-date-time-picker-bounds'
  | 'inverted-date-time-range'
  | 'inverted-date-time-range-field'
  | 'inverted-date-time-range-picker-bounds'
  | 'inverted-time-field-bounds'
  | 'inverted-time-range'
  | 'inverted-time-range-field'
  | 'time-field-composition-active'
  | 'time-field-draft-too-long'
  | 'time-field-value-above-maximum'
  | 'time-field-value-below-minimum'
  | 'time-field-value-missing'
  | 'time-field-value-required'
  | 'time-range-field-value-required'
  | 'unsupported-calendar-event'
  | 'unsupported-date-field-event'
  | 'unsupported-date-range-picker-set-value'
  | 'unsupported-date-time-field-event'
  | 'unsupported-time-field-event'
  | 'year-picker-page-size-exceeded'`,relatedTypes:[],typeSummary:`'calendar-month-unavailable' | 'calendar-reference-date-required' | 'calendar-scan-exhausted' | 'calendar-value-required' | …`}}})))()}n();export{t as default};