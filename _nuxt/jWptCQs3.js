import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={grid:{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`string | null | undefined`,description:`현재 값을 외부 상태와 연결합니다.`},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`default-value`,type:`string | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string | null) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`default-highlighted-value`,type:`string | null | undefined`,description:`강조 항목을 외부에서 제어하지 않을 때 처음 강조할 값을 지정합니다.`},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`@update:highlighted-value`,eventName:`update:highlightedValue`,type:`(_value: string | null) => any`,description:`강조된 항목의 값이 바뀌면 새 값을 전달합니다.`},{name:`highlighted-value`,type:`string | null | undefined`,description:`키보드 탐색이나 포인터로 강조한 항목의 값을 연결합니다.`},{name:`rows`,type:`readonly (readonly (string | null)[])[]`,required:!0,description:`행별로 셀 식별자를 묶은 배열입니다.`,guideNote:{guide:`grid`,name:`rows`}},{name:`edit-mode`,type:`GridEditMode | undefined`,description:`그리드에서 셀을 편집하는 모드를 외부 상태와 연결합니다.`,relatedTypes:[`type:843b9f754299b654`]},{name:`default-edit-mode`,type:`GridEditMode | undefined`,description:`편집 모드를 외부에서 제어하지 않을 때 사용할 초기 모드입니다.`,relatedTypes:[`type:843b9f754299b654`]},{name:`@edit-cancel`,eventName:`editCancel`,type:`(_value: string) => any`,description:`셀 편집을 취소할 때 셀의 식별자를 전달합니다.`,guideNote:{guide:`grid`,name:`@edit-cancel`}},{name:`@edit-commit`,eventName:`editCommit`,type:`(_value: string) => any`,description:`셀 편집을 확정할 때 셀의 식별자를 전달합니다.`,guideNote:{guide:`grid`,name:`@edit-commit`}},{name:`@edit-start`,eventName:`editStart`,type:`(_value: string) => any`,description:`셀 편집을 시작할 때 셀의 식별자를 전달합니다.`,guideNote:{guide:`grid`,name:`@edit-start`}},{name:`@update:edit-mode`,eventName:`update:editMode`,type:`(_value: GridEditMode) => any`,description:`셀 탐색과 편집 사이에서 모드가 바뀌면 새 모드를 전달합니다.`,relatedTypes:[`type:843b9f754299b654`]},{name:`eligible`,type:`((id: string) => boolean) | undefined`,description:`이동하거나 선택할 수 있는 후보를 제한하는 조건을 지정합니다.`},{name:`boundary`,type:`"stop" | "wrap-axis" | undefined`,description:`키보드로 이동하다 가장자리에 도달했을 때 멈추거나 순환하는 방식을 지정합니다.`},{name:`max-scan`,type:`number | undefined`,description:`탐색 시 적합한 항목을 찾기 위해 검사할 최대 후보 수를 지정합니다.`},{name:`#default`,type:`(props: GridRootSlotProps) => VNodeChild`,relatedTypes:[`type:f9cfbfdcdb7756eb`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"grid-cell":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`value`,type:`string`,required:!0,description:`화면의 셀을 rows에 등록한 식별자와 연결합니다.`,guideNote:{guide:`grid`,name:`Cell value`}},{name:`#default`,type:`(props: GridCellSlotProps) => VNodeChild`,relatedTypes:[`type:e891149a8d7da123`],description:`그리드에서 선택하거나 탐색할 항목입니다.`}],methods:[]},"grid-editor":{members:[{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`readonly`,type:`boolean | undefined`,description:`현재 셀의 입력값을 읽거나 복사할 수 있습니다. 사용자가 텍스트를 수정할 수 없습니다.`,guideNote:{guide:`grid`,name:`Editor readonly`}},{name:`disabled`,type:`boolean | undefined`,description:`셀 편집기의 입력과 포커스를 비활성화합니다.`,guideNote:{guide:`grid`,name:`Editor disabled`}},{name:`placeholder`,type:`string | undefined`,description:`셀 편집 중 값이 비었을 때 해당 열의 입력 예를 표시합니다.`,guideNote:{guide:`grid`,name:`Editor placeholder`,example:`grid-edit-mode`}},{name:`model-value`,type:`string`,required:!0,description:`현재 값을 외부 상태와 연결합니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: string) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`}],methods:[]},"grid-row":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: GridRootSlotProps) => VNodeChild`,relatedTypes:[`type:f9cfbfdcdb7756eb`],description:`그리드에서 같은 행에 놓이는 셀을 묶습니다.`}],methods:[]},"type:843b9f754299b654":{declaration:`export type GridEditMode = 'navigation' | 'editing'`,relatedTypes:[]},"type:f9cfbfdcdb7756eb":{declaration:`export interface GridRootSlotProps {
  readonly value: string | null
  readonly highlightedValue: string | null
  readonly editMode: GridEditMode
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[`type:843b9f754299b654`]},"type:e891149a8d7da123":{declaration:`export interface GridCellSlotProps extends GridRootSlotProps {
  readonly value: string
  readonly selected: boolean
  readonly highlighted: boolean
  readonly disabled: boolean
}`,relatedTypes:[`type:f9cfbfdcdb7756eb`]},"type:067012afc762019b":{declaration:`export interface GridTrackMeasurement {
  readonly axis: 'row' | 'column'
  readonly index: number
  readonly extent: Extent
}`,relatedTypes:[`type:9aebe6173c84ae94`]},"type:0462c9677321f954":{declaration:`export type GridRevealCellCommand = {
  readonly type: 'request-reveal-cell'
  readonly cell: TabularCellAddress
  readonly expectedProjectionGeneration: number
}`,relatedTypes:[`type:37bc3dc878d3f76a`]},"type:1b7a6e38853a8601":{declaration:`export type GridRevealRowCommand = {
  readonly type: 'request-reveal-row'
  readonly rowID: TabularRowID
  readonly expectedProjectionGeneration: number
}`,relatedTypes:[`type:9a43641e8202c666`]},"type:b95537f75d63ccb0":{declaration:`export interface GridRegion<ID extends StableID = StableID> {
  readonly id: ID
  readonly row: number
  readonly column: number
  readonly rowSpan?: number
  readonly columnSpan?: number
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:e2fa683199a76992":{declaration:`export type GridProfileCommand = TabularCommand | GridEditCommand`,relatedTypes:[`type:a44252367f5015bd`,`type:904c1643b519d0da`]},"type:e46b00f5b847e23b":{declaration:`export type GroupSelectionEvent =
  | {
      readonly type: 'sync-group-membership-revision'
      readonly sourceGeneration: number
      readonly queryRevision: number
      readonly membershipRevision: number
    }
  | {
      readonly type: 'resolve-group-leaf-selection'
      readonly requestID: number
      readonly scope: TabularGroupSelectionScope
      readonly changedRowIDs: readonly TabularRowID[]
    }
  | {
      readonly type: 'fail-group-leaf-selection'
      readonly requestID: number
      readonly scope: TabularGroupSelectionScope
    }`,relatedTypes:[`type:81e4d99901b97e0a`,`type:9a43641e8202c666`],typeSummary:`{ type: 'sync-group-membership-revision', sourceGeneration, queryRevision, membershipRevision } | { type: 'resolve-group-leaf-selection', requestID, scope, changedRowIDs } | { type: 'fail-group-leaf-selection', requestID, scope }`},"type:0534cd464811d2f2":{declaration:`export interface GridProfileState {
  readonly revision: number
  readonly tabular: TabularSnapshot
  readonly cursor: GridCursorState
  readonly edit: GridEditState
}`,relatedTypes:[`type:0b29b6aac22ae3b9`,`type:c150439a3e6b5e2e`,`type:bbe6a2d22b2f0ed3`]},"type:41687d7b2858010f":{declaration:`export type GridProfileEvent =
  | Exclude<
      DataTableEvent,
      {
        readonly type: 'request-value-commit'
      }
    >
  | GridInteractionEvent`,relatedTypes:[`type:5dff2dd269bc6f84`,`type:6659dd1b0d524e74`]},"type:4301c0ddacf6feb0":{declaration:`export interface GridProfileControlledValues extends TabularControlledValues {
  readonly cursor?: GridCursorState
  readonly edit?: GridEditState
}`,relatedTypes:[`type:7d82d6bf68737102`,`type:c150439a3e6b5e2e`,`type:bbe6a2d22b2f0ed3`]},"type:a445b8df7d26364c":{declaration:`export interface GridProfileProjection {
  readonly generation: number
  readonly rows: readonly GridProfileRow[]
  readonly columns: {
    readonly start: readonly TabularColumnID[]
    readonly center: readonly TabularColumnID[]
    readonly end: readonly TabularColumnID[]
  }
  readonly cursor: GridCursorState
  readonly edit: GridEditState
  readonly rowSelection: TabularRowSelection
  readonly expansion: GridExpansionState
}`,relatedTypes:[`type:befe51f282868c50`,`type:af1a64b39be9b727`,`type:c150439a3e6b5e2e`,`type:bbe6a2d22b2f0ed3`,`tabular-row-selection`,`type:a59167edc0374822`],typeSummary:`{ generation, rows, columns, cursor, edit, rowSelection, expansion }`},"type:c150439a3e6b5e2e":{declaration:`export interface GridCursorState {
  readonly current: TabularCellAddress | null
}`,relatedTypes:[`type:37bc3dc878d3f76a`]},"type:bbe6a2d22b2f0ed3":{declaration:`export type GridEditState =
  | {
      readonly kind: 'navigation'
    }
  | {
      readonly kind: 'editing'
      readonly cell: TabularCellAddress
    }`,relatedTypes:[`type:37bc3dc878d3f76a`]},"type:1889e86ff74d86a4":{declaration:`export interface GridProfileOptions extends Omit<
  DataTableOptions,
  'controlled' | 'initialValues'
> {
  readonly controlled?: GridProfileControlledOwnership
  readonly initialValues?: GridProfileControlledValues
  readonly isCellDisabled?: (cell: TabularCellAddress) => boolean
  readonly onCursorChange?: (state: GridCursorState) => void
  readonly onEditStateChange?: (state: GridEditState) => void
}`,relatedTypes:[`type:8bc2400dfccec0d0`,`type:158c91ebe27be1c4`,`type:4301c0ddacf6feb0`,`type:37bc3dc878d3f76a`,`type:c150439a3e6b5e2e`,`type:bbe6a2d22b2f0ed3`],typeSummary:`{ controlled?, initialValues?, isCellDisabled?(), onCursorChange?(), onEditStateChange?() }`},"type:6382327f6661fea6":{declaration:`export interface GridCellDatum<ID extends StableID = StableID> {
  readonly id: ID
  readonly column: number
  readonly row: number
  readonly value: number
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:904c1643b519d0da":{declaration:`export type GridEditCommand =
  | {
      readonly type: 'begin-edit'
      readonly cell: TabularCellAddress
    }
  | {
      readonly type: 'commit-edit'
      readonly cell: TabularCellAddress
      readonly value: TabularWireValue
    }
  | {
      readonly type: 'cancel-edit'
      readonly cell: TabularCellAddress
      readonly reason: GridEditCancelReason
    }`,relatedTypes:[`type:37bc3dc878d3f76a`,`type:6c1eb1dd88435719`,`type:9460e0aac6630629`],typeSummary:`{ type: 'begin-edit', cell } | { type: 'commit-edit', cell, value } | { type: 'cancel-edit', cell, reason }`},"type:6659dd1b0d524e74":{declaration:`export type GridInteractionEvent =
  | {
      readonly type: 'focus-cell'
      readonly cell: TabularCellAddress
    }
  | {
      readonly type: 'move-cell'
      readonly direction: GridDirection
      readonly boundary?: 'stop' | 'wrap-axis'
    }
  | {
      readonly type: 'begin-edit'
      readonly cell?: TabularCellAddress
    }
  | {
      readonly type: 'commit-edit'
      readonly value: TabularWireValue
    }
  | {
      readonly type: 'cancel-edit'
      readonly reason: GridEditCancelReason
    }
  | {
      readonly type: 'set-row-expanded'
      readonly rowID: TabularGroupID
      readonly open: boolean
    }`,relatedTypes:[`type:37bc3dc878d3f76a`,`type:81b59ec6b76ac047`,`type:6c1eb1dd88435719`,`type:9460e0aac6630629`,`type:014b91a6a62a2652`],typeSummary:`{ type: 'focus-cell', cell } | { type: 'move-cell', direction, boundary?: 'stop' | 'wrap-axis' } | { type: 'begin-edit', cell? } | { type: 'commit-edit', value } | …`},"type:befe51f282868c50":{declaration:`export interface GridProfileRow {
  readonly row: TabularRow
  readonly rowID: TabularRowID | TabularGroupID
  readonly parentRowID: TabularGroupID | null
  readonly depth: number
  readonly cells: readonly TabularCellAddress[]
}`,relatedTypes:[`type:58f5354b9816ee79`,`type:9a43641e8202c666`,`type:014b91a6a62a2652`,`type:37bc3dc878d3f76a`]},"type:a59167edc0374822":{declaration:`export interface GridExpansionState {
  readonly expandedRowIDs: readonly TabularGroupID[]
}`,relatedTypes:[`type:014b91a6a62a2652`]},"type:158c91ebe27be1c4":{declaration:`export interface GridProfileControlledOwnership extends TabularControlledOwnership {
  readonly cursor?: boolean
  readonly edit?: boolean
}`,relatedTypes:[`type:8d93d2dbbaff1a02`]},"type:9460e0aac6630629":{declaration:`export type GridEditCancelReason =
  'escape' | 'focus-transfer' | 'cell-removed' | 'source-reset' | 'application'`,relatedTypes:[]},"type:81b59ec6b76ac047":{declaration:`export type GridDirection = 'left' | 'right' | 'up' | 'down'`,relatedTypes:[]}}})))()}n();export{t as default};