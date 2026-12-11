import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={dashboard:{members:[{name:`variant`,type:`"flush" | "inset" | undefined`,description:"`inset`은 화면에 둥근 프레임을 고정하고 `flush`는 가장자리까지 채웁니다. `inset`의 상단 위치는 `--opus-dashboard-frame-top`으로 지정합니다.",guideNote:{guide:`dashboard`,name:`variant`,example:`dashboard-example`}},{name:`collapsible-sidebar`,type:`boolean | undefined`,description:`바깥 사이드바에 접기 버튼을 표시합니다. 접으면 아이콘, 대표 미디어 또는 짧은 이름을 보여줍니다.`,guideNote:{guide:`dashboard`,name:`collapsible-sidebar`,example:`dashboard-navigation`,default:`false`}},{name:`sidebar-collapsed`,type:`boolean | undefined`,description:`바깥 사이드바의 접힘 상태를 연결합니다. 좁은 화면에서는 메뉴 버튼으로 탐색을 엽니다.`,guideNote:{guide:`dashboard`,name:`v-model:sidebar-collapsed`,example:`dashboard-navigation`,default:`false`}},{name:`@update:sidebar-collapsed`,eventName:`update:sidebarCollapsed`,type:`(value: boolean) => any`,description:`사이드바가 접히거나 펼쳐지면 새 접힘 상태를 전달합니다.`},{name:`#sidebar`,type:`() => VNodeChild`,description:`화면 탐색을 담당하는 DashboardSidebar를 배치합니다.`,guideNote:{guide:`dashboard`,name:`#sidebar`,example:`dashboard-example`}},{name:`#default`,type:`() => VNodeChild`,description:`DashboardPanel을 배치해 주요 화면을 구성합니다.`,guideNote:{guide:`dashboard`,name:`#default`,example:`dashboard-example`}},{name:`#aside`,type:`() => VNodeChild`,description:`목록과 나란히 선택된 항목의 상세 정보를 표시합니다.`,guideNote:{guide:`dashboard`,name:`#aside`,example:`dashboard-aside`}}],methods:[]},"dashboard-navbar":{members:[{name:`#leading`,type:`(props: {}) => any`,description:`가로 배치의 시작 쪽에 콘텐츠나 동작을 배치합니다.`},{name:`#default`,type:`(props: {}) => any`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trailing`,type:`(props: {}) => any`,description:`가로 배치의 끝 쪽에 콘텐츠나 동작을 배치합니다.`}],methods:[]},"dashboard-nav-group":{members:[{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`#default`,type:`(props: {}) => any`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"dashboard-nav-item":{members:[{name:`label`,type:`string | undefined`,description:`탐색 항목의 이름을 지정합니다. 사이드바가 접혀도 접근성 이름으로 사용합니다.`,guideNote:{guide:`dashboard`,name:`NavItem label`,example:`dashboard-navigation`}},{name:`description`,type:`string | undefined`,description:`탐색 항목의 이름 아래에 보조 설명을 표시합니다.`,guideNote:{guide:`dashboard`,name:`NavItem description`,example:`dashboard-navigation`}},{name:`short-label`,type:`string | undefined`,description:`대표 미디어가 없을 때 사용할 짧은 이름입니다. 생략하면 이름의 첫 두 글자를 사용합니다.`,guideNote:{guide:`dashboard`,name:`NavItem short-label`,example:`dashboard-navigation`}},{name:`icon`,type:`Component | undefined`,description:`텍스트와 함께 표시할 아이콘을 지정합니다.`},{name:`href`,type:`string | undefined`,description:`링크가 이동할 URL을 지정합니다.`},{name:`to`,type:`LinkDestination | undefined`,description:`이동할 내부 라우트의 경로나 위치 객체를 지정합니다.`,relatedTypes:[`type:00d819cd5eb6c4fd`]},{name:`current`,type:`"step" | "date" | Booleanish | "page" | "location" | "time" | undefined`,description:`이 항목이 현재 페이지를 가리킨다는 접근성 상태를 지정합니다.`},{name:`active`,type:`boolean | undefined`,description:`탐색 항목을 활성 스타일로 표시할지 지정합니다.`},{name:`disclosure-label`,type:`string | undefined`,description:`하위 탐색 항목을 펼치거나 접는 조작의 접근성 이름을 지정합니다.`},{name:`expanded`,type:`boolean | undefined`,description:`하위 탐색 목록의 펼침 상태를 외부 상태와 연결합니다.`},{name:`@update:expanded`,eventName:`update:expanded`,type:`(value: boolean) => any`,description:`하위 탐색 목록의 펼침 상태가 바뀌면 새 값을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#media`,type:`() => VNodeChild`,description:`아이콘 자리에 프로필 이미지나 대표 표시를 배치합니다.`,guideNote:{guide:`dashboard`,name:`NavItem #media`,example:`dashboard-navigation`}},{name:`#children`,type:`() => VNodeChild`,description:`이 항목이 펼쳐졌을 때 표시할 하위 탐색 항목을 렌더링합니다.`}],methods:[]},"dashboard-panel":{members:[{name:`as`,type:`"div" | "section" | "article" | "aside" | "main" | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`},{name:`variant`,type:`"plain" | "outlined" | "subtle" | undefined`,description:`컴포넌트의 시각적 강조 방식을 선택합니다.`},{name:`sticky-header`,type:`boolean | undefined`,description:`패널을 스크롤할 때 헤더를 상단에 고정합니다.`},{name:`floating-footer`,type:`boolean | undefined`,description:`하단 동작을 내용 너비에 맞는 반투명 표면에 배치합니다.`,guideNote:{guide:`dashboard`,name:`Panel floating-footer`,example:`dashboard-panel-slots`}},{name:`scroll-label`,type:`string | undefined`,description:`스크롤 본문에 접근성 이름을 지정합니다. 높이는 Dashboard를 따르며 --opus-dashboard-panel-height로 바꿀 수 있습니다.`,guideNote:{guide:`dashboard`,name:`Panel scroll-label`,example:`dashboard-example`}},{name:`#header`,type:`() => VNodeChild`,description:`패널 상단에 제목이나 탐색 요소를 배치합니다.`,guideNote:{guide:`dashboard`,name:`Panel #header`,example:`dashboard-panel-slots`}},{name:`#toolbar`,type:`() => VNodeChild`,description:`패널 본문을 조작하는 필터나 버튼을 배치합니다.`,guideNote:{guide:`dashboard`,name:`Panel #toolbar`,example:`dashboard-panel-slots`}},{name:`#sidebar`,type:`() => VNodeChild`,description:`헤더 아래, 본문의 시작 쪽에 페이지 전용 탐색을 둡니다. 패널 너비가 좁아지면 메뉴가 본문 위로 이동합니다.`,guideNote:{guide:`dashboard`,name:`Panel #sidebar`,example:`dashboard-navigation`}},{name:`#default`,type:`() => VNodeChild`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#footer`,type:`() => VNodeChild`,description:`패널 하단에 동작이나 보조 콘텐츠를 배치합니다.`,guideNote:{guide:`dashboard`,name:`Panel #footer`,example:`dashboard-panel-slots`}}],methods:[]},"dashboard-sidebar":{members:[{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`fade`,type:`boolean | undefined`,description:`사이드바에서 스크롤할 수 있는 방향의 가장자리에 페이드를 표시합니다.`},{name:`toggle-target`,type:`HTMLElement | null | undefined`,description:`사이드바 전환 버튼을 배치할 DOM 대상을 지정합니다.`},{name:`toggle-button-style`,type:`| Pick<
      Partial<{
        type: 'button' | 'reset' | 'submit' | undefined
        disabled: boolean
        loading: boolean
        block: boolean
        variant: 'ghost' | 'outline' | 'soft' | 'solid' | undefined
        size: 'lg' | 'md' | 'sm' | undefined
        external: boolean
        prefetch: boolean | undefined
        noPrefetch: boolean | undefined
      }> &
        Omit<
          {
            readonly size: 'lg' | 'md' | 'sm'
            readonly type: 'button' | 'reset' | 'submit'
            readonly disabled: boolean
            readonly loading: boolean
            readonly block: boolean
            readonly variant: 'ghost' | 'outline' | 'soft' | 'solid'
            readonly external: boolean
            readonly icon?: Component | undefined
            readonly id?: string | undefined
            readonly action?: ActionBinding | undefined
            readonly label?: string | undefined
            readonly trailingIcon?: Component | undefined
            readonly layout?: ButtonLayout | undefined
            readonly href?: string | undefined
            readonly to?: LinkDestination | undefined
            readonly target?: string | undefined
            readonly rel?: string | undefined
            readonly download?: string | boolean | undefined
            readonly prefetch?: boolean | undefined
            readonly prefetchOn?:
              | 'interaction'
              | 'visibility'
              | Partial<Record<'interaction' | 'visibility', boolean>>
              | undefined
            readonly noPrefetch?: boolean | undefined
            readonly onClick?: ((_event: MouseEvent) => any) | undefined
          } & VNodeProps &
            AllowedComponentProps &
            ComponentCustomProps,
          | 'size'
          | 'type'
          | 'disabled'
          | 'loading'
          | 'block'
          | 'variant'
          | 'external'
          | 'prefetch'
          | 'noPrefetch'
        >,
      'size' | 'variant'
    >
  | undefined`,description:`사이드바 전환 버튼의 크기와 강조 방식을 지정합니다.`,relatedTypes:[`action-binding`,`button-layout`,`type:00d819cd5eb6c4fd`],typeSummary:`Pick<…> | undefined`},{name:`#header`,type:`(props: {}) => any`,description:`본문 앞에 표시할 콘텐츠를 배치합니다.`},{name:`#collapsed-header`,type:`(props: {}) => any`,description:`사이드바가 접힌 상태에서 표시할 헤더를 렌더링합니다.`},{name:`#navigation-header`,type:`(props: {}) => any`,description:`사이드바 탐색 목록 앞에 표시할 헤더를 렌더링합니다.`},{name:`#default`,type:`(props: {}) => any`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#footer`,type:`(props: {}) => any`,description:`본문 뒤에 표시할 콘텐츠를 배치합니다.`}],methods:[{name:`scrollNavigationToTop`,type:`() => void`,description:`사이드바 탐색 목록을 맨 위로 스크롤합니다.`}]},"dashboard-toolbar":{members:[{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`#default`,type:`(props: {}) => any`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trailing`,type:`(props: {}) => any`,description:`가로 배치의 끝 쪽에 콘텐츠나 동작을 배치합니다.`}],methods:[]},"data-controller":{declaration:`export interface DataController<Query, Result> {
  readonly snapshot: Readonly<Ref<DataSnapshot<Query, Result>>>
  request(query: Query): Promise<AsyncWorkOutcome<Result>>
  retry(): Promise<AsyncWorkOutcome<Result> | undefined>
  cancel(reason?: unknown): void
}`,type:`DataController<Query, Result>`,relatedTypes:[`data-snapshot`,`async-work-outcome`]},"data-grid":{members:[{name:`@command`,eventName:`command`,type:`(command: DataGridDOMCommand) => void`,description:`행 선택, 정렬, 편집 등 컨트롤러에서 발생한 명령을 전달합니다.`,relatedTypes:[`type:4b33cafd6f21ae04`]},{name:`@error`,eventName:`error`,type:`(error: TabularError) => void`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`,relatedTypes:[`type:5acb9ba6cdbf6360`]},{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`data`,type:`TableData<Cells, ID>`,required:!0,description:`createTableData로 등록한 열과 행입니다. 테이블과 동일한 열 정의를 그리드에도 전달할 수 있습니다.`,relatedTypes:[`table-data`],guideNote:{guide:`data-grid`,name:`data`}},{name:`page-size`,type:`number | undefined`,description:`한 페이지에서 요청하거나 표시할 행의 개수를 지정합니다.`},{name:`#cell`,type:`(scope: TableCell<NoInfer<Cells>, NoInfer<ID>>) => VNodeChild`,relatedTypes:[`table-cell`],description:`현재 셀의 행과 열 정보를 받아 셀 내용을 렌더링합니다.`}],methods:[]},"data-grid-body":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`row-attributes`,type:`Readonly<Record<string, unknown>> | undefined`,description:`Attributes for each automatic row; canonical identity and semantics remain owned.`},{name:`manual`,type:`Manual | undefined`,description:`본문을 직접 구성할 때 사용할 행 렌더링 모드를 지정합니다.`},{name:`#default`,type:`(
  props: Manual extends true
    ? DataGridRootSlotProps<Leaf, Group>
    : DataGridBodySlotProps<Leaf, Group>
) => VNodeChild`,relatedTypes:[`type:7a9bb2af86dfbfcf`,`type:e120cca7f2f8ac65`],description:`현재 행과 편집 상태를 제공합니다.`,guideNote:{guide:`data-grid`,name:`Body #default`},typeSummary:`(props: Manual extends true ? DataGridRootSlotProps<Leaf, Group> : DataGridBodySlotProps<Leaf, Group>) => VNodeChild`},{name:`#empty`,type:`(props: DataGridRootSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:7a9bb2af86dfbfcf`],description:`표시할 항목이 없을 때 렌더링할 콘텐츠입니다.`}],methods:[]},"data-grid-bulk-selection-control":{members:[{name:`target`,type:`| { readonly kind: 'all-matching' }
  | { readonly kind: 'group-leaves'; readonly groupID: string }`,required:!0,description:`전체 검색 결과 또는 특정 그룹의 리프 행을 일괄 선택 범위로 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`group-selection`,type:`TabularGroupSelectionAggregate | null | undefined`,description:`특정 그룹의 선택 상태를 표시하는 데 사용할 집계값을 전달합니다.`,relatedTypes:[`tabular-group-selection-aggregate`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(
  props: DataGridBulkSelectionControlSlotProps<Leaf, Group>
) => VNodeChild`,relatedTypes:[`type:2c3641e906f21f79`],description:`검색 범위나 그룹에 포함된 행의 선택을 한꺼번에 바꿉니다.`}],methods:[]},"data-grid-cell":{members:[{name:`row-i-d`,type:`string | undefined`,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataGridCellSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:7d24bfca61d44f78`],description:`행에 있는 값이나 편집기를 표시합니다.`}],methods:[]},"data-grid-column-header":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`header`,type:`string | undefined`,description:`열 또는 열 그룹의 머리글을 식별할 키를 지정합니다.`},{name:`column`,type:`undefined | DataTableColumnID<Leaf, Group>`,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`#default`,type:`(props: DataGridColumnHeaderSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:b8e7818503ee4d44`],description:`열이나 제목 그룹을 스키마의 식별자와 연결합니다.`}],methods:[]},"data-grid-column-resize-handle":{members:[{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`min-size`,type:`number | undefined`,description:`열 크기를 줄일 수 있는 최소 너비를 지정합니다.`},{name:`max-size`,type:`number | undefined`,description:`열 크기를 늘릴 수 있는 최대 너비를 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataGridColumnResizeHandleSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:d807b17cd2236051`],description:`열 너비를 조절합니다.`}],methods:[]},"data-grid-editor":{members:[{name:`parse-value`,type:`((value: string) => TabularResult<TabularQueryValue>) | undefined`,description:`입력 문자열을 저장할 값으로 변환하거나 실패 결과를 반환합니다.`,relatedTypes:[`type:626118aec8a27fb2`,`type:4384989efd6601e9`],guideNote:{guide:`data-grid`,name:`Editor parseValue`}},{name:`commit-on-change`,type:`boolean | undefined`,description:`편집 입력의 변경 시점에 셀 값을 확정합니다.`},{name:`cancel-on-blur`,type:`boolean | undefined`,description:`포커스가 다른 셀이 아닌 곳으로 옮겨 가면 편집을 취소합니다. Opus 편집 입력은 기본으로 켜져 있으며 false로 끌 수 있습니다.`},{name:`row-i-d`,type:`string | undefined`,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataGridEditorSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:462ff69a12e0dd34`],description:`셀 값을 편집하고 입력한 값을 확정합니다.`}],methods:[]},"data-grid-filter-control":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`scope`,type:`"global" | "column"`,required:!0,description:`필터를 전체 데이터에 적용할지 특정 열에 적용할지 지정합니다.`},{name:`id`,type:`string`,required:!0,description:`필터를 추가하거나 갱신할 때 사용할 식별자를 지정합니다.`},{name:`predicate`,type:`string`,required:!0,description:`필터에서 사용할 비교 조건의 키를 지정합니다.`},{name:`column`,type:`DataTableColumnID<Leaf, Group>`,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`#default`,type:`(props: DataGridFilterControlSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:9e4a718c6b607ba5`],description:`검색 값을 현재 열이나 전체 데이터의 필터에 연결합니다.`}],methods:[]},"data-grid-header":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataGridHeaderSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:07db8a72bcad9342`],description:`하나 이상의 열 제목 행을 담습니다.`}],methods:[]},"data-grid-header-row":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataGridHeaderRowSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:30ae37722531bc1a`],description:`같은 단계에 있는 열 제목을 묶습니다.`}],methods:[]},"data-grid-provider":{members:[{name:`#default`,type:`(props: DataGridProviderSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:2cdfb24fea3e9117`],description:`이 Provider에서 설정한 상태나 동작을 사용해야 하는 하위 컴포넌트를 배치합니다.`}],methods:[]},"data-grid-root":{members:[{name:`@command`,eventName:`command`,type:`DataGridCommandHandler`,description:`행 선택, 정렬, 편집 등 컨트롤러에서 발생한 명령을 전달합니다.`,relatedTypes:[`type:712d75b72b7d0743`]},{name:`@error`,eventName:`error`,type:`DataGridErrorHandler`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`,relatedTypes:[`type:dcc327d1c188f97b`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataGridRootSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:7a9bb2af86dfbfcf`],description:`표 또는 그리드의 접근성 역할과 이름을 설정합니다.`}],methods:[]},"data-grid-row":{members:[{name:`row-i-d`,type:`string`,required:!0,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataGridRowSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:f151aa43410b8a5e`],description:`직접 렌더링하는 행을 컨트롤러의 행 id와 연결합니다.`}],methods:[]},"data-grid-row-selection-control":{members:[{name:`row-i-d`,type:`string | undefined`,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataGridRowSelectionControlSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:f0e0bff63e6a14b0`],description:`그리드에서 현재 행의 선택을 바꿉니다.`}],methods:[]},"data-grid-sort-trigger":{members:[{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`comparator`,type:`string | undefined`,description:`열 정렬에 사용할 비교 규칙의 키를 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataGridSortTriggerSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:2a7fdd7055aece6d`],description:`열의 정렬 방향을 바꿉니다.`}],methods:[]},"data-snapshot":{declaration:`export type DataSnapshot<Query, Result> =
  | {
      readonly status: 'idle'
      readonly query?: undefined
      readonly data?: undefined
    }
  | {
      readonly status: 'pending'
      readonly query: Query
      readonly data?: DataValue<Query, Result>
    }
  | {
      readonly status: 'ready'
      readonly query: Query
      readonly data: DataValue<Query, Result>
    }
  | {
      readonly status: 'failed'
      readonly query: Query
      readonly data?: DataValue<Query, Result>
      readonly error: unknown
    }`,type:`DataSnapshot<Query, Result>`,relatedTypes:[`data-value`],typeSummary:`{ status: 'idle', query?, data? } | { status: 'pending', query, data? } | { status: 'ready', query, data } | { status: 'failed', query, data?, error }`},"data-source":{declaration:`export interface DataSource<Query, Result> {
  readonly read: AsyncWork<Query, Result>
}`,type:`DataSource<Query, Result>`,relatedTypes:[`async-work`]},"data-source-options":{declaration:`export interface DataSourceOptions<Query, Result> {
  readonly initial?: DataValue<Query, Result> | undefined
  readonly key?: (query: Query) => string | number
}`,type:`DataSourceOptions<Query, Result>`,relatedTypes:[`data-value`]},"data-table":{members:[{name:`@command`,eventName:`command`,type:`(command: DataTableCommand) => void`,description:`행 선택, 정렬, 편집 등 컨트롤러에서 발생한 명령을 전달합니다.`,relatedTypes:[`type:945abaf87571b292`]},{name:`@error`,eventName:`error`,type:`(error: TabularError) => void`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`,relatedTypes:[`type:5acb9ba6cdbf6360`]},{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`data`,type:`TableData<Cells, ID>`,required:!0,description:`createTableData로 등록한 열과 행입니다. 같은 행에 다른 열 구성을 등록해 표시할 열과 순서를 바꿀 수 있습니다.`,relatedTypes:[`table-data`],guideNote:{guide:`data-table`,name:`data`,example:`data-table-column-presets`}},{name:`page-size`,type:`number | undefined`,description:`한 페이지에서 요청하거나 표시할 행의 개수를 지정합니다.`},{name:`#cell`,type:`(scope: TableCell<NoInfer<Cells>, NoInfer<ID>>) => VNodeChild`,relatedTypes:[`table-cell`],description:"`row`, `column`, `columnID`, `value`를 받습니다. `columnID`로 `value` 타입이 좁혀집니다. 행에 없는 셀은 `null`입니다.",guideNote:{guide:`data-table`,name:`#cell`,example:`data-table-invoice-cells`}}],methods:[]},"data-table-body":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`row-attributes`,type:`Readonly<Record<string, unknown>> | undefined`,description:`Attributes for each automatic row; canonical identity and semantics remain owned.`},{name:`manual`,type:`Manual | undefined`,description:`본문을 직접 구성할 때 사용할 행 렌더링 모드를 지정합니다.`},{name:`#default`,type:`(
  props: Manual extends true
    ? DataTableRootSlotProps<Leaf, Group>
    : DataTableBodySlotProps<Leaf, Group>
) => VNodeChild`,relatedTypes:[`type:4affbead456f59d1`,`type:7591c25e6074a4c3`],description:"자동 모드에서는 각 `row`를 받습니다. `manual` 모드에서는 `rows`를 받아 Row와 Cell을 직접 구성합니다.",guideNote:{guide:`data-table`,name:`Body #default`},typeSummary:`(props: Manual extends true ? DataTableRootSlotProps<Leaf, Group> : DataTableBodySlotProps<Leaf, Group>) => VNodeChild`},{name:`#empty`,type:`(props: DataTableRootSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:4affbead456f59d1`],description:`표시할 항목이 없을 때 렌더링할 콘텐츠입니다.`}],methods:[]},"data-table-bulk-selection-control":{members:[{name:`target`,type:`| { readonly kind: 'all-matching' }
  | { readonly kind: 'group-leaves'; readonly groupID: string }`,required:!0,description:`전체 검색 결과 또는 특정 그룹의 리프 행을 일괄 선택 범위로 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`group-selection`,type:`TabularGroupSelectionAggregate | null | undefined`,description:`특정 그룹의 선택 상태를 표시하는 데 사용할 집계값을 전달합니다.`,relatedTypes:[`tabular-group-selection-aggregate`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(
  props: DataTableBulkSelectionControlSlotProps<Leaf, Group>
) => VNodeChild`,relatedTypes:[`type:6c72ab0b5aac4cac`],description:`검색 범위나 그룹에 포함된 행의 선택을 한꺼번에 바꿉니다.`}],methods:[]},"data-table-caption":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTableCaptionSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:199303f7dd76ead9`],description:`데이터 표의 제목을 표시합니다.`}],methods:[]},"data-table-cell":{members:[{name:`row-i-d`,type:`string | undefined`,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTableCellSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:1dcad3c32d0c817a`],description:`행에 있는 값이나 편집기를 표시합니다.`}],methods:[]},"data-table-column-header":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`header`,type:`string | undefined`,description:`열 또는 열 그룹의 머리글을 식별할 키를 지정합니다.`},{name:`column`,type:`undefined | DataTableColumnID<Leaf, Group>`,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`#default`,type:`(props: DataTableColumnHeaderSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:298f57940dc13378`],description:`열이나 제목 그룹을 스키마의 식별자와 연결합니다.`}],methods:[]},"data-table-column-resize-handle":{members:[{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`min-size`,type:`number | undefined`,description:`열 크기를 줄일 수 있는 최소 너비를 지정합니다.`},{name:`max-size`,type:`number | undefined`,description:`열 크기를 늘릴 수 있는 최대 너비를 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTableColumnResizeHandleSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:7ff5f32daddaba27`],description:`열 너비를 조절합니다.`}],methods:[]},"data-table-disclosure":{members:[{name:`row-i-d`,type:`string | undefined`,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTableDisclosureSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:aa320d6801de7cfc`],description:`표에서 그룹 행을 펼치고 접습니다.`}],methods:[]},"data-table-editor":{members:[{name:`parse-value`,type:`((value: string) => TabularResult<TabularQueryValue>) | undefined`,description:`편집한 문자열을 셀에 저장할 값으로 변환하고 변환 결과를 반환합니다.`,relatedTypes:[`type:626118aec8a27fb2`,`type:4384989efd6601e9`]},{name:`commit-on-change`,type:`boolean | undefined`,description:`편집 입력의 변경 시점에 셀 값을 확정합니다.`},{name:`row-i-d`,type:`string | undefined`,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTableEditorSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:4ad22332b530875c`],description:`셀 값을 편집하고 입력한 값을 확정합니다.`}],methods:[]},"data-table-filter-control":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`scope`,type:`"global" | "column"`,required:!0,description:`필터를 전체 데이터에 적용할지 특정 열에 적용할지 지정합니다.`},{name:`id`,type:`string`,required:!0,description:`필터를 추가하거나 갱신할 때 사용할 식별자를 지정합니다.`},{name:`predicate`,type:`string`,required:!0,description:`필터에서 사용할 비교 조건의 키를 지정합니다.`},{name:`column`,type:`DataTableColumnID<Leaf, Group>`,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`#default`,type:`(props: DataTableFilterControlSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:5b214c1764466265`],description:`검색 값을 현재 열이나 전체 데이터의 필터에 연결합니다.`}],methods:[]},"data-table-header":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTableHeaderSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:e98052a8dc7e8245`],description:`하나 이상의 열 제목 행을 담습니다.`}],methods:[]},"data-table-header-row":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTableHeaderRowSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:d99c40bd38016fae`],description:`같은 단계에 있는 열 제목을 묶습니다.`}],methods:[]},"data-table-provider":{members:[{name:`#default`,type:`(props: DataTableProviderSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:f27a25594bce9d5d`],description:`이 Provider에서 설정한 상태나 동작을 사용해야 하는 하위 컴포넌트를 배치합니다.`}],methods:[]},"data-table-root":{members:[{name:`@command`,eventName:`command`,type:`DataTableCommandHandler`,description:`행 선택, 정렬, 편집 등 컨트롤러에서 발생한 명령을 전달합니다.`,relatedTypes:[`type:e70d21f9f6c2ce0e`]},{name:`@error`,eventName:`error`,type:`DataTableErrorHandler`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`,relatedTypes:[`type:a13b9aac42e4aa0a`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTableRootSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:4affbead456f59d1`],description:`표 또는 그리드의 접근성 역할과 이름을 설정합니다.`}],methods:[]},"data-table-row":{members:[{name:`row-i-d`,type:`string`,required:!0,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTableRowSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:3f15135c96b2e1c4`],description:`직접 렌더링하는 행을 컨트롤러의 행 id와 연결합니다.`}],methods:[]},"data-table-selection-control":{members:[{name:`row-i-d`,type:`string | undefined`,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTableSelectionControlSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:8e41b6d10227b3e1`],description:`표에서 현재 행의 선택을 바꿉니다.`}],methods:[]},"data-table-sort-trigger":{members:[{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`comparator`,type:`string | undefined`,description:`열 정렬에 사용할 비교 규칙의 키를 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTableSortTriggerSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:ddb1b35f76a30a48`],description:`열의 정렬 방향을 바꿉니다.`}],methods:[]},"data-tree-grid-body":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`row-attributes`,type:`Readonly<Record<string, unknown>> | undefined`,description:`Attributes for each automatic row; canonical identity and semantics remain owned.`},{name:`manual`,type:`Manual | undefined`,description:`본문을 직접 구성할 때 사용할 행 렌더링 모드를 지정합니다.`},{name:`#default`,type:`(
  props: Manual extends true
    ? DataTreeGridRootSlotProps<Leaf, Group>
    : DataTreeGridBodySlotProps<Leaf, Group>
) => VNodeChild`,relatedTypes:[`type:b0a88c632ce38418`,`type:70e598afc84a27f0`],description:"`row`를 받아 셀을 구성합니다. 행을 직접 렌더링할 때는 `manual`과 Row의 `row-i-d`를 사용합니다.",guideNote:{guide:`data-tree-grid`,name:`Body #default`,example:`basic-example`},typeSummary:`(props: 조건부 타입) => VNodeChild`},{name:`#empty`,type:`(props: DataTreeGridRootSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:b0a88c632ce38418`],description:`표시할 항목이 없을 때 렌더링할 콘텐츠입니다.`}],methods:[]},"data-tree-grid-bulk-selection-control":{members:[{name:`target`,type:`| { readonly kind: 'all-matching' }
  | { readonly kind: 'group-leaves'; readonly groupID: string }`,required:!0,description:"`all-matching`은 검색 결과 전체, `group-leaves`는 그룹 하위 행을 선택합니다. 일부 선택에서 누르면 그룹 전체를 선택합니다.",guideNote:{guide:`data-tree-grid`,name:`BulkSelectionControl target`,example:`data-tree-grid-group-selection`}},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`group-selection`,type:`TabularGroupSelectionAggregate | null | undefined`,description:`전체 및 선택 개수와 범위를 전달하고 sync-group-membership-revision으로 그룹 버전을 맞춥니다. 현재 범위의 집계가 준비되면 버튼을 활성화합니다.`,relatedTypes:[`tabular-group-selection-aggregate`],guideNote:{guide:`data-tree-grid`,name:`BulkSelectionControl group-selection`,example:`data-tree-grid-group-selection`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(
  props: DataTreeGridBulkSelectionControlSlotProps<Leaf, Group>
) => VNodeChild`,relatedTypes:[`type:db06acb1f7fc91d7`],description:`검색 결과 전체를 선택하거나, 서비스에서 받은 그룹 집계로 접힌 하위 행까지 선택합니다.`}],methods:[]},"data-tree-grid-cell":{members:[{name:`row-i-d`,type:`string | undefined`,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTreeGridCellSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:b43db35f9011e8c7`],description:`행에 있는 값이나 편집기를 표시합니다.`}],methods:[]},"data-tree-grid-column-header":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`header`,type:`string | undefined`,description:`열 또는 열 그룹의 머리글을 식별할 키를 지정합니다.`},{name:`column`,type:`undefined | DataTableColumnID<Leaf, Group>`,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`#default`,type:`(props: DataTreeGridColumnHeaderSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:10e80cecd359d364`],description:`열이나 제목 그룹을 스키마의 식별자와 연결합니다.`}],methods:[]},"data-tree-grid-column-resize-handle":{members:[{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`min-size`,type:`number | undefined`,description:`열 크기를 줄일 수 있는 최소 너비를 지정합니다.`},{name:`max-size`,type:`number | undefined`,description:`열 크기를 늘릴 수 있는 최대 너비를 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(
  props: DataTreeGridColumnResizeHandleSlotProps<Leaf, Group>
) => VNodeChild`,relatedTypes:[`type:f1414fb0a204354c`],description:`열 너비를 조절합니다.`}],methods:[]},"data-tree-grid-editor":{members:[{name:`parse-value`,type:`((value: string) => TabularResult<TabularQueryValue>) | undefined`,description:`편집한 문자열을 셀에 저장할 값으로 변환하고 변환 결과를 반환합니다.`,relatedTypes:[`type:626118aec8a27fb2`,`type:4384989efd6601e9`]},{name:`commit-on-change`,type:`boolean | undefined`,description:`편집 입력의 변경 시점에 셀 값을 확정합니다.`},{name:`cancel-on-blur`,type:`boolean | undefined`,description:`포커스가 다른 셀이 아닌 곳으로 옮겨 가면 편집을 취소합니다. Opus 편집 입력은 기본으로 켜져 있으며 false로 끌 수 있습니다.`},{name:`row-i-d`,type:`string | undefined`,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTreeGridEditorSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:530cc0837bb27c29`],description:`셀 값을 편집하고 입력한 값을 확정합니다.`}],methods:[]},"data-tree-grid-filter-control":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`scope`,type:`"global" | "column"`,required:!0,description:`필터를 전체 데이터에 적용할지 특정 열에 적용할지 지정합니다.`},{name:`id`,type:`string`,required:!0,description:`필터를 추가하거나 갱신할 때 사용할 식별자를 지정합니다.`},{name:`predicate`,type:`string`,required:!0,description:`필터에서 사용할 비교 조건의 키를 지정합니다.`},{name:`column`,type:`DataTableColumnID<Leaf, Group>`,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`#default`,type:`(props: DataTreeGridFilterControlSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:2f5914fe4da52a59`],description:`검색 값을 현재 열이나 전체 데이터의 필터에 연결합니다.`}],methods:[]},"data-tree-grid-header":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTreeGridHeaderSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:fa9c6df70e2851f7`],description:`하나 이상의 열 제목 행을 담습니다.`}],methods:[]},"data-tree-grid-header-row":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTreeGridHeaderRowSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:b001fc9f9a84a72a`],description:`같은 단계에 있는 열 제목을 묶습니다.`}],methods:[]},"data-tree-grid-provider":{members:[{name:`#default`,type:`(props: DataTreeGridProviderSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:03bf013aff333de2`],description:`이 Provider에서 설정한 상태나 동작을 사용해야 하는 하위 컴포넌트를 배치합니다.`}],methods:[]},"data-tree-grid-root":{members:[{name:`@command`,eventName:`command`,type:`DataTreeGridCommandHandler`,description:`행 선택, 정렬, 편집 등 컨트롤러에서 발생한 명령을 전달합니다.`,relatedTypes:[`type:c65b696dfc31c265`]},{name:`@error`,eventName:`error`,type:`DataTreeGridErrorHandler`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`,relatedTypes:[`type:0cc28f26ac0834bb`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTreeGridRootSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:b0a88c632ce38418`],description:`표 또는 그리드의 접근성 역할과 이름을 설정합니다.`}],methods:[]},"data-tree-grid-row":{members:[{name:`row-i-d`,type:`string`,required:!0,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTreeGridRowSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:c2d065e734939923`],description:`직접 렌더링하는 행을 컨트롤러의 행 id와 연결합니다.`}],methods:[]},"data-tree-grid-row-disclosure":{members:[{name:`row-i-d`,type:`string | undefined`,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTreeGridRowDisclosureSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:9656d87b0a04b274`],description:`트리 그리드에서 그룹 행을 펼치고 접습니다.`}],methods:[],description:`그룹 행을 펼치고 접습니다. Body의 기본 행 안에서 쓰면 현재 행 ID를 사용합니다. 직접 배치한 Row에서는 row-i-d를 전달할 수 있습니다.`},"data-tree-grid-row-selection-control":{members:[{name:`row-i-d`,type:`string | undefined`,description:`이 부품이 연결될 행의 식별자를 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(
  props: DataTreeGridRowSelectionControlSlotProps<Leaf, Group>
) => VNodeChild`,relatedTypes:[`type:c4f69bf4e3a2751d`],description:`그리드에서 현재 행의 선택을 바꿉니다.`}],methods:[]},"data-tree-grid-sort-trigger":{members:[{name:`column`,type:`DataTableColumnID<Leaf, Group>`,required:!0,description:`이 부품을 연결할 열의 식별자를 지정합니다.`,relatedTypes:[`type:a0a63b17a65c779b`]},{name:`comparator`,type:`string | undefined`,description:`열 정렬에 사용할 비교 규칙의 키를 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: DataTreeGridSortTriggerSlotProps<Leaf, Group>) => VNodeChild`,relatedTypes:[`type:dd078a6d3efd635d`],description:`열의 정렬 방향을 바꿉니다.`}],methods:[]},"data-tree-grid-command":{declaration:`export type DataTreeGridCommand = DataTreeGridDOMCommand`,type:`DataTreeGridDOMCommand`,relatedTypes:[`type:d2cc295359a90884`]},"data-value":{declaration:`export interface DataValue<Query, Result> {
  readonly query: Query
  readonly result: Result
}`,type:`DataValue<Query, Result>`,relatedTypes:[]},"date-field":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`date-field`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`DateValue | null | undefined`,description:"확정된 `DateValue` 또는 `null`을 연결합니다.",relatedTypes:[`date-value`],guideNote:{guide:`date-field`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`date-field`,name:`readonly`}},{name:`default-value`,type:`DateValue | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`,relatedTypes:[`date-value`]},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: DateValue | null) => unknown`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`date-value`]},{name:`shift`,type:`boolean | undefined`,description:`Overrides cross-axis shifting inherited from avoidCollisions.`},{name:`native`,type:`boolean | undefined`,description:`브라우저의 네이티브 날짜 입력을 사용합니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`default-highlighted-value`,type:`DateValue | undefined`,description:`탐색 중인 날짜를 외부에서 제어하지 않을 때 초기로 강조할 날짜입니다.`,relatedTypes:[`date-value`]},{name:`format`,type:`DateFieldFormat | undefined`,description:`날짜 순서와 구분자를 지정합니다.`,relatedTypes:[`type:8c322257b11c7305`],guideNote:{guide:`date-field`,name:`format`,example:`date-field-explicit-format`}},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`open`,type:`boolean | undefined`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`Overrides the flip policy inherited from avoidCollisions.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => unknown`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(value: boolean) => unknown`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`@update:highlighted-value`,eventName:`update:highlightedValue`,type:`(value: DateValue) => unknown`,description:`달력에서 탐색 중인 날짜가 바뀌면 그 날짜를 전달합니다.`,relatedTypes:[`date-value`]},{name:`highlighted-value`,type:`DateValue | undefined`,description:`달력에서 키보드로 탐색 중인 날짜를 연결합니다.`,relatedTypes:[`date-value`]},{name:`portal`,type:`boolean | undefined`,description:`선택 팝업을 포털에 배치합니다.`,guideNote:{guide:`date-field`,name:`portal`,example:`date-picker-portal`,default:`false`}},{name:`granularity`,type:`DateFieldGranularity | undefined`,description:`일, 월 또는 연도 단위로 편집합니다. 월은 해당 월의 1일, 연도는 1월 1일로 확정합니다.`,relatedTypes:[`type:3d9ee4130020a470`],guideNote:{guide:`date-field`,name:`granularity`,example:`month-picker-bounds`,default:`day`}},{name:`reference-date`,type:`DateValue | undefined`,description:`오늘 표시와 초기 탐색의 기준이 되는 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`default-view`,type:`CalendarViewMode | undefined`,description:`날짜 달력의 초기 보기를 주, 월 또는 연도 단위로 지정합니다.`,relatedTypes:[`type:65999a21987427d1`]},{name:`picker`,type:`boolean | undefined`,description:`날짜, 월 또는 연도를 고르는 팝업을 연결합니다.`,guideNote:{guide:`date-field`,name:`picker`,example:`date-picker-views`,default:`false`}},{name:`week-starts-on`,type:`1 | 3 | 4 | 2 | 5 | 6 | 7 | undefined`,description:`한 주의 첫 요일을 지정합니다. 1은 월요일, 7은 일요일입니다.`},{name:`max-scan`,type:`number | undefined`,description:`선택 가능한 날짜를 찾을 때 검사할 후보의 최대 개수를 지정합니다.`},{name:`unavailable`,type:`((value: DateValue) => boolean) | undefined`,description:"콜백이 `true`를 반환한 날짜를 선택 불가로 표시합니다.",relatedTypes:[`date-value`]},{name:`max`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 늦은 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`min`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 이른 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`clearable`,type:`boolean | undefined`,description:`확정된 값을 비울 수 있는 지우기 버튼을 표시합니다.`},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`날짜와 월, 달력의 보기 상태를 받아 선택 UI를 직접 구성합니다.`,guideNote:{guide:`date-field`,name:`#default`}}],methods:[]},"date-field-anchor":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`떠 있는 콘텐츠의 위치를 계산할 때 기준이 되는 요소입니다.`}],methods:[]},"date-field-cell":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`value`,type:`DateValue`,required:!0,description:`달력 셀이 나타내는 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`#default`,type:`(props: PickerCellSlotProps) => VNodeChild`,relatedTypes:[`type:396b07040d4266cf`],description:`그리드에서 선택하거나 탐색할 항목입니다.`}],methods:[]},"date-field-content":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: PickerContentSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:588c942a0a3466c1`,`date-value`],description:`트리거 또는 현재 값에 연결된 콘텐츠를 담습니다.`}],methods:[]},"date-field-grid":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`항목을 행과 열에 배치하는 영역입니다.`}],methods:[]},"date-field-input":{members:[{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`}],methods:[]},"date-field-month-cell":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`value`,type:`CalendarMonthValue`,required:!0,description:`월 셀이 나타내는 연도와 월을 지정합니다.`,relatedTypes:[`type:f890312fffc5ced6`]},{name:`#default`,type:`(props: PickerMonthCellSlotProps) => VNodeChild`,relatedTypes:[`type:6de8115597d9f77f`],description:`연간 보기에서 특정 월을 선택하는 셀입니다.`}],methods:[]},"date-field-month-view-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`월 단위 보기로 전환합니다.`}],methods:[]},"date-field-next-month":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`다음 달로 이동합니다.`}],methods:[]},"date-field-next-week":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`다음 주로 이동합니다.`}],methods:[]},"date-field-next-year":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`다음 연도로 이동합니다.`}],methods:[]},"date-field-portal":{members:[{name:`to`,type:`string | HTMLElement | undefined`,description:`콘텐츠를 렌더링할 포털 대상을 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`포털 이동을 끄고 현재 위치에 콘텐츠를 렌더링합니다.`},{name:`defer`,type:`boolean | undefined`,description:`같은 렌더링 주기에서 포털 대상이 준비된 뒤 콘텐츠를 옮깁니다.`}],methods:[]},"date-field-previous-month":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`직전 달로 이동합니다.`}],methods:[]},"date-field-previous-week":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`직전 주로 이동합니다.`}],methods:[]},"date-field-previous-year":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`직전 연도로 이동합니다.`}],methods:[]},"date-field-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`컨트롤을 실행하거나 콘텐츠를 여는 버튼입니다.`}],methods:[]},"date-field-value":{members:[{name:`value`,type:`DateValue | null`,required:!0,description:"표시할 확정 날짜를 연결합니다. `null`이면 안내 문구를 표시합니다.",relatedTypes:[`date-value`]},{name:`granularity`,type:`CalendarGranularity | undefined`,description:`날짜를 일, 월 또는 연도 단위로 표시합니다.`,relatedTypes:[`type:fdd30315834c753c`]},{name:`placeholder`,type:`string | undefined`,description:`입력값이 없을 때 표시할 안내 문구를 지정합니다.`}],methods:[]},"date-field-week-view-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`주 단위 보기로 전환합니다.`}],methods:[]},"date-field-year-view-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-value`],description:`연 단위 보기로 전환합니다.`}],methods:[]},"date-range-field":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`date-range-field`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`DateRange | null | undefined`,description:`start와 end로 이루어진 날짜 범위를 연결합니다.`,relatedTypes:[`type:e289de5a19102f82`],guideNote:{guide:`date-range-field`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`date-range-field`,name:`readonly`}},{name:`default-value`,type:`DateRange | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`,relatedTypes:[`type:e289de5a19102f82`]},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: DateRange | null) => unknown`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`type:e289de5a19102f82`]},{name:`shift`,type:`boolean | undefined`,description:`Overrides cross-axis shifting inherited from avoidCollisions.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`default-highlighted-value`,type:`DateValue | undefined`,description:`탐색 중인 날짜를 외부에서 제어하지 않을 때 초기로 강조할 날짜입니다.`,relatedTypes:[`date-value`]},{name:`format`,type:`DateFieldFormat | undefined`,description:`시작일과 종료일 입력에 함께 적용할 날짜 서식입니다.`,relatedTypes:[`type:8c322257b11c7305`],guideNote:{guide:`date-range-field`,name:`format`}},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`open`,type:`boolean | undefined`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`Overrides the flip policy inherited from avoidCollisions.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => unknown`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(value: boolean) => unknown`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`@update:highlighted-value`,eventName:`update:highlightedValue`,type:`(value: DateValue) => unknown`,description:`달력에서 탐색 중인 날짜가 바뀌면 그 날짜를 전달합니다.`,relatedTypes:[`date-value`]},{name:`highlighted-value`,type:`DateValue | undefined`,description:`달력에서 키보드로 탐색 중인 날짜를 연결합니다.`,relatedTypes:[`date-value`]},{name:`portal`,type:`boolean | undefined`,description:`선택 팝업을 포털에 렌더링합니다.`},{name:`granularity`,type:`DateFieldGranularity | undefined`,description:`두 끝을 일, 월 또는 연도 단위로 편집합니다.`,relatedTypes:[`type:3d9ee4130020a470`],guideNote:{guide:`date-range-field`,name:`granularity`,example:`month-range-picker-bounds`,default:`day`}},{name:`reference-date`,type:`DateValue | undefined`,description:`오늘 표시와 초기 탐색의 기준이 되는 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`default-view`,type:`CalendarViewMode | undefined`,description:`날짜 달력의 초기 보기를 주, 월 또는 연도 단위로 지정합니다.`,relatedTypes:[`type:65999a21987427d1`]},{name:`picker`,type:`boolean | undefined`,description:`범위의 두 끝을 달력에서 고를 수 있게 합니다.`,guideNote:{guide:`date-range-field`,name:`picker`,example:`date-range-field-picker`,default:`false`}},{name:`input-layout`,type:`"summary" | undefined`,description:"`summary`를 지정하면 확정된 범위를 요약해 표시합니다.",guideNote:{guide:`date-range-field`,name:`input-layout`,example:`date-range-picker-formatting`}},{name:`start-label`,type:`string | undefined`,description:`시작 입력의 접근성 이름입니다.`,guideNote:{guide:`date-range-field`,name:`start-label`}},{name:`end-label`,type:`string | undefined`,description:`종료 입력의 접근성 이름입니다.`,guideNote:{guide:`date-range-field`,name:`end-label`}},{name:`week-starts-on`,type:`1 | 3 | 4 | 2 | 5 | 6 | 7 | undefined`,description:`한 주의 첫 요일을 지정합니다. 1은 월요일, 7은 일요일입니다.`},{name:`max-scan`,type:`number | undefined`,description:`선택 가능한 날짜를 찾을 때 검사할 후보의 최대 개수를 지정합니다.`},{name:`unavailable`,type:`((value: DateValue) => boolean) | undefined`,description:"콜백이 `true`를 반환한 날짜를 선택 불가로 표시합니다.",relatedTypes:[`date-value`]},{name:`max`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 늦은 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`min`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 이른 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`clearable`,type:`boolean | undefined`,description:`확정된 값을 비울 수 있는 지우기 버튼을 표시합니다.`},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: RangePickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:85aaaea660ce9a6f`,`type:e289de5a19102f82`],description:`선택값과 현재 탐색 상태를 받아 구성 부품을 직접 배치합니다.`}],methods:[]},"date-range-field-anchor":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`떠 있는 콘텐츠의 위치를 계산할 때 기준이 되는 요소입니다.`}],methods:[]},"date-range-field-cell":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`value`,type:`DateValue`,required:!0,description:`날짜 범위의 끝점으로 선택할 수 있는 날짜 셀 값을 지정합니다.`,relatedTypes:[`date-value`]},{name:`#default`,type:`(props: PickerCellSlotProps) => VNodeChild`,relatedTypes:[`type:396b07040d4266cf`],description:`그리드에서 선택하거나 탐색할 항목입니다.`}],methods:[]},"date-range-field-content":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: RangePickerContentSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:dcb39cae14658ee7`,`type:e289de5a19102f82`],description:`트리거 또는 현재 값에 연결된 콘텐츠를 담습니다.`}],methods:[]},"date-range-field-end-input":{members:[{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`}],methods:[]},"date-range-field-grid":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`항목을 행과 열에 배치하는 영역입니다.`}],methods:[]},"date-range-field-month-cell":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`value`,type:`CalendarMonthValue`,required:!0,description:`날짜 범위에서 월 셀이 나타내는 연도와 월을 지정합니다.`,relatedTypes:[`type:f890312fffc5ced6`]},{name:`#default`,type:`(props: PickerMonthCellSlotProps) => VNodeChild`,relatedTypes:[`type:6de8115597d9f77f`],description:`연간 보기에서 특정 월을 선택하는 셀입니다.`}],methods:[]},"date-range-field-month-view-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`월 단위 보기로 전환합니다.`}],methods:[]},"date-range-field-next-month":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`다음 달로 이동합니다.`}],methods:[]},"date-range-field-next-week":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`다음 주로 이동합니다.`}],methods:[]},"date-range-field-next-year":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`다음 연도로 이동합니다.`}],methods:[]},"date-range-field-portal":{members:[{name:`to`,type:`string | HTMLElement | undefined`,description:`콘텐츠를 렌더링할 포털 대상을 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`포털 이동을 끄고 현재 위치에 콘텐츠를 렌더링합니다.`},{name:`defer`,type:`boolean | undefined`,description:`같은 렌더링 주기에서 포털 대상이 준비된 뒤 콘텐츠를 옮깁니다.`}],methods:[]},"date-range-field-previous-month":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`직전 달로 이동합니다.`}],methods:[]},"date-range-field-previous-week":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`직전 주로 이동합니다.`}],methods:[]},"date-range-field-previous-year":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`직전 연도로 이동합니다.`}],methods:[]},"date-range-field-start-input":{members:[{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`}],methods:[]},"date-range-field-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`컨트롤을 실행하거나 콘텐츠를 여는 버튼입니다.`}],methods:[]},"date-range-field-value":{members:[{name:`value`,type:`DateRange | null`,required:!0,description:`시작일과 종료일로 구성된 확정 날짜 범위를 표시합니다.`,relatedTypes:[`type:e289de5a19102f82`]},{name:`format`,type:`((date: DateValue) => string) | undefined`,description:`각 범위 끝점의 날짜를 표시할 문자열을 반환합니다.`,relatedTypes:[`date-value`]},{name:`granularity`,type:`CalendarGranularity | undefined`,description:`날짜 범위를 일, 월 또는 연도 단위로 표시합니다.`,relatedTypes:[`type:fdd30315834c753c`]},{name:`start-placeholder`,type:`string | undefined`,description:`시작 날짜가 없을 때 표시할 안내 문구입니다.`},{name:`end-placeholder`,type:`string | undefined`,description:`종료 날짜가 없을 때 표시할 안내 문구입니다.`}],methods:[]},"date-range-field-week-view-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`주 단위 보기로 전환합니다.`}],methods:[]},"date-range-field-year-view-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateRange | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`type:e289de5a19102f82`],description:`연 단위 보기로 전환합니다.`}],methods:[]},"date-time-field":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`date-time-field`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`DateTimeValue | null | undefined`,description:`날짜와 시각을 하나의 값으로 연결합니다.`,relatedTypes:[`date-time-value`],guideNote:{guide:`date-time-field`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`date-time-field`,name:`readonly`}},{name:`default-value`,type:`DateTimeValue | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`,relatedTypes:[`date-time-value`]},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: DateTimeValue | null) => unknown`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`date-time-value`]},{name:`shift`,type:`boolean | undefined`,description:`Overrides cross-axis shifting inherited from avoidCollisions.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`default-highlighted-value`,type:`DateValue | undefined`,description:`탐색 중인 날짜를 외부에서 제어하지 않을 때 초기로 강조할 날짜입니다.`,relatedTypes:[`date-value`]},{name:`format`,type:`DateTimeFieldFormat | undefined`,description:`입력과 시간 목록에 적용할 일시 형식입니다.`,relatedTypes:[`date-time-field-format`],guideNote:{guide:`date-time-field`,name:`format`,example:`date-time-picker-combined`}},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`open`,type:`boolean | undefined`,description:`선택 팝업의 열림 상태를 연결합니다.`,guideNote:{guide:`date-time-field`,name:`v-model:open`,example:`date-time-picker-controlled`}},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`Overrides the flip policy inherited from avoidCollisions.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => unknown`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(value: boolean) => unknown`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`@update:highlighted-value`,eventName:`update:highlightedValue`,type:`(value: DateValue) => unknown`,description:`달력에서 탐색 중인 날짜가 바뀌면 그 날짜를 전달합니다.`,relatedTypes:[`date-value`]},{name:`highlighted-value`,type:`DateValue | undefined`,description:`달력에서 키보드로 탐색 중인 날짜를 연결합니다.`,relatedTypes:[`date-value`]},{name:`portal`,type:`boolean | undefined`,description:`달력과 시간 목록을 포털에 표시합니다.`,guideNote:{guide:`date-time-field`,name:`portal`,example:`date-time-picker-portal`,default:`false`}},{name:`reference-date`,type:`DateValue | undefined`,description:`오늘 표시와 초기 탐색의 기준이 되는 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`default-view`,type:`CalendarViewMode | undefined`,description:`날짜 달력의 초기 보기를 주, 월 또는 연도 단위로 지정합니다.`,relatedTypes:[`type:65999a21987427d1`]},{name:`picker`,type:`boolean | undefined`,description:`달력과 시간 목록을 입력에 연결합니다.`,guideNote:{guide:`date-time-field`,name:`picker`,example:`date-time-picker-combined`,default:`false`}},{name:`precision`,type:`TimeFieldPrecision | undefined`,description:`편집과 시간 목록에 사용할 시간 정밀도를 지정합니다.`,relatedTypes:[`type:8c162af4784fa045`],guideNote:{guide:`date-time-field`,name:`precision`}},{name:`time-choices`,type:`TimeChoiceMode | undefined`,description:"선택 팝업에 시간 목록을 표시합니다. `hour`를 지정하면 시를 고릅니다. 12시간제에서는 오전과 오후도 고를 수 있습니다.",relatedTypes:[`type:3d06fe2fc38c5bf2`],guideNote:{guide:`date-time-field`,name:`time-choices`,example:`date-time-picker-bounds`,default:`true`}},{name:`input-layout`,type:`"split" | "combined" | undefined`,description:`날짜와 시간을 한 입력에 표시하거나 분리합니다.`,guideNote:{guide:`date-time-field`,name:`input-layout`,example:`date-time-picker-bounds`,default:`combined`}},{name:`week-starts-on`,type:`1 | 3 | 4 | 2 | 5 | 6 | 7 | undefined`,description:`한 주의 첫 요일을 지정합니다. 1은 월요일, 7은 일요일입니다.`},{name:`max-scan`,type:`number | undefined`,description:`선택 가능한 날짜를 찾을 때 검사할 후보의 최대 개수를 지정합니다.`},{name:`unavailable`,type:`((value: DateTimeValue) => boolean) | undefined`,description:"콜백이 `true`를 반환한 날짜와 시각 조합의 확정을 막습니다.",relatedTypes:[`date-time-value`]},{name:`max`,type:`DateTimeValue | undefined`,description:`확정할 수 있는 가장 늦은 날짜와 시각을 지정합니다.`,relatedTypes:[`date-time-value`]},{name:`min`,type:`DateTimeValue | undefined`,description:`확정할 수 있는 가장 이른 날짜와 시각을 지정합니다.`,relatedTypes:[`date-time-value`]},{name:`min-date`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 이른 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`max-date`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 늦은 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`date-unavailable`,type:`((value: DateValue) => boolean) | undefined`,description:"콜백이 `true`를 반환한 날짜를 선택 불가로 표시합니다.",relatedTypes:[`date-value`]},{name:`default-time`,type:`TimeValue | undefined`,description:`시각을 아직 고르지 않은 상태에서 날짜를 선택할 때 적용할 초기 시각입니다.`,relatedTypes:[`time-value`]},{name:`min-time`,type:`TimeValue | undefined`,description:`선택하거나 확정할 수 있는 가장 이른 시각을 지정합니다.`,relatedTypes:[`time-value`]},{name:`max-time`,type:`TimeValue | undefined`,description:`선택하거나 확정할 수 있는 가장 늦은 시각을 지정합니다.`,relatedTypes:[`time-value`]},{name:`hour-step`,type:`number | undefined`,description:`시 단위 선택 간격을 지정합니다.`},{name:`minute-step`,type:`number | undefined`,description:`분 단위 선택 간격을 지정합니다.`},{name:`second-step`,type:`number | undefined`,description:`초 단위 선택 간격을 지정합니다.`},{name:`millisecond-step`,type:`number | undefined`,description:`밀리초 단위 선택 간격을 지정합니다.`},{name:`clearable`,type:`boolean | undefined`,description:`확정된 값을 비울 수 있는 지우기 버튼을 표시합니다.`},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: PickerRootSlotProps<DateTimeValue | null>) => VNodeChild`,relatedTypes:[`type:6a73f428bc5f85cd`,`date-time-value`],description:`선택값과 현재 탐색 상태를 받아 구성 부품을 직접 배치합니다.`}],methods:[]},"date-time-field-format":{declaration:`export interface DateTimeFieldFormat {
  readonly [dateTimeFieldFormatBrand]: true
  readonly date: DateFieldFormat
  readonly time: TimeFieldFormat
  readonly order: NonNullable<DateTimeFieldFormatOptions['order']>
  readonly separator: string
}`,type:`DateTimeFieldFormat`,relatedTypes:[`type:8c322257b11c7305`,`time-field-format`,`type:beb7b2e692cc81c8`],typeSummary:`{ date, time, order, separator }`},"date-time-range":{declaration:`export interface DateTimeRange {
  readonly start: DateTimeValue
  readonly end: DateTimeValue
}`,type:`DateTimeRange`,relatedTypes:[`date-time-value`]},"date-time-range-field":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`date-time-range-field`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`DateTimeRange | null | undefined`,description:`각 끝점에 date와 time이 포함된 범위를 연결합니다.`,relatedTypes:[`date-time-range`],guideNote:{guide:`date-time-range-field`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`date-time-range-field`,name:`readonly`}},{name:`default-value`,type:`DateTimeRange | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`,relatedTypes:[`date-time-range`]},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: DateTimeRange | null) => unknown`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`date-time-range`]},{name:`shift`,type:`boolean | undefined`,description:`Overrides cross-axis shifting inherited from avoidCollisions.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`default-highlighted-value`,type:`DateValue | undefined`,description:`탐색 중인 날짜를 외부에서 제어하지 않을 때 초기로 강조할 날짜입니다.`,relatedTypes:[`date-value`]},{name:`format`,type:`DateTimeFieldFormat | undefined`,description:`두 끝점의 입력과 범위 요약에 적용할 형식입니다.`,relatedTypes:[`date-time-field-format`],guideNote:{guide:`date-time-range-field`,name:`format`}},{name:`name`,type:`string | undefined`,description:`시작과 종료 각각의 date와 time을 묶어서 폼에 제출합니다.`,guideNote:{guide:`date-time-range-field`,name:`name`,example:`date-time-range-field-submit`}},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`open`,type:`boolean | undefined`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`Overrides the flip policy inherited from avoidCollisions.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => unknown`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(value: boolean) => unknown`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`@update:highlighted-value`,eventName:`update:highlightedValue`,type:`(value: DateValue) => unknown`,description:`달력에서 탐색 중인 날짜가 바뀌면 그 날짜를 전달합니다.`,relatedTypes:[`date-value`]},{name:`highlighted-value`,type:`DateValue | undefined`,description:`달력에서 키보드로 탐색 중인 날짜를 연결합니다.`,relatedTypes:[`date-value`]},{name:`portal`,type:`boolean | undefined`,description:`달력과 시간 목록을 포털에 표시합니다.`,guideNote:{guide:`date-time-range-field`,name:`portal`,example:`date-time-range-picker-portal`,default:`false`}},{name:`reference-date`,type:`DateValue | undefined`,description:`오늘 표시와 초기 탐색의 기준이 되는 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`default-view`,type:`CalendarViewMode | undefined`,description:`날짜 달력의 초기 보기를 주, 월 또는 연도 단위로 지정합니다.`,relatedTypes:[`type:65999a21987427d1`]},{name:`picker`,type:`boolean | undefined`,description:`범위 달력과 시작과 종료 시간 목록을 연결합니다.`,guideNote:{guide:`date-time-range-field`,name:`picker`,example:`date-time-range-picker-time-first`,default:`false`}},{name:`precision`,type:`TimeFieldPrecision | undefined`,description:`편집과 시간 목록에 사용할 시간 정밀도를 지정합니다.`,relatedTypes:[`type:8c162af4784fa045`],guideNote:{guide:`date-time-range-field`,name:`precision`}},{name:`time-choices`,type:`TimeChoiceMode | undefined`,description:"선택 팝업에 시작과 종료 시간 목록을 표시합니다. `hour`를 지정하면 시를 고릅니다. 12시간제에서는 오전과 오후도 고를 수 있습니다.",relatedTypes:[`type:3d06fe2fc38c5bf2`],guideNote:{guide:`date-time-range-field`,name:`time-choices`,example:`date-time-range-field-12-hour`,default:`true`}},{name:`input-layout`,type:`"split" | "summary" | undefined`,description:`두 끝의 날짜와 시간을 각각 편집하거나 범위를 요약해 표시합니다.`,guideNote:{guide:`date-time-range-field`,name:`input-layout`,example:`date-time-range-picker-parts`,default:`split`}},{name:`start-label`,type:`string | undefined`,description:`시작 값 입력에 접근성 이름을 지정합니다.`},{name:`end-label`,type:`string | undefined`,description:`종료 값 입력에 접근성 이름을 지정합니다.`},{name:`summary-layout`,type:`"inline" | "stacked" | undefined`,description:`범위 요약을 한 줄 또는 시작과 종료 두 줄로 표시합니다.`,guideNote:{guide:`date-time-range-field`,name:`summary-layout`,default:`inline`}},{name:`week-starts-on`,type:`1 | 3 | 4 | 2 | 5 | 6 | 7 | undefined`,description:`한 주의 첫 요일을 지정합니다. 1은 월요일, 7은 일요일입니다.`},{name:`max-scan`,type:`number | undefined`,description:`선택 가능한 날짜를 찾을 때 검사할 후보의 최대 개수를 지정합니다.`},{name:`unavailable`,type:`((value: DateTimeValue) => boolean) | undefined`,description:"콜백이 `true`를 반환한 날짜와 시각 조합의 확정을 막습니다.",relatedTypes:[`date-time-value`]},{name:`max`,type:`DateTimeValue | undefined`,description:`확정할 수 있는 가장 늦은 날짜와 시각을 지정합니다.`,relatedTypes:[`date-time-value`]},{name:`min`,type:`DateTimeValue | undefined`,description:`확정할 수 있는 가장 이른 날짜와 시각을 지정합니다.`,relatedTypes:[`date-time-value`]},{name:`min-date`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 이른 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`max-date`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 늦은 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`date-unavailable`,type:`((value: DateValue) => boolean) | undefined`,description:"콜백이 `true`를 반환한 날짜를 선택 불가로 표시합니다.",relatedTypes:[`date-value`]},{name:`min-start-time`,type:`TimeValue | undefined`,description:`시작 값에 허용할 가장 이른 시각을 지정합니다.`,relatedTypes:[`time-value`]},{name:`max-start-time`,type:`TimeValue | undefined`,description:`시작 값에 허용할 가장 늦은 시각을 지정합니다.`,relatedTypes:[`time-value`]},{name:`start-hour-step`,type:`number | undefined`,description:`시작 시각의 시 단위 선택 간격을 지정합니다.`},{name:`start-minute-step`,type:`number | undefined`,description:`시작 시각의 분 단위 선택 간격을 지정합니다.`},{name:`start-second-step`,type:`number | undefined`,description:`시작 시각의 초 단위 선택 간격을 지정합니다.`},{name:`start-millisecond-step`,type:`number | undefined`,description:`시작 시각의 밀리초 단위 선택 간격을 지정합니다.`},{name:`min-end-time`,type:`TimeValue | undefined`,description:`종료 값에 허용할 가장 이른 시각을 지정합니다.`,relatedTypes:[`time-value`]},{name:`max-end-time`,type:`TimeValue | undefined`,description:`종료 값에 허용할 가장 늦은 시각을 지정합니다.`,relatedTypes:[`time-value`]},{name:`end-hour-step`,type:`number | undefined`,description:`종료 시각의 시 단위 선택 간격을 지정합니다.`},{name:`end-minute-step`,type:`number | undefined`,description:`종료 시각의 분 단위 선택 간격을 지정합니다.`},{name:`end-second-step`,type:`number | undefined`,description:`종료 시각의 초 단위 선택 간격을 지정합니다.`},{name:`end-millisecond-step`,type:`number | undefined`,description:`종료 시각의 밀리초 단위 선택 간격을 지정합니다.`},{name:`clearable`,type:`boolean | undefined`,description:`확정된 값을 비울 수 있는 지우기 버튼을 표시합니다.`},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`},{name:`#default`,type:`(props: RangePickerRootSlotProps<DateTimeRange | null>) => VNodeChild`,relatedTypes:[`type:85aaaea660ce9a6f`,`date-time-range`],description:`선택값과 현재 탐색 상태를 받아 구성 부품을 직접 배치합니다.`}],methods:[]},"date-time-value":{declaration:`export interface DateTimeValue {
  readonly date: DateValue
  readonly time: TimeValue
}`,type:`DateTimeValue`,relatedTypes:[`date-value`,`time-value`]},"date-value":{declaration:`export interface DateValue {
  readonly year: number
  readonly month: number
  readonly day: number
}`,type:`DateValue`,relatedTypes:[]},"define-component-handlers":{signature:{code:`declare function defineComponentHandlers<
  const Source extends ComponentSource,
  Handlers extends object
>(
  component: Source,
  handlers: ComponentHandlers<Source> & Handlers
): ListenerBindings<Handlers>`},description:`라이브러리의 공개 이름, Vue에 타입을 등록한 전역 이름, 또는 가져온 Vue 컴포넌트를 전달합니다.
이벤트 이름과 콜백 인수를 검사하고 v-bind에 넘길 Vue 리스너 객체를 반환합니다.`,relatedTypes:[`type:29f71ecfca6fb352`,`component-handlers`,`listener-bindings`]},"define-form-handlers":{signature:{code:`declare function defineFormHandlers<
  const Schema extends FormSchema<object, object> | undefined,
  Events extends object = {}
>(
  options: {
    schema: Schema
  } & FormHandlerOptions<FormValues<Schema>, Events>
): FormHandlerBinding<Schema>

declare function defineFormHandlers<
  const Schema extends FormSchema<object, object> | undefined = undefined,
  Events extends object = {}
>(
  options: {
    schema?: Schema
  } & FormHandlerOptions<Record<string, unknown>, Events>
): FormHandlerBinding<Schema | undefined>`,notes:[`스키마를 생략할 수 있는 Form에서는 필드별 제출값을 unknown으로 다룹니다.`]},description:`검증과 변환에 사용하는 schema 및 Form에 v-bind로 연결할 핸들러를 반환합니다.`,relatedTypes:[`type:d4782749d27775f8`,`type:38aede9e14d734ec`,`type:0b392b9abb54530a`,`type:5fe0e0bd27b14902`]},"define-style-recipe":{signature:{code:`declare function defineStyleRecipe<
  const Slots extends Targets,
  const Variants extends StyleAxes<Slots> = {},
  const Defaults extends AxisValues<Variants> = AxisValues<Variants>
>(recipe: {
  readonly slots: Slots
  readonly variants?: Variants &
    ExactVariantSlots<Variants, keyof Slots> &
    ExactVariantSettings<Slots, Variants>
  readonly defaults?: ExactInputs<Defaults, AxisValues<Variants>>
}): <
  const Values extends AxisValues<Variants>,
  const State extends StyleStates<Slots>
>(
  selection?: ExactInputs<Values, AxisValues<Variants>>,
  state?: ExactInputs<State, StyleStates<Slots>> & ExactStyleStates<Slots, State>
) => {
  readonly [Slot in keyof Slots]: StyleBinding
}`},relatedTypes:[`type:03fc32bba566672e`,`type:c2c035ef0303ec3e`,`type:34ea24b1012f558a`,`type:5e147c51d840d727`,`type:57ba6a794ac46290`,`type:a403856ba6e9a4c4`,`type:8ace82916d3415cf`,`type:6f1ffd294fc1b0bb`,`style-binding`]},"define-theme":{signature:{code:`declare function defineTheme<const Tokens extends ThemeOverrides>(
  theme: ThemeDefinition & {
    tokens?: Tokens & Record<Exclude<keyof Tokens, ThemeTokenName>, never>
  }
): Readonly<ThemeDefinition>`},relatedTypes:[`theme-overrides`,`theme-definition`,`type:bea187c53edec411`]},"dense-track-grid-layout-options":{declaration:`export interface DenseTrackGridLayoutOptions<
  ID extends StableID
> extends TrackGridLayoutInput {
  readonly rows: ExtentIndex
  readonly columns: ExtentIndex
  readonly ids: readonly ID[]
}`,type:`DenseTrackGridLayoutOptions<ID>`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6c5a805b97b91983`,`type:65302c03e9c26494`]},"description-item":{declaration:`export interface DescriptionItem {
  id: string
  label: string
  value?: string | number | null
  /** Connects the row label to the input using the value slot's ID. */
  input?: boolean
  /** Explicit ID for an input already identified by its caller. */
  controlId?: string
  fullWidth?: boolean
}`,type:`DescriptionItem`,relatedTypes:[],typeSummary:`{ id, label, value?, input?, controlId?, fullWidth? }`},"description-list":{members:[{name:`items`,type:`readonly Item[]`,required:!0,description:"`id`, `label`, `value`로 항목을 지정합니다. `as const`로 ID를 리터럴로 선언하면 항목별 슬롯에서 해당 항목의 타입을 사용할 수 있습니다.",guideNote:{guide:`description-list`,name:`items`,example:`description-list-basic`}},{name:`density`,type:`"comfortable" | "compact" | undefined`,description:"`compact`는 행의 위아래 여백을 줄이고 기본 텍스트 행을 줄 높이에 맞춥니다. 입력이 있는 행은 입력 크기에 맞춰 늘어납니다.",guideNote:{guide:`description-list`,name:`density`,example:`description-list-spacing`,default:`comfortable`}},{name:`empty-value`,type:`string | undefined`,description:"값이 `null` 또는 `undefined`이면 이 문구를 표시합니다.",guideNote:{guide:`description-list`,name:`empty-value`,example:`description-list-basic`,default:`—`}},{name:`layout`,type:`"inline" | "stacked" | undefined`,description:"`inline`은 라벨과 값을 나란히 배치하고 목록 너비가 10rem 미만이면 위아래로 배치합니다. `stacked`는 라벨을 항상 위에 표시합니다.",guideNote:{guide:`description-list`,name:`layout`,example:`description-list-columns`,default:`inline`}},{name:`label-width`,type:`string | undefined`,description:"`inline` 배치의 라벨 열 폭입니다. `content`는 가장 긴 라벨을 기준으로 목록 너비의 최대 45%까지 공유 폭을 맞춥니다. `7rem`, `35%`, `min(39%, 7.25rem)`처럼 폭을 지정하면 값에 최소 4rem을 남깁니다.",guideNote:{guide:`description-list`,name:`label-width`,example:`description-list-spacing`,default:`32%`}},{name:`align`,type:`"start" | "center" | "baseline" | undefined`,description:"`inline` 배치에서 라벨과 값의 세로 위치를 시작선, 가운데 또는 글자의 기준선에 맞춥니다.",guideNote:{guide:`description-list`,name:`align`,example:`description-list-spacing`,default:`center`}},{name:`value-align`,type:`"start" | "end" | undefined`,description:`값의 텍스트를 쓰기 방향의 시작 또는 끝에 맞춥니다. 생략하면 상위 요소의 텍스트 정렬을 따릅니다.`,guideNote:{guide:`description-list`,name:`value-align`,example:`description-list-spacing`}},{name:`dividers`,type:`boolean | undefined`,description:`한 열에서는 항목 사이에, 다열을 설정하면 각 항목 아래에 구분선을 표시합니다.`,guideNote:{guide:`description-list`,name:`dividers`,example:`description-list-spacing`,default:`false`}},{name:`columns`,type:`1 | 3 | 4 | 2 | undefined`,description:"`stacked`에서 표시할 최대 열 수입니다. 목록 너비에 맞춰 한 열까지 줄어듭니다.",guideNote:{guide:`description-list`,name:`columns`,example:`description-list-columns`,default:`1`}},{name:`#label`,type:`(scope: { item: NoInfer<Item> }) => VNodeChild`,description:`항목별 라벨 슬롯이 없는 행에 공통으로 적용할 라벨입니다.`,guideNote:{guide:`description-list`,name:`#label`,example:`description-list-example`}},{name:`#value`,type:`(scope: { item: NoInfer<Item>; id: string }) => VNodeChild`,description:"항목별 값 슬롯이 없는 행에 공통으로 적용합니다. `item`과 입력에 연결할 `id`를 받습니다.",guideNote:{guide:`description-list`,name:`#value`,example:`description-list-example`}}],methods:[]},dialog:{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`anchor`,type:`HTMLElement | null | undefined`,description:`Positioned roots prefer this element over a rendered Anchor or Trigger.`},{name:`shift`,type:`boolean | undefined`,description:`Overrides cross-axis shifting inherited from avoidCollisions.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`open`,type:`boolean | undefined | undefined`,description:`부모 컴포넌트에서 대화상자의 열림 상태를 읽고 변경합니다.`,guideNote:{guide:`dialog`,name:`v-model:open`,example:`dialog-controlled`}},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`Overrides the flip policy inherited from avoidCollisions.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined | undefined`,description:`외부에서 상태를 제어하지 않을 때의 초기 상태입니다.`,guideNote:{guide:`dialog`,name:`default-open`}},{name:`close-on-interact-outside`,type:`boolean | undefined`,description:`팝업 바깥을 조작하면 팝업을 닫습니다.`},{name:`movable`,type:`boolean | undefined`,description:`이동 버튼을 추가합니다. 버튼을 끌거나 눌러서 연 방향 버튼으로 대화상자를 옮길 수 있습니다.`,guideNote:{guide:`dialog`,name:`movable`}},{name:`move-label`,type:`string | undefined`,description:`팝업 이동을 시작하는 손잡이의 접근성 이름을 지정합니다.`},{name:`show-close`,type:`boolean | undefined`,description:"기본 닫기 버튼의 표시 여부를 지정합니다. 기본값은 `true`입니다.",guideNote:{guide:`dialog`,name:`show-close`}},{name:`close-label`,type:`string | undefined`,description:`팝업을 닫는 버튼의 접근성 이름을 지정합니다.`},{name:`remember-position`,type:`boolean | undefined`,description:`movable과 함께 사용하면 같은 대화상자를 다시 열 때 마지막으로 옮긴 위치를 복원합니다. 가운데로 이동하면 기억한 위치도 초기화됩니다.`,guideNote:{guide:`dialog`,name:`remember-position`}},{name:`close-on-escape`,type:`boolean | undefined`,description:`<kbd>Escape</kbd>를 누르면 팝업을 닫습니다.`},{name:`arrow-padding`,type:`number | undefined`,description:`팝업 화살표가 팝업 양 끝에 닿지 않도록 여백을 픽셀로 지정합니다.`},{name:`modal`,type:`boolean | undefined`,description:`팝업이 열려 있는 동안 바깥 영역의 조작을 제한하는 모달 모드를 켭니다.`},{name:`described-by`,type:`string | null | undefined`,description:`Omit for the compound Description ID; null removes optional description association.`},{name:`initial-focus`,type:`HTMLElement | undefined`,description:`팝업이 열릴 때 먼저 포커스를 받을 요소를 지정합니다.`},{name:`auto-focus`,type:`boolean | undefined`,description:`팝업이 열릴 때 내부로 포커스를 자동으로 옮길지 지정합니다.`},{name:`restore-focus`,type:`boolean | undefined`,description:`팝업이 닫힐 때 이전 포커스로 돌아갈지 지정합니다.`},{name:`restore-focus-target`,type:`HTMLElement | null | undefined`,description:`컴포넌트 바깥에서 열었다면 닫은 후 포커스를 돌려줄 요소를 전달합니다.`,guideNote:{guide:`dialog`,name:`restore-focus-target`}},{name:`trap-focus`,type:`boolean | undefined`,description:`팝업이 열려 있는 동안 <kbd>Tab</kbd> 이동을 내부에 가둡니다.`},{name:`interact-outside-exclusions`,type:`readonly HTMLElement[] | undefined`,description:`팝업 바깥에 있어도 닫기 조건에서 제외할 요소를 지정합니다.`},{name:`title`,type:`string | undefined`,description:`대화상자의 제목입니다.`,guideNote:{guide:`dialog`,name:`title`}},{name:`description`,type:`string | undefined`,description:`대화상자의 목적이나 다음 동작을 안내하는 문구입니다.`,guideNote:{guide:`dialog`,name:`description`}},{name:`trigger-label`,type:`string | undefined`,description:`대화상자를 여는 버튼의 라벨입니다.`,guideNote:{guide:`dialog`,name:`trigger-label`}},{name:`trigger-icon`,type:`Component | undefined`,description:`기본 열기 버튼의 텍스트 앞에 표시할 아이콘입니다.`,guideNote:{guide:`dialog`,name:`trigger-icon`,example:`basic-example`}},{name:`panel-class`,type:`string | undefined`,description:`팝업 패널에 적용할 CSS 클래스를 지정합니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => void`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@after-close`,eventName:`afterClose`,type:`() => void`,description:`팝업을 닫는 절차가 완료되면 호출됩니다.`},{name:`@interact-outside`,eventName:`interactOutside`,type:`InteractOutsideHandler`,description:`팝업 바깥에서 일어난 상호작용을 전달합니다.`,relatedTypes:[`type:b8131dbdc40e6e52`]},{name:`@update:open`,eventName:`update:open`,type:`(open: boolean) => void`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`controller`,type:`undefined | OverlayController<Input, Data>`,description:`useOverlay로 요청을 준비한 뒤 창을 엽니다. 준비하는 동안 연결한 버튼에 로딩이 표시됩니다.`,relatedTypes:[`overlay-controller`],guideNote:{guide:`dialog`,name:`controller`,example:`dialog-prepare`}},{name:`#default`,type:`(
  state: PopupRootSlotProps & ({ close(): Promise<void> } & PanelReady<Data>)
) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`,`type:e190f2f5a493da06`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trigger`,type:`(
  state: PopupRootSlotProps & ({ close(): Promise<void> } & PanelReady<Data>)
) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`,`type:e190f2f5a493da06`],description:`팝업을 열거나 실행할 트리거를 직접 구성합니다.`},{name:`#body`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:`제목과 설명 아래에 상세 내용이나 입력을 배치합니다. 이 슬롯을 사용하면 배경과 본문을 포털에 자동 배치합니다. 기본 슬롯으로 조립할 때는 DialogPortal에 배경과 DialogContent를 함께 넣습니다.`,guideNote:{guide:`dialog`,name:`#body`}},{name:`#actions`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:`콘텐츠에 연결할 동작 버튼을 배치합니다.`},{name:`#footer-leading`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:`푸터의 시작 쪽에 보조 정보나 동작을 배치합니다.`},{name:`#feedback`,type:`(state: OverlayFeedbackState) => VNodeChild`,relatedTypes:[`overlay-feedback-state`],description:`동작의 진행 결과나 오류 안내를 표시합니다.`}],methods:[{name:`requestClose`,type:`() => void`,description:`컴포넌트의 닫기 절차를 거쳐 팝업을 닫도록 요청합니다.`}]},"dialog-close":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`열린 콘텐츠를 닫습니다.`}],methods:[]},"dialog-content":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`show-close`,type:`boolean | undefined`,description:`패널 헤더에 닫기 버튼을 표시합니다.`},{name:`close-label`,type:`string | undefined`,description:`기본 닫기 버튼의 접근성 이름입니다.`,guideNote:{guide:`dialog`,name:`Content close-label`}},{name:`close-disabled`,type:`boolean | undefined`,description:`기본 닫기 버튼을 표시한 채 비활성화합니다.`,guideNote:{guide:`dialog`,name:`Content close-disabled`,example:`dialog-async`}},{name:`movable`,type:`boolean | undefined`,description:`열린 패널의 위치를 포인터나 키보드로 옮길 수 있게 합니다.`},{name:`move-label`,type:`string | undefined`,description:`팝업 이동을 시작하는 손잡이의 접근성 이름을 지정합니다.`},{name:`remember-position`,type:`boolean | undefined`,description:`DialogContent에서 이동을 직접 설정할 때 같은 본문 인스턴스가 위치를 기억하도록 지정합니다.`,guideNote:{guide:`dialog`,name:`Content remember-position`}},{name:`#default`,type:`() => unknown`,description:`트리거 또는 현재 값에 연결된 콘텐츠를 담습니다.`},{name:`#footer-leading`,type:`() => unknown`,description:`하단 왼쪽에 상태나 보조 콘텐츠를 배치합니다.`,guideNote:{guide:`dialog`,name:`Content #footer-leading`}},{name:`#actions`,type:`() => unknown`,description:`오른쪽 아래에 저장 등 작업 버튼을 배치합니다.`,guideNote:{guide:`dialog`,name:`Content #actions`}}],methods:[]},"dialog-description":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`콘텐츠의 목적이나 추가 설명을 연결합니다.`}],methods:[]},"dialog-overlay":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`열린 창 뒤에서 배경과 활성 영역을 구분합니다.`}],methods:[]},"dialog-portal":{members:[{name:`to`,type:`HostPortalTarget | undefined`,description:`콘텐츠를 렌더링할 포털 대상을 지정합니다.`,relatedTypes:[`type:2de0414f434ca250`]},{name:`disabled`,type:`boolean | undefined`,description:`포털 이동을 끄고 현재 위치에 콘텐츠를 렌더링합니다.`},{name:`defer`,type:`boolean | undefined`,description:`같은 렌더링 주기에서 포털 대상이 준비된 뒤 콘텐츠를 옮깁니다.`}],methods:[]},"dialog-title":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`콘텐츠의 제목을 표시하고 접근성 이름으로 연결합니다.`}],methods:[]},"dialog-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`컨트롤을 실행하거나 콘텐츠를 여는 버튼입니다.`}],methods:[]},disclosure:{members:[{name:`model-value`,type:`boolean | undefined`,description:"`true`일 때 내용을 표시합니다. 열림 상태를 다른 동작과 공유할 수 있습니다.",guideNote:{guide:`disclosure`,name:`v-model`}},{name:`default-value`,type:`boolean | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`disabled`,type:`boolean | undefined`,description:`트리거로 내용을 펼치거나 접는 동작을 막습니다.`,guideNote:{guide:`disclosure`,name:`disabled`,example:`disclosure-disabled`,default:`false`}},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`content-id`,type:`string | undefined`,description:`트리거가 접근성 속성으로 참조할 콘텐츠 영역의 id를 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`variant`,type:`"outline" | "plain" | undefined`,description:`컴포넌트의 시각적 강조 방식을 선택합니다.`},{name:`unmount-on-exit`,type:`boolean | undefined`,description:`접힘 전환이 끝나면 본문을 제거합니다. 다시 펼치면 본문이 새로 마운트됩니다.`,guideNote:{guide:`disclosure`,name:`unmount-on-exit`,example:`DisclosureContent`,default:`false`}},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(open: boolean) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`#default`,type:`(state: DisclosureSlotProps) => unknown`,relatedTypes:[`type:0d6ace555a6d92a7`],description:`DisclosureTrigger와 DisclosureContent를 연결합니다.`,guideNote:{guide:`disclosure`,name:`#default`,example:`disclosure-example`}}],methods:[]},"disclosure-content":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`hidden-until-found`,type:`boolean | undefined`,description:'Close with `hidden="until-found"` so find-in-page can request opening.'},{name:`force-present`,type:`boolean | undefined`,description:`현재 표시 조건과 무관하게 해당 요소를 DOM에 유지합니다.`},{name:`divided`,type:`boolean | undefined`,description:`본문 윗부분에 경계선을 표시합니다.`,guideNote:{guide:`disclosure`,name:`Content divided`,example:`disclosure-example`,default:`false`}},{name:`flush`,type:`boolean | undefined`,description:`콘텐츠 영역의 기본 안쪽 여백을 제거합니다.`},{name:`lazy-mount`,type:`boolean | undefined`,description:`첫 렌더링을 본문이 처음 펼쳐질 때까지 미룹니다.`,guideNote:{guide:`disclosure`,name:`Content lazy-mount`,example:`DisclosureContent`,default:`false`}},{name:`unmount-on-exit`,type:`boolean | undefined`,description:`이 본문에 적용할 마운트 옵션입니다. 생략하면 Disclosure의 값을 따릅니다.`,guideNote:{guide:`disclosure`,name:`Content unmount-on-exit`}},{name:`#default`,type:`(state: DisclosureContentSlotProps) => unknown`,relatedTypes:[`type:204c11393eb51dea`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"disclosure-trigger":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`variant`,type:`"ghost" | "outline" | "soft" | "solid" | undefined`,description:`컴포넌트의 시각적 강조 방식을 선택합니다.`},{name:`icon`,type:`Component | undefined`,description:`트리거의 라벨 앞에 아이콘을 표시합니다.`,guideNote:{guide:`disclosure`,name:`Trigger icon`,example:`DisclosureTrigger`}},{name:`loading`,type:`boolean | undefined`,description:`요청을 처리 중인 상태를 표시합니다.`},{name:`#default`,type:`(props: {
  open: boolean
  disabled: boolean
  readonly: boolean
}) => any`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},drawer:{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`anchor`,type:`HTMLElement | null | undefined`,description:`Positioned roots prefer this element over a rendered Anchor or Trigger.`},{name:`side`,type:`"left" | "right" | "bottom" | "top" | undefined`,description:`패널이 표시될 화면 가장자리를 지정합니다.`,guideNote:{guide:`drawer`,name:`side`}},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`open`,type:`boolean | undefined | undefined`,description:`패널이 열린 상태를 외부에 연결합니다.`,guideNote:{guide:`drawer`,name:`v-model:open`}},{name:`default-open`,type:`boolean | undefined | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`close-on-interact-outside`,type:`boolean | undefined`,description:`팝업 바깥을 조작하면 팝업을 닫습니다.`},{name:`show-close`,type:`boolean | undefined`,description:`패널 헤더에 닫기 버튼을 표시합니다.`},{name:`close-label`,type:`string | undefined`,description:`팝업을 닫는 버튼의 접근성 이름을 지정합니다.`},{name:`close-on-escape`,type:`boolean | undefined`,description:`<kbd>Escape</kbd>를 누르면 팝업을 닫습니다.`},{name:`modal`,type:`boolean | undefined`,description:`팝업이 열려 있는 동안 바깥 영역의 조작을 제한하는 모달 모드를 켭니다.`},{name:`described-by`,type:`string | null | undefined`,description:`Omit for the compound Description ID; null removes optional description association.`},{name:`initial-focus`,type:`HTMLElement | undefined`,description:`팝업이 열릴 때 먼저 포커스를 받을 요소를 지정합니다.`},{name:`auto-focus`,type:`boolean | undefined`,description:`팝업이 열릴 때 내부로 포커스를 자동으로 옮길지 지정합니다.`},{name:`restore-focus`,type:`boolean | undefined`,description:`팝업이 닫힐 때 이전 포커스로 돌아갈지 지정합니다.`},{name:`restore-focus-target`,type:`HTMLElement | null | undefined`,description:`Explicit initiating element; null uses the ordinary Trigger fallback.`},{name:`trap-focus`,type:`boolean | undefined`,description:`팝업이 열려 있는 동안 <kbd>Tab</kbd> 이동을 내부에 가둡니다.`},{name:`interact-outside-exclusions`,type:`readonly HTMLElement[] | undefined`,description:`팝업 바깥에 있어도 닫기 조건에서 제외할 요소를 지정합니다.`},{name:`presentation`,type:`"inline" | "overlay" | undefined | "overlay" | undefined`,description:`패널을 오버레이로 열지 본문 안에 배치할지 지정합니다.`},{name:`swipe-to-dismiss`,type:`boolean | undefined`,description:`패널을 화면 가장자리 방향으로 밀어 닫습니다.`,guideNote:{guide:`drawer`,name:`swipe-to-dismiss`}},{name:`swipe-threshold`,type:`number | undefined`,description:`패널을 밀어 닫는 동작을 확정하기 위한 거리 기준을 지정합니다.`},{name:`swipe-velocity-threshold`,type:`number | undefined`,description:`패널을 밀어 닫는 동작을 확정하기 위한 속도 기준을 지정합니다.`},{name:`title`,type:`string | undefined`,description:`팝업 제목에 표시할 텍스트를 지정합니다.`},{name:`description`,type:`string | undefined`,description:`사용자가 컨트롤이나 팝업의 목적을 이해할 수 있도록 추가 설명을 제공합니다.`},{name:`trigger-label`,type:`string | undefined`,description:`팝업을 여는 트리거의 접근성 이름을 지정합니다.`},{name:`trigger-icon`,type:`Component | undefined`,description:`기본 열기 버튼의 텍스트 앞에 표시할 아이콘입니다.`,guideNote:{guide:`drawer`,name:`trigger-icon`,example:`basic-example`}},{name:`panel-class`,type:`string | undefined`,description:`패널에 CSS 클래스를 적용합니다.`,guideNote:{guide:`drawer`,name:`panel-class`}},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => void`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@after-close`,eventName:`afterClose`,type:`() => void`,description:`팝업을 닫는 절차가 완료되면 호출됩니다.`},{name:`@interact-outside`,eventName:`interactOutside`,type:`InteractOutsideHandler`,description:`팝업 바깥에서 일어난 상호작용을 전달합니다.`,relatedTypes:[`type:b8131dbdc40e6e52`]},{name:`@update:open`,eventName:`update:open`,type:`(open: boolean) => void`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`controller`,type:`undefined | OverlayController<Input, Data>`,description:`열기와 닫기, 열기 전 준비 상태를 외부에서 제어할 컨트롤러를 연결합니다.`,relatedTypes:[`overlay-controller`]},{name:`#default`,type:`(
  state: PopupRootSlotProps & ({ close(): Promise<void> } & PanelReady<Data>)
) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`,`type:e190f2f5a493da06`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trigger`,type:`(
  state: PopupRootSlotProps & ({ close(): Promise<void> } & PanelReady<Data>)
) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`,`type:e190f2f5a493da06`],description:`팝업을 열거나 실행할 트리거를 직접 구성합니다.`},{name:`#body`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:"패널 본문을 구성합니다. 슬롯에서 `close`로 패널을 닫을 수 있습니다.",guideNote:{guide:`drawer`,name:`#body`}},{name:`#actions`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:"하단에 적용이나 확인 버튼을 배치합니다. 슬롯에서 `close`로 패널을 닫을 수 있습니다.",guideNote:{guide:`drawer`,name:`#actions`}},{name:`#footer-leading`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:"하단 앞쪽에 보조 상태나 동작을 배치합니다. 슬롯에서 `close`로 패널을 닫을 수 있습니다.",guideNote:{guide:`drawer`,name:`#footer-leading`}},{name:`#feedback`,type:`(state: OverlayFeedbackState) => VNodeChild`,relatedTypes:[`overlay-feedback-state`],description:`동작의 진행 결과나 오류 안내를 표시합니다.`}],methods:[{name:`requestClose`,type:`() => void`,description:`컴포넌트의 닫기 절차를 거쳐 팝업을 닫도록 요청합니다.`}]},"drawer-close":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`열린 콘텐츠를 닫습니다.`}],methods:[]},"drawer-content":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`show-close`,type:`boolean | undefined`,description:"오른쪽 위의 기본 닫기 버튼을 표시합니다. 기본값은 `true`입니다.",guideNote:{guide:`drawer`,name:`Content show-close`}},{name:`close-label`,type:`string | undefined`,description:`기본 닫기 버튼의 접근성 이름입니다.`,guideNote:{guide:`drawer`,name:`Content close-label`}},{name:`#default`,type:`() => unknown`,description:`트리거 또는 현재 값에 연결된 콘텐츠를 담습니다.`},{name:`#footer-leading`,type:`() => unknown`,description:`푸터의 시작 쪽에 보조 정보나 동작을 배치합니다.`},{name:`#actions`,type:`() => unknown`,description:`콘텐츠에 연결할 동작 버튼을 배치합니다.`}],methods:[]},"drawer-description":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`콘텐츠의 목적이나 추가 설명을 연결합니다.`}],methods:[]},"drawer-handle":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`패널을 끌어 닫는 조작 영역을 표시합니다.`}],methods:[]},"drawer-overlay":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`열린 창 뒤에서 배경과 활성 영역을 구분합니다.`}],methods:[]},"drawer-portal":{members:[{name:`to`,type:`HostPortalTarget | undefined`,description:`콘텐츠를 렌더링할 포털 대상을 지정합니다.`,relatedTypes:[`type:2de0414f434ca250`]},{name:`disabled`,type:`boolean | undefined`,description:`포털 이동을 끄고 현재 위치에 콘텐츠를 렌더링합니다.`},{name:`defer`,type:`boolean | undefined`,description:`같은 렌더링 주기에서 포털 대상이 준비된 뒤 콘텐츠를 옮깁니다.`}],methods:[]},"drawer-title":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`콘텐츠의 제목을 표시하고 접근성 이름으로 연결합니다.`}],methods:[]},"drawer-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`컨트롤을 실행하거나 콘텐츠를 여는 버튼입니다.`}],methods:[]},"type:9bf168f7fe5cc691":{declaration:`export type DOMChartDragMode = 'none' | 'pan' | 'zoom-region' | 'select'`,relatedTypes:[]},"type:5137943383604b23":{declaration:`export type DOMChartWheelMode = 'native' | 'pan' | 'zoom'`,relatedTypes:[]},"type:fb868504b712ebf3":{declaration:`export type DOMChartWheelModifier = 'none' | 'control' | 'meta' | 'alt' | 'shift'`,relatedTypes:[]},"type:9a98b94e7104868b":{declaration:`export interface DOMChartOptions<ID extends StableID = StableID> {
  readonly root: HTMLElement
  readonly canvas: HTMLCanvasElement
  readonly controller: ChartController<ID>
  readonly renderer?: ChartRendererMode | ChartRenderer
  /** Initial fallback paint; borrowed renderers must support setStyle. */
  readonly renderStyle?: ChartRenderStyle
  readonly renderPolicy?: ChartRenderPolicy
  /** Visual layer ownership for this connection. Each layer defaults to DOM. */
  readonly overlay?: DOMChartOverlayOptions
  readonly accessibilityLimit?: number
  readonly accessibilityLabel?: string
  readonly getAccessibleDatumLabel?: (id: ID, index: number) => string
  /** Initial element ID describing the cursor datum. See \`DOMChartConnection.setCursorDescription\`. */
  readonly cursorDescription?: string
  readonly onCommand?: (command: ChartCommand<ID>) => void
  readonly onProjectionChange?: (projection: ChartProjection<ID>) => void
  readonly onProjectionError?: (error: ChartError) => void
  readonly onPointerNavigationChange?: (
    navigation: DOMChartPointerNavigation<ID> | null
  ) => void
  readonly navigation?: DOMChartNavigation<ID>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:8ad467965968004b`,`type:42cecb08d963966d`,`type:96b2fb837f4c10a5`,`type:0ca92cf6f444a298`,`type:fa07d56de349f167`,`type:aa842b2e66eab4cf`,`type:3fa74029e5f5d2b0`,`type:15deb31be160b355`,`type:5feaeb4a0f55ce7b`,`type:f4bc9b15cda81cf7`,`type:8e5f4752e142f8ae`],typeSummary:`{ root, canvas, controller, renderer?, renderStyle?, renderPolicy?, overlay?, accessibilityLimit?, … }`},"type:0d6ace555a6d92a7":{declaration:`export interface DisclosureSlotProps {
  readonly open: boolean
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[]},"type:204c11393eb51dea":{declaration:`export interface DisclosureContentSlotProps extends DisclosureSlotProps {
  readonly present: boolean
}`,description:"`present` stays true through an exit transition, so content can unmount once it ends.",relatedTypes:[`type:0d6ace555a6d92a7`]},"type:5140afde6a5a2a69":{declaration:`interface DOMActionTargets {
  focusTarget?: () => HTMLElement | null | undefined
  feedbackTarget?: () => HTMLElement | null | undefined
}`,relatedTypes:[]},"type:b9b82f03ecfb556e":{declaration:`export interface DashboardMessages {
  /** Button that shows or hides the children of a linked navigation item, named by the item label. */
  readonly submenu: (label: string) => string
  /** Sidebar toggle while the sidebar is collapsed, named by the sidebar label. */
  readonly expand: (label: string) => string
  /** Sidebar toggle while the sidebar is expanded, named by the sidebar label. */
  readonly collapse: (label: string) => string
}`,relatedTypes:[]},"type:945abaf87571b292":{declaration:`export type DataTableCommand =
  | TabularCommand
  | {
      readonly type: 'request-value-commit'
      readonly cell: TabularCellAddress
      readonly value: TabularWireValue
    }`,relatedTypes:[`type:a44252367f5015bd`,`type:37bc3dc878d3f76a`,`type:6c1eb1dd88435719`]},"type:4b33cafd6f21ae04":{declaration:`export type DataGridDOMCommand = SemanticDataGridCommand | GridRevealCellCommand`,relatedTypes:[`type:c129e55265288e06`,`type:0462c9677321f954`]},"type:b779e2fe4aa67e12":{declaration:`export interface DataTableController<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
>
  extends
    VueProfileController<TabularSnapshot, DataTableEvent, SemanticDataTableCommand>,
    SourceReturn<DataTableSourceResolver<LeafCells, GroupCells>> {
  readonly [dataTableSchema]?: {
    readonly leaf: LeafCells
    readonly group: GroupCells
  }
  readonly acceptedViewState: ComputedRef<
    DataTableAcceptedViewState<LeafCells, GroupCells>
  >
  readonly columnSizes: Readonly<ShallowRef<Readonly<Record<string, number>>>>
  getProjection(): DataTableProjection
}`,relatedTypes:[`type:ac9109859120fec9`,`type:1ee07dab20fc7b3f`,`type:0b29b6aac22ae3b9`,`type:5dff2dd269bc6f84`,`type:945abaf87571b292`,`type:6a67e6f5bbfae7e7`,`type:b4dfeebd88ddb3c0`,`type:a61efe76a16a3134`,`type:36f41a8db0a973f6`],typeSummary:`{ acceptedViewState, columnSizes, getProjection() }`},"type:08b28c74837a3205":{declaration:`export interface DataTableComponents<
  LeafCells extends object,
  GroupCells extends object = LeafCells
> {
  readonly Provider: TabularComponent<
    DataTableProviderProps,
    DataTableProviderSlotProps<LeafCells, GroupCells>
  >
  readonly Root: TabularComponent<
    DataTableRootProps,
    DataTableRootSlotProps<LeafCells, GroupCells>
  >
  readonly Caption: TabularComponent<
    DataTableCaptionProps,
    DataTableCaptionSlotProps<LeafCells, GroupCells>
  >
  readonly Header: TabularComponent<
    DataTableHeaderProps,
    DataTableHeaderSlotProps<LeafCells, GroupCells>
  >
  readonly HeaderRow: TabularComponent<
    DataTableHeaderRowProps,
    DataTableHeaderRowSlotProps<LeafCells, GroupCells>
  >
  readonly ColumnHeader: TabularComponent<
    DataTableColumnHeaderProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTableColumnHeaderSlotProps<LeafCells, GroupCells>
  >
  readonly SortTrigger: TabularComponent<
    DataTableSortTriggerProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTableSortTriggerSlotProps<LeafCells, GroupCells>
  >
  readonly FilterControl: TabularComponent<
    DataTableFilterControlProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTableFilterControlSlotProps<LeafCells, GroupCells>
  >
  readonly ColumnResizeHandle: TabularComponent<
    DataTableColumnResizeHandleProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTableColumnResizeHandleSlotProps<LeafCells, GroupCells>
  >
  readonly Body: TabularBodyComponent<
    DataTableBodyProps,
    DataTableRootSlotProps<LeafCells, GroupCells>,
    DataTableBodySlotProps<LeafCells, GroupCells>
  >
  readonly Row: TabularComponent<
    DataTableRowProps,
    DataTableRowSlotProps<LeafCells, GroupCells>
  >
  readonly SelectionControl: TabularComponent<
    DataTableSelectionControlProps,
    DataTableSelectionControlSlotProps<LeafCells, GroupCells>
  >
  readonly BulkSelectionControl: TabularComponent<
    DataTableBulkSelectionControlProps,
    DataTableBulkSelectionControlSlotProps<LeafCells, GroupCells>
  >
  readonly Disclosure: TabularComponent<
    DataTableDisclosureProps,
    DataTableDisclosureSlotProps<LeafCells, GroupCells>
  >
  readonly Cell: TabularComponent<
    DataTableCellProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTableCellSlotProps<LeafCells, GroupCells>
  >
  readonly Editor: TabularComponent<
    DataTableEditorProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTableEditorSlotProps<LeafCells, GroupCells>
  >
}`,relatedTypes:`type:daba6c25b38689f4.type:7b58847590c81ee8.type:f27a25594bce9d5d.type:d97f397e25cea1ed.type:4affbead456f59d1.type:75c312727d8871fa.type:199303f7dd76ead9.type:33f66386b8e08987.type:e98052a8dc7e8245.type:abef00a8fd56ace0.type:d99c40bd38016fae.type:af330789a51f311f.type:a0a63b17a65c779b.type:298f57940dc13378.type:e390c43abe9ed959.type:ddb1b35f76a30a48.type:1b7e61df860874a8.type:5b214c1764466265.type:8303715919043e31.type:7ff5f32daddaba27.type:1d4ddbba8aba9ef9.type:f8319df2eba90fec.type:7591c25e6074a4c3.type:d52f6828cd8cc9a5.type:3f15135c96b2e1c4.type:fe310e92b2e75480.type:8e41b6d10227b3e1.type:72390ae4637682e2.type:6c72ab0b5aac4cac.type:68ac35a8c9efa28a.type:aa320d6801de7cfc.type:a84f504932ca28c2.type:1dcad3c32d0c817a.type:eb4628788fcc732c.type:4ad22332b530875c`.split(`.`),typeSummary:`{ Provider, Root, Caption, Header, HeaderRow, ColumnHeader, SortTrigger, FilterControl, … }`},"type:a36841e70fc88517":{declaration:`export interface DataGridController<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
>
  extends
    VueProfileController<
      DataGridState,
      DataGridEvent,
      SemanticDataGridCommand,
      DataGridControlledValues
    >,
    SourceReturn<DataGridSourceResolver<LeafCells, GroupCells>> {
  readonly [dataGridSchema]?: {
    readonly leaf: LeafCells
    readonly group: GroupCells
  }
  readonly acceptedViewState: ComputedRef<
    DataGridAcceptedViewState<LeafCells, GroupCells>
  >
  readonly columnSizes: Readonly<ShallowRef<Readonly<Record<string, number>>>>
  getProjection(): DataGridProjection
}`,relatedTypes:[`type:ac9109859120fec9`,`type:1ee07dab20fc7b3f`,`type:33c1382d6fedfe38`,`type:4276450b5cb4c62e`,`type:c129e55265288e06`,`type:acdb5a48aafe7777`,`type:6a67e6f5bbfae7e7`,`type:6d8ec856a7aabbfd`,`type:e2be5f618394bf83`,`type:799c83414ab5d587`],typeSummary:`{ acceptedViewState, columnSizes, getProjection() }`},"type:8222ad05a2107d56":{declaration:`export interface DataGridComponents<
  LeafCells extends object,
  GroupCells extends object = LeafCells
> {
  readonly Provider: TabularComponent<
    DataGridProviderProps,
    DataGridProviderSlotProps<LeafCells, GroupCells>
  >
  readonly Root: TabularComponent<
    DataGridRootProps,
    DataGridRootSlotProps<LeafCells, GroupCells>
  >
  readonly Header: TabularComponent<
    DataGridHeaderProps,
    DataGridHeaderSlotProps<LeafCells, GroupCells>
  >
  readonly HeaderRow: TabularComponent<
    DataGridHeaderRowProps,
    DataGridHeaderRowSlotProps<LeafCells, GroupCells>
  >
  readonly ColumnHeader: TabularComponent<
    DataGridColumnHeaderProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataGridColumnHeaderSlotProps<LeafCells, GroupCells>
  >
  readonly SortTrigger: TabularComponent<
    DataGridSortTriggerProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataGridSortTriggerSlotProps<LeafCells, GroupCells>
  >
  readonly FilterControl: TabularComponent<
    DataGridFilterControlProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataGridFilterControlSlotProps<LeafCells, GroupCells>
  >
  readonly ColumnResizeHandle: TabularComponent<
    DataGridColumnResizeHandleProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataGridColumnResizeHandleSlotProps<LeafCells, GroupCells>
  >
  readonly Body: TabularBodyComponent<
    DataGridBodyProps,
    DataGridRootSlotProps<LeafCells, GroupCells>,
    DataGridBodySlotProps<LeafCells, GroupCells>
  >
  readonly Row: TabularComponent<
    DataGridRowProps,
    DataGridRowSlotProps<LeafCells, GroupCells>
  >
  readonly RowSelectionControl: TabularComponent<
    DataGridRowSelectionControlProps,
    DataGridRowSelectionControlSlotProps<LeafCells, GroupCells>
  >
  readonly BulkSelectionControl: TabularComponent<
    DataGridBulkSelectionControlProps,
    DataGridBulkSelectionControlSlotProps<LeafCells, GroupCells>
  >
  readonly Cell: TabularComponent<
    DataGridCellProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataGridCellSlotProps<LeafCells, GroupCells>
  >
  readonly Editor: TabularComponent<
    DataGridEditorProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataGridEditorSlotProps<LeafCells, GroupCells>
  >
}`,relatedTypes:`type:daba6c25b38689f4.type:c6e9cfc6021357d1.type:2cdfb24fea3e9117.type:571421909520d884.type:7a9bb2af86dfbfcf.type:a46ea14ee40cdce3.type:07db8a72bcad9342.type:0520011fda538875.type:30ae37722531bc1a.type:cebb9daa938f1683.type:a0a63b17a65c779b.type:b8e7818503ee4d44.type:7c354895f417c769.type:2a7fdd7055aece6d.type:9f78c2601cc50660.type:9e4a718c6b607ba5.type:8c2e585c077ed6db.type:d807b17cd2236051.type:1d4ddbba8aba9ef9.type:99919341f6cda7d4.type:e120cca7f2f8ac65.type:26566d2622662623.type:f151aa43410b8a5e.type:a227a7cec14f1e9f.type:f0e0bff63e6a14b0.type:97cd1566fbe268f4.type:2c3641e906f21f79.type:369ee79ce68b2cbf.type:7d24bfca61d44f78.type:e83c09a2def9b428.type:462ff69a12e0dd34`.split(`.`),typeSummary:`{ Provider, Root, Header, HeaderRow, ColumnHeader, SortTrigger, FilterControl, ColumnResizeHandle, … }`},"type:2da76d79e71bedad":{declaration:`export interface DataTreeGridController<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
>
  extends
    VueProfileController<
      DataTreeGridState,
      DataTreeGridEvent,
      SemanticDataTreeGridCommand,
      DataTreeGridControlledValues
    >,
    SourceReturn<DataTreeGridSourceResolver<LeafCells, GroupCells>> {
  readonly [dataTreeGridSchema]?: {
    readonly leaf: LeafCells
    readonly group: GroupCells
  }
  readonly acceptedViewState: ComputedRef<
    DataTreeGridAcceptedViewState<LeafCells, GroupCells>
  >
  readonly columnSizes: Readonly<ShallowRef<Readonly<Record<string, number>>>>
  getProjection(): DataTreeGridProjection
}`,relatedTypes:[`type:ac9109859120fec9`,`type:1ee07dab20fc7b3f`,`type:a092ea9d55833d19`,`type:33add6f8037c3835`,`type:16e1b7d7ca8a201b`,`type:d37ec5bafa01eff5`,`type:6a67e6f5bbfae7e7`,`type:c303e0f61885e404`,`type:07cbebbff6e11d9f`,`type:fbbd5c71dbd87a56`],typeSummary:`{ acceptedViewState, columnSizes, getProjection() }`},"type:6382196b94f2d5cc":{declaration:`export interface DataTreeGridComponents<
  LeafCells extends object,
  GroupCells extends object = LeafCells
> {
  readonly Provider: TabularComponent<
    DataTreeGridProviderProps,
    DataTreeGridProviderSlotProps<LeafCells, GroupCells>
  >
  readonly Root: TabularComponent<
    DataTreeGridRootProps,
    DataTreeGridRootSlotProps<LeafCells, GroupCells>
  >
  readonly Header: TabularComponent<
    DataTreeGridHeaderProps,
    DataTreeGridHeaderSlotProps<LeafCells, GroupCells>
  >
  readonly HeaderRow: TabularComponent<
    DataTreeGridHeaderRowProps,
    DataTreeGridHeaderRowSlotProps<LeafCells, GroupCells>
  >
  readonly ColumnHeader: TabularComponent<
    DataTreeGridColumnHeaderProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTreeGridColumnHeaderSlotProps<LeafCells, GroupCells>
  >
  readonly SortTrigger: TabularComponent<
    DataTreeGridSortTriggerProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTreeGridSortTriggerSlotProps<LeafCells, GroupCells>
  >
  readonly FilterControl: TabularComponent<
    DataTreeGridFilterControlProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTreeGridFilterControlSlotProps<LeafCells, GroupCells>
  >
  readonly ColumnResizeHandle: TabularComponent<
    DataTreeGridColumnResizeHandleProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTreeGridColumnResizeHandleSlotProps<LeafCells, GroupCells>
  >
  readonly Body: TabularBodyComponent<
    DataTreeGridBodyProps,
    DataTreeGridRootSlotProps<LeafCells, GroupCells>,
    DataTreeGridBodySlotProps<LeafCells, GroupCells>
  >
  readonly Row: TabularComponent<
    DataTreeGridRowProps,
    DataTreeGridRowSlotProps<LeafCells, GroupCells>
  >
  readonly RowDisclosure: TabularComponent<
    DataTreeGridRowDisclosureProps,
    DataTreeGridRowDisclosureSlotProps<LeafCells, GroupCells>
  >
  readonly RowSelectionControl: TabularComponent<
    DataTreeGridRowSelectionControlProps,
    DataTreeGridRowSelectionControlSlotProps<LeafCells, GroupCells>
  >
  readonly BulkSelectionControl: TabularComponent<
    DataTreeGridBulkSelectionControlProps,
    DataTreeGridBulkSelectionControlSlotProps<LeafCells, GroupCells>
  >
  readonly Cell: TabularComponent<
    DataTreeGridCellProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTreeGridCellSlotProps<LeafCells, GroupCells>
  >
  readonly Editor: TabularComponent<
    DataTreeGridEditorProps<DataTableColumnID<LeafCells, GroupCells>>,
    DataTreeGridEditorSlotProps<LeafCells, GroupCells>
  >
}`,relatedTypes:`type:daba6c25b38689f4.type:720339de72eef1a8.type:03bf013aff333de2.type:72caaa273612632f.type:b0a88c632ce38418.type:abfb49ec41d50618.type:fa9c6df70e2851f7.type:e19d7286afc925ec.type:b001fc9f9a84a72a.type:28fcc2d649de80a6.type:a0a63b17a65c779b.type:10e80cecd359d364.type:1975c67cb1c9a591.type:dd078a6d3efd635d.type:37bd406b6a860b21.type:2f5914fe4da52a59.type:0314106fe41afbcd.type:f1414fb0a204354c.type:1d4ddbba8aba9ef9.type:231ddb4baa53069a.type:70e598afc84a27f0.type:49f648fc7f16970d.type:c2d065e734939923.type:01067528b31c8e87.type:9656d87b0a04b274.type:ef35a1aeac5cad38.type:c4f69bf4e3a2751d.type:a55278b1daec9606.type:db06acb1f7fc91d7.type:a16cbea64ca96aac.type:b43db35f9011e8c7.type:e255b62755698a79.type:530cc0837bb27c29`.split(`.`),typeSummary:`{ Provider, Root, Header, HeaderRow, ColumnHeader, SortTrigger, FilterControl, ColumnResizeHandle, … }`},"type:ac611a928c68a5b3":{declaration:`export type DataTableLeafCellsFromSource<Source extends SourceResolver> = [
  DataTableSourceCells<Source, 'leaf'>
] extends [never]
  ? TabularCellRecord
  : DataTableSourceCells<Source, 'leaf'>`,relatedTypes:[`type:a836dba4ac7d5f8f`,`type:bf540a6edbb0d15c`,`type:ac9109859120fec9`]},"type:b373decbc4af3604":{declaration:`export type DataTableGroupCellsFromSource<Source extends SourceResolver> = [
  DataTableSourceCells<Source, 'group'>
] extends [never]
  ? DataTableLeafCellsFromSource<Source>
  : DataTableSourceCells<Source, 'group'>`,relatedTypes:[`type:a836dba4ac7d5f8f`,`type:bf540a6edbb0d15c`,`type:ac611a928c68a5b3`]},"type:1104c955872f3f37":{declaration:`export interface DataTableContextValue extends Omit<
  ProfileContext<
    TabularSnapshot,
    DataTableEvent,
    SemanticDataTableCommand,
    HostConnection
  >,
  'connection' | 'idPrefix'
> {}`,relatedTypes:[`type:7ff197ad8297770e`,`type:0b29b6aac22ae3b9`,`type:5dff2dd269bc6f84`,`type:945abaf87571b292`,`type:5d0ca3d6d0576962`]},"type:ec96684b97f071ae":{declaration:`export interface DataGridContextValue extends Omit<
  ProfileContext<
    DataGridState,
    DataGridEvent,
    SemanticDataGridCommand,
    HostConnection
  >,
  'connection' | 'idPrefix'
> {}`,relatedTypes:[`type:7ff197ad8297770e`,`type:33c1382d6fedfe38`,`type:4276450b5cb4c62e`,`type:c129e55265288e06`,`type:5d0ca3d6d0576962`]},"type:edfdcfae98805144":{declaration:`export interface DataTreeGridContextValue extends Omit<
  ProfileContext<
    DataTreeGridState,
    DataTreeGridEvent,
    SemanticDataTreeGridCommand,
    HostConnection
  >,
  'connection' | 'idPrefix'
> {}`,relatedTypes:[`type:7ff197ad8297770e`,`type:a092ea9d55833d19`,`type:33add6f8037c3835`,`type:16e1b7d7ca8a201b`,`type:5d0ca3d6d0576962`]},"type:d2cc295359a90884":{declaration:`export type DataTreeGridDOMCommand =
  SemanticDataTreeGridCommand | GridRevealCellCommand | GridRevealRowCommand`,relatedTypes:[`type:16e1b7d7ca8a201b`,`type:0462c9677321f954`,`type:1b7a6e38853a8601`]},"type:dc6f293f90090b59":{declaration:`type DisplayPart =
  'yearMonth' | 'year' | 'month' | 'day' | 'weekday' | 'date' | 'dateTime'`,relatedTypes:[]},"type:c6de0b38e9e6f230":{declaration:`export interface DateFieldFormatOptions {
  readonly order: readonly [DateSegment, DateSegment, DateSegment]
  readonly literals?: readonly [string, string, string, string]
  readonly digits?: readonly [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string
  ]
}`,relatedTypes:[`type:f7e9efb435454e71`],typeSummary:`{ order, literals?, digits? }`},"type:beb7b2e692cc81c8":{declaration:`export interface DateTimeFieldFormatOptions {
  readonly date: DateFieldFormat
  readonly time: TimeFieldFormat
  readonly order?: readonly ['date', 'time'] | readonly ['time', 'date']
  readonly separator?: string
}`,relatedTypes:[`type:8c322257b11c7305`,`time-field-format`]},"type:8c322257b11c7305":{declaration:`export interface DateFieldFormat {
  readonly [dateFieldFormatBrand]: true
  readonly order: DateFieldFormatOptions['order']
  readonly literals: NonNullable<DateFieldFormatOptions['literals']>
  readonly digits: NonNullable<DateFieldFormatOptions['digits']>
}`,relatedTypes:[`type:c6de0b38e9e6f230`],typeSummary:`{ order, literals, digits }`},"type:e289de5a19102f82":{declaration:`export interface DateRange {
  readonly start: DateValue
  readonly end: DateValue
}`,relatedTypes:[`date-value`]},"type:3d9ee4130020a470":{declaration:`export type DateFieldGranularity = 'day' | 'month' | 'year'`,relatedTypes:[]},"type:0b44cb5fca317d9d":{declaration:`export type DecimalRounding = 'half-even' | 'half-up' | 'toward-zero'`,relatedTypes:[]},"type:5795e16e648c7914":{declaration:`type Definitions = typeof definitions`,relatedTypes:[]},"type:f27a25594bce9d5d":{declaration:`export type DataTableProviderSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTableRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`]},"type:e70d21f9f6c2ce0e":{declaration:`export type DataTableCommandHandler = (command: DataTableCommand) => void`,relatedTypes:[`type:58858b7bd9eee6bb`]},"type:a13b9aac42e4aa0a":{declaration:`export type DataTableErrorHandler = (error: DataTableError) => void`,relatedTypes:[`type:2d3e8ccc4c16e245`]},"type:4affbead456f59d1":{declaration:`export interface DataTableRootSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> {
  readonly acceptedViewState: DataTableAcceptedViewState<LeafCells, GroupCells>
  readonly requestState: DataTableRequestState
  readonly query: DataTableQuery
  readonly rowSelection: DataTableRowSelection
  readonly columnState: DataTableColumnState
  readonly accessState: DataTableAccessState
  readonly expansion: readonly DataTableGroupID[]
  readonly rows: readonly DataTableViewRow<LeafCells, GroupCells>[]
}`,relatedTypes:[`type:ac9109859120fec9`,`type:a61efe76a16a3134`,`type:9e19a1bb8b75697c`,`type:93fcb7e5b76c57f5`,`type:4dea590ccd850536`,`type:1ad6427216ae4399`,`type:fd32314e408df3de`,`type:6110ed26cca18bce`,`type:d48088730430a4b8`],typeSummary:`{ acceptedViewState, requestState, query, rowSelection, columnState, accessState, expansion, rows }`},"type:199303f7dd76ead9":{declaration:`export type DataTableCaptionSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTableRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`]},"type:e98052a8dc7e8245":{declaration:`export type DataTableHeaderSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTableRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`]},"type:d99c40bd38016fae":{declaration:`export type DataTableHeaderRowSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTableRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`]},"type:a0a63b17a65c779b":{declaration:`export type DataTableColumnID<
  LeafCells extends object,
  GroupCells extends object = LeafCells
> = DataTableFieldPath<LeafCells> | DataTableFieldPath<GroupCells>`,relatedTypes:[`type:b3203294cc155642`]},"type:298f57940dc13378":{declaration:`export type DataTableColumnHeaderSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTableRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`]},"type:ddb1b35f76a30a48":{declaration:`export type DataTableSortTriggerSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTableRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`]},"type:5b214c1764466265":{declaration:`export type DataTableFilterControlSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTableRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`]},"type:7ff5f32daddaba27":{declaration:`export type DataTableColumnResizeHandleSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTableRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`]},"type:7591c25e6074a4c3":{declaration:`export interface DataTableBodySlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> extends DataTableRootSlotProps<LeafCells, GroupCells> {
  readonly row: DataTableViewRow<LeafCells, GroupCells>
  readonly rowIndex: number
  readonly isGroup: boolean
}`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`,`type:d48088730430a4b8`]},"type:3f15135c96b2e1c4":{declaration:`export type DataTableRowSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTableRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`]},"type:8e41b6d10227b3e1":{declaration:`export type DataTableSelectionControlSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTablePartSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:c23217ee080ee3bf`]},"type:6c72ab0b5aac4cac":{declaration:`export type DataTableBulkSelectionControlSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTableRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`]},"type:aa320d6801de7cfc":{declaration:`export type DataTableDisclosureSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTablePartSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:c23217ee080ee3bf`]},"type:1dcad3c32d0c817a":{declaration:`export type DataTableCellSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTablePartSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:c23217ee080ee3bf`]},"type:4ad22332b530875c":{declaration:`export type DataTableEditorSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTablePartSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:c23217ee080ee3bf`]},"type:2cdfb24fea3e9117":{declaration:`export type DataGridProviderSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:7a9bb2af86dfbfcf`]},"type:712d75b72b7d0743":{declaration:`export type DataGridCommandHandler = (command: DataGridCommand) => void`,relatedTypes:[`type:345d90ead40fbf77`]},"type:dcc327d1c188f97b":{declaration:`export type DataGridErrorHandler = (error: DataGridError) => void`,relatedTypes:[`type:27dc50edde26e4d9`]},"type:7a9bb2af86dfbfcf":{declaration:`export interface DataGridRootSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> {
  readonly acceptedViewState: DataGridAcceptedViewState<LeafCells, GroupCells>
  readonly requestState: DataGridRequestState
  readonly query: DataGridQuery
  readonly rowSelection: DataGridRowSelection
  readonly columnState: DataGridColumnState
  readonly accessState: DataGridAccessState
  readonly cursor: DataGridCursorState
  readonly editState: DataGridEditState
  readonly rows: readonly DataGridViewRow<LeafCells, GroupCells>[]
}`,relatedTypes:[`type:ac9109859120fec9`,`type:e2be5f618394bf83`,`type:5fd652364d23cbed`,`type:92c6ee9f118b95f6`,`type:e3389deab22aa1b8`,`type:1397dd7e572506a6`,`type:8bd0af023041f9cf`,`type:e864c43e45c167c0`,`type:2db37c917ce3a6e3`,`type:4cc17f9ecb66ab49`],typeSummary:`{ acceptedViewState, requestState, query, rowSelection, columnState, accessState, cursor, editState, … }`},"type:07db8a72bcad9342":{declaration:`export type DataGridHeaderSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:7a9bb2af86dfbfcf`]},"type:30ae37722531bc1a":{declaration:`export type DataGridHeaderRowSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:7a9bb2af86dfbfcf`]},"type:b8e7818503ee4d44":{declaration:`export type DataGridColumnHeaderSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:7a9bb2af86dfbfcf`]},"type:2a7fdd7055aece6d":{declaration:`export type DataGridSortTriggerSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:7a9bb2af86dfbfcf`]},"type:9e4a718c6b607ba5":{declaration:`export type DataGridFilterControlSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:7a9bb2af86dfbfcf`]},"type:d807b17cd2236051":{declaration:`export type DataGridColumnResizeHandleSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:7a9bb2af86dfbfcf`]},"type:e120cca7f2f8ac65":{declaration:`export interface DataGridBodySlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> extends DataGridRootSlotProps<LeafCells, GroupCells> {
  readonly row: DataGridViewRow<LeafCells, GroupCells>
  readonly rowIndex: number
  readonly isGroup: boolean
}`,relatedTypes:[`type:ac9109859120fec9`,`type:7a9bb2af86dfbfcf`,`type:4cc17f9ecb66ab49`]},"type:f151aa43410b8a5e":{declaration:`export type DataGridRowSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:7a9bb2af86dfbfcf`]},"type:f0e0bff63e6a14b0":{declaration:`export type DataGridRowSelectionControlSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridPartSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:71bdef52bec2934e`]},"type:2c3641e906f21f79":{declaration:`export type DataGridBulkSelectionControlSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:7a9bb2af86dfbfcf`]},"type:7d24bfca61d44f78":{declaration:`export type DataGridCellSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridPartSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:71bdef52bec2934e`]},"type:462ff69a12e0dd34":{declaration:`export type DataGridEditorSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataGridPartSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:71bdef52bec2934e`]},"type:03bf013aff333de2":{declaration:`export type DataTreeGridProviderSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:b0a88c632ce38418`]},"type:c65b696dfc31c265":{declaration:`export type DataTreeGridCommandHandler = (command: DataTreeGridCommand) => void`,relatedTypes:[`data-tree-grid-command`]},"type:0cc28f26ac0834bb":{declaration:`export type DataTreeGridErrorHandler = (error: DataTreeGridError) => void`,relatedTypes:[`type:5b76c336cc67f418`]},"type:b0a88c632ce38418":{declaration:`export interface DataTreeGridRootSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> {
  readonly acceptedViewState: DataTreeGridAcceptedViewState<LeafCells, GroupCells>
  readonly requestState: DataTreeGridRequestState
  readonly query: DataTreeGridQuery
  readonly rowSelection: DataTreeGridRowSelection
  readonly columnState: DataTreeGridColumnState
  readonly accessState: DataTreeGridAccessState
  readonly expansion: readonly DataTreeGridGroupID[]
  readonly cursor: DataTreeGridCursorState
  readonly editState: DataTreeGridEditState
  readonly rows: readonly DataTreeGridViewRow<LeafCells, GroupCells>[]
}`,relatedTypes:[`type:ac9109859120fec9`,`type:07cbebbff6e11d9f`,`type:54a0ceb014a75415`,`type:54db70f8d31351fb`,`type:357cd2b1fa668030`,`type:d2ad40a16fd640ca`,`type:7f2fa007fcb0ecae`,`type:55a72f289dc656b8`,`type:2315c3b0cbe9051e`,`type:0a6a0a3ca4c69735`,`type:70789aeb0ef38400`],typeSummary:`{ acceptedViewState, requestState, query, rowSelection, columnState, accessState, expansion, cursor, … }`},"type:fa9c6df70e2851f7":{declaration:`export type DataTreeGridHeaderSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:b0a88c632ce38418`]},"type:b001fc9f9a84a72a":{declaration:`export type DataTreeGridHeaderRowSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:b0a88c632ce38418`]},"type:10e80cecd359d364":{declaration:`export type DataTreeGridColumnHeaderSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:b0a88c632ce38418`]},"type:dd078a6d3efd635d":{declaration:`export type DataTreeGridSortTriggerSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:b0a88c632ce38418`]},"type:2f5914fe4da52a59":{declaration:`export type DataTreeGridFilterControlSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:b0a88c632ce38418`]},"type:f1414fb0a204354c":{declaration:`export type DataTreeGridColumnResizeHandleSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:b0a88c632ce38418`]},"type:70e598afc84a27f0":{declaration:`export interface DataTreeGridBodySlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> extends DataTreeGridRootSlotProps<LeafCells, GroupCells> {
  readonly row: DataTreeGridViewRow<LeafCells, GroupCells>
  readonly rowIndex: number
  readonly isGroup: boolean
}`,relatedTypes:[`type:ac9109859120fec9`,`type:b0a88c632ce38418`,`type:70789aeb0ef38400`]},"type:c2d065e734939923":{declaration:`export type DataTreeGridRowSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:b0a88c632ce38418`]},"type:9656d87b0a04b274":{declaration:`export type DataTreeGridRowDisclosureSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridPartSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:f8d04b457e5178a0`]},"type:c4f69bf4e3a2751d":{declaration:`export type DataTreeGridRowSelectionControlSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridPartSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:f8d04b457e5178a0`]},"type:db06acb1f7fc91d7":{declaration:`export type DataTreeGridBulkSelectionControlSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridRootSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:b0a88c632ce38418`]},"type:b43db35f9011e8c7":{declaration:`export type DataTreeGridCellSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridPartSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:f8d04b457e5178a0`]},"type:530cc0837bb27c29":{declaration:`export type DataTreeGridEditorSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = DataTreeGridPartSlotProps<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:f8d04b457e5178a0`]},"type:1b37e372eccef21b":{declaration:`export interface DOMChartConnection<ID extends StableID = StableID> {
  readonly controller: ChartController<ID>
  getViewport(): ChartViewport
  getProjection(): ChartProjection<ID> | null
  getPointerNavigation(): DOMChartPointerNavigation<ID> | null
  getRendererDiagnostics(): ChartRendererDiagnostics | null
  getLifecycleDiagnostics(): DOMChartLifecycleDiagnostics
  setAccessibilityLabel(label?: string): void
  /** Repaints the retained projection without querying or measuring. */
  setRenderStyle(style: ChartRenderStyle): Result<boolean>
  setNavigation(navigation?: DOMChartNavigation<ID>): Result<void>
  /**
   * Add an element ID, such as a tooltip showing the cursor datum, to the descriptions of the
   * chart root and the current datum option. The description follows the cursor; omit the ID to remove it.
   */
  setCursorDescription(elementID?: string): Result<void>
  refresh(): void
  flush(): void
  disconnect(): void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:8ad467965968004b`,`type:6db78cc1926a98b1`,`type:15deb31be160b355`,`type:f4bc9b15cda81cf7`,`type:f0c294ea7d6d1c88`,`type:925e0ab3a0316d78`,`type:0ca92cf6f444a298`,`type:d92f39c85a24b151`,`type:8e5f4752e142f8ae`],typeSummary:`{ controller, getViewport(), getProjection(), getPointerNavigation(), getRendererDiagnostics(), getLifecycleDiagnostics(), setAccessibilityLabel(), setRenderStyle(), … }`},"type:aa842b2e66eab4cf":{declaration:`export interface DOMChartOverlayOptions {
  readonly axes?: 'dom' | 'renderer'
  readonly grid?: 'dom' | 'renderer'
  readonly legend?: 'dom' | 'renderer'
}`,relatedTypes:[]},"type:f4bc9b15cda81cf7":{declaration:`export interface DOMChartPointerNavigation<ID extends StableID = StableID> {
  readonly mode: Exclude<DOMChartDragMode, 'none'> | 'pinch'
  readonly axes: readonly ID[]
  /**
   * Pending rectangle of a \`select\` or \`zoom-region\` drag in viewport coordinates, clamped to the
   * plot. It spans the whole plot along an orientation without a dragged axis, and is republished as the pointer moves.
   */
  readonly region?: DOMChartPointerRegion
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:9bf168f7fe5cc691`,`type:f58e7a822c0b8e85`]},"type:8e5f4752e142f8ae":{declaration:`export interface DOMChartNavigation<ID extends StableID = StableID> {
  readonly axes?: readonly ID[]
  readonly drag?: DOMChartDragMode
  readonly wheel?: DOMChartWheelMode
  readonly wheelModifier?: DOMChartWheelModifier
  readonly pinch?: boolean
  readonly keyboard?: boolean
  readonly controlAlternative?: 'built-in' | 'external'
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:9bf168f7fe5cc691`,`type:5137943383604b23`,`type:fb868504b712ebf3`]},"type:7252064368012d86":{declaration:`export interface DOMLayerPresentationSnapshot {
  /** Revision at which this generation's phase or rank last changed. */
  readonly revision: number
  readonly generation: number
  readonly phase: 'active' | 'exiting' | 'closed'
  readonly order: number | null
  /** Filtered document-wide hosted paint rank; absent for headless generations. */
  readonly hostOrder?: number
}`,relatedTypes:[]},"type:c129e55265288e06":{declaration:`export type DataGridCommand = GridProfileCommand`,relatedTypes:[`type:e2fa683199a76992`]},"type:5dff2dd269bc6f84":{declaration:`export type DataTableEvent =
  | {
      readonly type: 'set-query'
      readonly query: TabularQuery
    }
  | {
      readonly type: 'set-row-selection'
      readonly selection: TabularRowSelection
    }
  | {
      readonly type: 'toggle-row-selection'
      readonly rowID: TabularRowID
    }
  | {
      readonly type: 'set-row-selection-range'
      readonly anchorRowID: TabularRowID
      readonly rowID: TabularRowID
      readonly selected: boolean
    }
  | {
      readonly type: 'select-all-matching'
    }
  | {
      readonly type: 'request-group-leaf-selection'
      readonly groupID: TabularGroupID
      readonly aggregate?: TabularGroupSelectionAggregate
    }
  | GroupSelectionEvent
  | {
      readonly type: 'set-column-state'
      readonly columnState: TabularColumnState
    }
  | {
      readonly type: 'set-access'
      readonly accessState: TabularAccessState
    }
  | {
      readonly type: 'set-expansion'
      readonly expansion: readonly TabularGroupID[]
    }
  | {
      readonly type: 'request-value-commit'
      readonly cell: TabularCellAddress
      readonly value: TabularWireValue
    }
  | {
      readonly type: 'request-view'
    }
  | {
      readonly type: 'replace-source'
    }
  | {
      readonly type: 'reset'
    }`,relatedTypes:[`type:92e5a903b83ae45d`,`tabular-row-selection`,`type:9a43641e8202c666`,`type:014b91a6a62a2652`,`tabular-group-selection-aggregate`,`type:e46b00f5b847e23b`,`type:62117f226cc816a2`,`type:c9daf44d3ee07fde`,`type:37bc3dc878d3f76a`,`type:6c1eb1dd88435719`],typeSummary:`{ type: 'set-query', query } | { type: 'set-row-selection', selection } | { type: 'toggle-row-selection', rowID } | { type: 'set-row-selection-range', anchorRowID, rowID, selected } | …`},"type:b4dfeebd88ddb3c0":{declaration:`export type DataTableSourceResolver<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = (
  request: TabularRequest,
  context: {
    readonly signal: AbortSignal
  }
) =>
  | DataTableViewResponse<LeafCells, GroupCells>
  | Promise<DataTableViewResponse<LeafCells, GroupCells>>`,relatedTypes:[`type:ac9109859120fec9`,`type:66b05d5b1f74657e`,`type:45e3660dccf02582`],typeSummary:`(request: TabularRequest, context: { readonly signal: AbortSignal; }) => DataTableViewResponse<LeafCells, GroupCells> | Promise<DataTableViewResponse<LeafCells, GroupCells>>`},"type:a61efe76a16a3134":{declaration:`export type DataTableAcceptedViewState<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = TabularAcceptedViewState<DataTableViewRow<LeafCells, GroupCells>>`,relatedTypes:[`type:ac9109859120fec9`,`type:99ec446c2750c26c`,`type:d48088730430a4b8`]},"type:36f41a8db0a973f6":{declaration:`export interface DataTableProjection {
  readonly generation: number
  readonly rows: readonly TabularRow[]
  readonly columns: {
    readonly start: readonly string[]
    readonly center: readonly string[]
    readonly end: readonly string[]
  }
  readonly rowSelection: TabularRowSelection
  readonly expansion: readonly TabularGroupID[]
}`,relatedTypes:[`type:58f5354b9816ee79`,`tabular-row-selection`,`type:014b91a6a62a2652`],typeSummary:`{ generation, rows, columns, rowSelection, expansion }`},"type:7b58847590c81ee8":{declaration:`export interface DataTableProviderProps {}`,relatedTypes:[]},"type:d97f397e25cea1ed":{declaration:`export interface DataTableRootProps {
  readonly onCommand?: DataTableCommandHandler
  readonly onError?: DataTableErrorHandler
  readonly as?: PrimitiveAs
  readonly asChild?: boolean
}`,relatedTypes:[`type:e70d21f9f6c2ce0e`,`type:a13b9aac42e4aa0a`,`type:8933574f9c5ef02f`]},"type:75c312727d8871fa":{declaration:`export type DataTableCaptionProps = DataTablePartProps`,relatedTypes:[`type:c15793f033026033`]},"type:33f66386b8e08987":{declaration:`export type DataTableHeaderProps = DataTablePartProps`,relatedTypes:[`type:c15793f033026033`]},"type:abef00a8fd56ace0":{declaration:`export type DataTableHeaderRowProps = DataTablePartProps`,relatedTypes:[`type:c15793f033026033`]},"type:af330789a51f311f":{declaration:`export type DataTableColumnHeaderProps<Column extends string = string> =
  DataTablePartProps &
    (
      | {
          readonly column: Column
          readonly header?: never
        }
      | {
          readonly header: TabularHeaderNodeID
          readonly column?: never
        }
    )`,relatedTypes:[`type:c15793f033026033`,`type:8de03ed497922000`],typeSummary:`DataTablePartProps & ({ column, header? } | { header, column? })`},"type:e390c43abe9ed959":{declaration:`export interface DataTableSortTriggerProps<
  Column extends string = string
> extends DataTablePartProps {
  readonly column: Column
  readonly comparator?: string
}`,relatedTypes:[`type:c15793f033026033`]},"type:1b7e61df860874a8":{declaration:`export type DataTableFilterControlProps<Column extends string = string> =
  DataTablePartProps &
    (
      | {
          readonly scope: 'global'
          readonly id: string
          readonly predicate: string
        }
      | {
          readonly scope: 'column'
          readonly column: Column
          readonly id: string
          readonly predicate: string
        }
    )`,relatedTypes:[`type:c15793f033026033`],typeSummary:`DataTablePartProps & ({ scope: 'global', id, predicate } | { scope: 'column', column, id, predicate })`},"type:8303715919043e31":{declaration:`export interface DataTableColumnResizeHandleProps<
  Column extends string = string
> extends DataTablePartProps {
  readonly column: Column
  readonly minSize?: number
  readonly maxSize?: number
}`,relatedTypes:[`type:c15793f033026033`]},"type:f8319df2eba90fec":{declaration:`export interface DataTableBodyProps
  extends DataTablePartProps, TabularAutomaticBodyProps {}`,relatedTypes:[`type:c15793f033026033`,`type:fbff3b76a461b7cb`]},"type:d52f6828cd8cc9a5":{declaration:`export interface DataTableRowProps extends DataTablePartProps {
  readonly rowID: DataTableRowID | DataTableGroupID
}`,relatedTypes:[`type:c15793f033026033`,`type:7b4edc5929c8ca0b`,`type:6110ed26cca18bce`]},"type:fe310e92b2e75480":{declaration:`export interface DataTableSelectionControlProps extends DataTablePartProps {
  readonly rowID?: DataTableRowID
  readonly disabled?: boolean
}`,relatedTypes:[`type:c15793f033026033`,`type:7b4edc5929c8ca0b`]},"type:72390ae4637682e2":{declaration:`export interface DataTableBulkSelectionControlProps extends DataTablePartProps {
  readonly target:
    | {
        readonly kind: 'all-matching'
      }
    | {
        readonly kind: 'group-leaves'
        readonly groupID: DataTableGroupID
      }
  readonly disabled?: boolean
  readonly groupSelection?:
    import('@sectile/tabular/data-table').TabularGroupSelectionAggregate | null
}`,relatedTypes:[`type:c15793f033026033`,`type:6110ed26cca18bce`,`tabular-group-selection-aggregate`],typeSummary:`{ target, disabled?, groupSelection? }`},"type:68ac35a8c9efa28a":{declaration:`export interface DataTableDisclosureProps extends DataTablePartProps {
  readonly rowID?: DataTableGroupID
  readonly disabled?: boolean
}`,relatedTypes:[`type:c15793f033026033`,`type:6110ed26cca18bce`]},"type:a84f504932ca28c2":{declaration:`export interface DataTableCellProps<
  Column extends string = string
> extends DataTablePartProps {
  readonly rowID?: DataTableRowID | DataTableGroupID
  readonly column: Column
}`,relatedTypes:[`type:c15793f033026033`,`type:7b4edc5929c8ca0b`,`type:6110ed26cca18bce`]},"type:eb4628788fcc732c":{declaration:`export interface DataTableEditorProps<
  Column extends string = string
> extends DataTableCellProps<Column> {
  readonly parseValue?: (value: string) => TabularResult<TabularWireValue>
  readonly commitOnChange?: boolean
}`,relatedTypes:[`type:a84f504932ca28c2`,`type:626118aec8a27fb2`,`type:6c1eb1dd88435719`]},"type:33c1382d6fedfe38":{declaration:`export type DataGridState = GridProfileState`,relatedTypes:[`type:0534cd464811d2f2`]},"type:4276450b5cb4c62e":{declaration:`export type DataGridEvent = GridProfileEvent`,relatedTypes:[`type:41687d7b2858010f`]},"type:acdb5a48aafe7777":{declaration:`export type DataGridControlledValues = GridProfileControlledValues`,relatedTypes:[`type:4301c0ddacf6feb0`]},"type:6d8ec856a7aabbfd":{declaration:`export type DataGridSourceResolver<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = (
  request: TabularRequest,
  context: {
    readonly signal: AbortSignal
  }
) =>
  | DataGridViewResponse<LeafCells, GroupCells>
  | Promise<DataGridViewResponse<LeafCells, GroupCells>>`,relatedTypes:[`type:ac9109859120fec9`,`type:66b05d5b1f74657e`,`type:5d46460a2f44462e`],typeSummary:`(request: TabularRequest, context: { readonly signal: AbortSignal; }) => DataGridViewResponse<LeafCells, GroupCells> | Promise<DataGridViewResponse<LeafCells, GroupCells>>`},"type:e2be5f618394bf83":{declaration:`export type DataGridAcceptedViewState<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = TabularAcceptedViewState<DataGridViewRow<LeafCells, GroupCells>>`,relatedTypes:[`type:ac9109859120fec9`,`type:99ec446c2750c26c`,`type:4cc17f9ecb66ab49`]},"type:799c83414ab5d587":{declaration:`export type DataGridProjection = GridProfileProjection`,relatedTypes:[`type:a445b8df7d26364c`]},"type:c6e9cfc6021357d1":{declaration:`export interface DataGridProviderProps {}`,relatedTypes:[]},"type:571421909520d884":{declaration:`export interface DataGridRootProps {
  readonly onCommand?: DataGridCommandHandler
  readonly onError?: DataGridErrorHandler
  readonly as?: PrimitiveAs
  readonly asChild?: boolean
}`,relatedTypes:[`type:712d75b72b7d0743`,`type:dcc327d1c188f97b`,`type:8933574f9c5ef02f`]},"type:a46ea14ee40cdce3":{declaration:`export type DataGridHeaderProps = DataGridPartProps`,relatedTypes:[`type:9d44a73ec23dccf4`]},"type:0520011fda538875":{declaration:`export type DataGridHeaderRowProps = DataGridPartProps`,relatedTypes:[`type:9d44a73ec23dccf4`]},"type:cebb9daa938f1683":{declaration:`export type DataGridColumnHeaderProps<Column extends string = string> =
  DataGridPartProps &
    (
      | {
          readonly column: Column
          readonly header?: never
        }
      | {
          readonly header: TabularHeaderNodeID
          readonly column?: never
        }
    )`,relatedTypes:[`type:9d44a73ec23dccf4`,`type:8de03ed497922000`],typeSummary:`DataGridPartProps & ({ column, header? } | { header, column? })`},"type:7c354895f417c769":{declaration:`export interface DataGridSortTriggerProps<
  Column extends string = string
> extends DataGridPartProps {
  readonly column: Column
  readonly comparator?: string
}`,relatedTypes:[`type:9d44a73ec23dccf4`]},"type:9f78c2601cc50660":{declaration:`export type DataGridFilterControlProps<Column extends string = string> =
  DataGridPartProps &
    (
      | {
          readonly scope: 'global'
          readonly id: string
          readonly predicate: string
        }
      | {
          readonly scope: 'column'
          readonly column: Column
          readonly id: string
          readonly predicate: string
        }
    )`,relatedTypes:[`type:9d44a73ec23dccf4`],typeSummary:`DataGridPartProps & ({ scope: 'global', id, predicate } | { scope: 'column', column, id, predicate })`},"type:8c2e585c077ed6db":{declaration:`export interface DataGridColumnResizeHandleProps<
  Column extends string = string
> extends DataGridPartProps {
  readonly column: Column
  readonly minSize?: number
  readonly maxSize?: number
}`,relatedTypes:[`type:9d44a73ec23dccf4`]},"type:99919341f6cda7d4":{declaration:`export interface DataGridBodyProps
  extends DataGridPartProps, TabularAutomaticBodyProps {}`,relatedTypes:[`type:9d44a73ec23dccf4`,`type:fbff3b76a461b7cb`]},"type:26566d2622662623":{declaration:`export interface DataGridRowProps extends DataGridPartProps {
  readonly rowID: DataGridRowID
}`,relatedTypes:[`type:9d44a73ec23dccf4`,`type:e84faf1dba86fe70`]},"type:a227a7cec14f1e9f":{declaration:`export interface DataGridRowSelectionControlProps extends DataGridPartProps {
  readonly rowID?: DataGridRowID
  readonly disabled?: boolean
}`,relatedTypes:[`type:9d44a73ec23dccf4`,`type:e84faf1dba86fe70`]},"type:97cd1566fbe268f4":{declaration:`export interface DataGridBulkSelectionControlProps extends DataGridPartProps {
  readonly target:
    | {
        readonly kind: 'all-matching'
      }
    | {
        readonly kind: 'group-leaves'
        readonly groupID: DataGridGroupID
      }
  readonly disabled?: boolean
  readonly groupSelection?:
    import('@sectile/tabular').TabularGroupSelectionAggregate | null
}`,relatedTypes:[`type:9d44a73ec23dccf4`,`type:461629274bf9b184`,`tabular-group-selection-aggregate`],typeSummary:`{ target, disabled?, groupSelection? }`},"type:369ee79ce68b2cbf":{declaration:`export interface DataGridCellProps<
  Column extends string = string
> extends DataGridPartProps {
  readonly rowID?: DataGridRowID
  readonly column: Column
}`,relatedTypes:[`type:9d44a73ec23dccf4`,`type:e84faf1dba86fe70`]},"type:e83c09a2def9b428":{declaration:`export interface DataGridEditorProps<
  Column extends string = string
> extends DataGridCellProps<Column> {
  readonly parseValue?: (value: string) => TabularResult<TabularWireValue>
  readonly commitOnChange?: boolean /** Cancel the edit when focus leaves the editor for anything other than another cell. */
  readonly cancelOnBlur?: boolean
}`,relatedTypes:[`type:369ee79ce68b2cbf`,`type:626118aec8a27fb2`,`type:6c1eb1dd88435719`]},"type:a092ea9d55833d19":{declaration:`export type DataTreeGridState = GridProfileState`,relatedTypes:[`type:0534cd464811d2f2`]},"type:33add6f8037c3835":{declaration:`export type DataTreeGridEvent = GridProfileEvent`,relatedTypes:[`type:41687d7b2858010f`]},"type:16e1b7d7ca8a201b":{declaration:`export type DataTreeGridCommand = GridProfileCommand`,relatedTypes:[`type:e2fa683199a76992`]},"type:d37ec5bafa01eff5":{declaration:`export type DataTreeGridControlledValues = GridProfileControlledValues`,relatedTypes:[`type:4301c0ddacf6feb0`]},"type:c303e0f61885e404":{declaration:`export type DataTreeGridSourceResolver<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = (
  request: TabularRequest,
  context: {
    readonly signal: AbortSignal
  }
) =>
  | DataTreeGridViewResponse<LeafCells, GroupCells>
  | Promise<DataTreeGridViewResponse<LeafCells, GroupCells>>`,relatedTypes:[`type:ac9109859120fec9`,`type:66b05d5b1f74657e`,`type:e65a91a34ad83087`],typeSummary:`(request: TabularRequest, context: { readonly signal: AbortSignal; }) => DataTreeGridViewResponse<LeafCells, GroupCells> | Promise<DataTreeGridViewResponse<LeafCells, GroupCells>>`},"type:07cbebbff6e11d9f":{declaration:`export type DataTreeGridAcceptedViewState<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = TabularAcceptedViewState<DataTreeGridViewRow<LeafCells, GroupCells>>`,relatedTypes:[`type:ac9109859120fec9`,`type:99ec446c2750c26c`,`type:70789aeb0ef38400`]},"type:fbbd5c71dbd87a56":{declaration:`export type DataTreeGridProjection = GridProfileProjection`,relatedTypes:[`type:a445b8df7d26364c`]},"type:720339de72eef1a8":{declaration:`export interface DataTreeGridProviderProps {}`,relatedTypes:[]},"type:72caaa273612632f":{declaration:`export interface DataTreeGridRootProps {
  readonly onCommand?: DataTreeGridCommandHandler
  readonly onError?: DataTreeGridErrorHandler
  readonly as?: PrimitiveAs
  readonly asChild?: boolean
}`,relatedTypes:[`type:c65b696dfc31c265`,`type:0cc28f26ac0834bb`,`type:8933574f9c5ef02f`]},"type:abfb49ec41d50618":{declaration:`export type DataTreeGridHeaderProps = DataTreeGridPartProps`,relatedTypes:[`type:462a3bee7cbc9bd3`]},"type:e19d7286afc925ec":{declaration:`export type DataTreeGridHeaderRowProps = DataTreeGridPartProps`,relatedTypes:[`type:462a3bee7cbc9bd3`]},"type:28fcc2d649de80a6":{declaration:`export type DataTreeGridColumnHeaderProps<Column extends string = string> =
  DataTreeGridPartProps &
    (
      | {
          readonly column: Column
          readonly header?: never
        }
      | {
          readonly header: TabularHeaderNodeID
          readonly column?: never
        }
    )`,relatedTypes:[`type:462a3bee7cbc9bd3`,`type:8de03ed497922000`],typeSummary:`DataTreeGridPartProps & ({ column, header? } | { header, column? })`},"type:1975c67cb1c9a591":{declaration:`export interface DataTreeGridSortTriggerProps<
  Column extends string = string
> extends DataTreeGridPartProps {
  readonly column: Column
  readonly comparator?: string
}`,relatedTypes:[`type:462a3bee7cbc9bd3`]},"type:37bd406b6a860b21":{declaration:`export type DataTreeGridFilterControlProps<Column extends string = string> =
  DataTreeGridPartProps &
    (
      | {
          readonly scope: 'global'
          readonly id: string
          readonly predicate: string
        }
      | {
          readonly scope: 'column'
          readonly column: Column
          readonly id: string
          readonly predicate: string
        }
    )`,relatedTypes:[`type:462a3bee7cbc9bd3`],typeSummary:`DataTreeGridPartProps & ({ scope: 'global', id, predicate } | { scope: 'column', column, id, predicate })`},"type:0314106fe41afbcd":{declaration:`export interface DataTreeGridColumnResizeHandleProps<
  Column extends string = string
> extends DataTreeGridPartProps {
  readonly column: Column
  readonly minSize?: number
  readonly maxSize?: number
}`,relatedTypes:[`type:462a3bee7cbc9bd3`]},"type:231ddb4baa53069a":{declaration:`export interface DataTreeGridBodyProps
  extends DataTreeGridPartProps, TabularAutomaticBodyProps {}`,relatedTypes:[`type:462a3bee7cbc9bd3`,`type:fbff3b76a461b7cb`]},"type:49f648fc7f16970d":{declaration:`export interface DataTreeGridRowProps extends DataTreeGridPartProps {
  readonly rowID: DataTreeGridRowID | DataTreeGridGroupID
}`,relatedTypes:[`type:462a3bee7cbc9bd3`,`type:b885e3e487491b30`,`type:55a72f289dc656b8`]},"type:01067528b31c8e87":{declaration:`export interface DataTreeGridRowDisclosureProps extends DataTreeGridPartProps {
  readonly rowID?: DataTreeGridGroupID
  readonly disabled?: boolean
}`,relatedTypes:[`type:462a3bee7cbc9bd3`,`type:55a72f289dc656b8`]},"type:ef35a1aeac5cad38":{declaration:`export interface DataTreeGridRowSelectionControlProps extends DataTreeGridPartProps {
  readonly rowID?: DataTreeGridRowID
  readonly disabled?: boolean
}`,relatedTypes:[`type:462a3bee7cbc9bd3`,`type:b885e3e487491b30`]},"type:a55278b1daec9606":{declaration:`export interface DataTreeGridBulkSelectionControlProps extends DataTreeGridPartProps {
  readonly target:
    | {
        readonly kind: 'all-matching'
      }
    | {
        readonly kind: 'group-leaves'
        readonly groupID: DataTreeGridGroupID
      }
  readonly disabled?: boolean
  readonly groupSelection?:
    import('@sectile/tabular').TabularGroupSelectionAggregate | null
}`,relatedTypes:[`type:462a3bee7cbc9bd3`,`type:55a72f289dc656b8`,`tabular-group-selection-aggregate`],typeSummary:`{ target, disabled?, groupSelection? }`},"type:a16cbea64ca96aac":{declaration:`export interface DataTreeGridCellProps<
  Column extends string = string
> extends DataTreeGridPartProps {
  readonly rowID?: DataTreeGridRowID | DataTreeGridGroupID
  readonly column: Column
}`,relatedTypes:[`type:462a3bee7cbc9bd3`,`type:b885e3e487491b30`,`type:55a72f289dc656b8`]},"type:e255b62755698a79":{declaration:`export interface DataTreeGridEditorProps<
  Column extends string = string
> extends DataTreeGridCellProps<Column> {
  readonly parseValue?: (value: string) => TabularResult<TabularWireValue>
  readonly commitOnChange?: boolean /** Cancel the edit when focus leaves the editor for anything other than another cell. */
  readonly cancelOnBlur?: boolean
}`,relatedTypes:[`type:a16cbea64ca96aac`,`type:626118aec8a27fb2`,`type:6c1eb1dd88435719`]},"type:bf540a6edbb0d15c":{declaration:`type DataTableSourceCells<
  Source extends SourceResolver,
  Kind extends 'leaf' | 'group'
> =
  Extract<
    DataTableSourceRows<Source>,
    {
      readonly kind: Kind
    }
  > extends infer Row
    ? Row extends {
        readonly cells: infer Cells extends object
      }
      ? Cells
      : never
    : never`,relatedTypes:[`type:a836dba4ac7d5f8f`,`type:707981e93db7b096`],typeSummary:`조건부 타입`},"type:c0b4bd8a05c009f7":{declaration:`export type DataTableReactiveInput<T> = T | Ref<T> | (() => T)`,relatedTypes:[]},"type:6960dab7d19fdea7":{declaration:`export type DataTableSourceResponse<Source extends SourceResolver> = Awaited<
  ReturnType<Source>
>`,relatedTypes:[`type:a836dba4ac7d5f8f`]},"type:12bb8cc3d6ff06bb":{declaration:`export type DataTableSourceErrorHandler = (error: unknown) => void`,relatedTypes:[]},"type:17a7f0a5b47f88e6":{declaration:`export type DataTableStatusChangeHandler = (status: DataTableSourceStatus) => void`,relatedTypes:[`type:4c97b3d5740c9ea0`]},"type:4e9c2d1cc1e6ba7a":{declaration:`export interface DataTableWritableRef<T> {
  value: T
}`,relatedTypes:[]},"type:93fcb7e5b76c57f5":{declaration:`export type DataTableQuery = TabularQuery`,relatedTypes:[`type:92e5a903b83ae45d`]},"type:c05f82125df010b9":{declaration:`export type DataTableQueryChangeHandler = (query: DataTableQuery) => void`,relatedTypes:[`type:93fcb7e5b76c57f5`]},"type:4dea590ccd850536":{declaration:`export type DataTableRowSelection = TabularRowSelection`,relatedTypes:[`tabular-row-selection`]},"type:5ef3af091c24fce0":{declaration:`export type DataTableRowSelectionChangeHandler = (
  selection: DataTableRowSelection
) => void`,relatedTypes:[`type:4dea590ccd850536`]},"type:1ad6427216ae4399":{declaration:`export type DataTableColumnState = TabularColumnState`,relatedTypes:[`type:62117f226cc816a2`]},"type:793bb0dca6c0ce22":{declaration:`export type DataTableColumnStateChangeHandler = (
  state: DataTableColumnState
) => void`,relatedTypes:[`type:1ad6427216ae4399`]},"type:fd32314e408df3de":{declaration:`export type DataTableAccessState = TabularAccessState`,relatedTypes:[`type:c9daf44d3ee07fde`]},"type:30c565556186f9a8":{declaration:`export type DataTableAccessStateChangeHandler = (
  state: DataTableAccessState
) => void`,relatedTypes:[`type:fd32314e408df3de`]},"type:6110ed26cca18bce":{declaration:`export type DataTableGroupID = TabularGroupID`,relatedTypes:[`type:014b91a6a62a2652`]},"type:a80e0f0c3aca5774":{declaration:`export type DataTableExpansionChangeHandler = (
  expansion: readonly DataTableGroupID[]
) => void`,relatedTypes:[`type:6110ed26cca18bce`]},"type:bd77087fb8ba618d":{declaration:`export type DataTableColumnSizeChangeHandler = (
  state: DataTableColumnSizeState
) => void`,relatedTypes:[`type:41273408c99a42d9`]},"type:a3158c96f587f14d":{declaration:`type DataGridSourceResponse<Source extends SourceResolver> = Awaited<
  ReturnType<Source>
>`,relatedTypes:[`type:a836dba4ac7d5f8f`]},"type:0ae6107822e58f34":{declaration:`export type DataGridSourceErrorHandler = (error: unknown) => void`,relatedTypes:[]},"type:f90292ff0aa4f7aa":{declaration:`export type DataGridStatusChangeHandler = (status: DataGridSourceStatus) => void`,relatedTypes:[`type:6e694999e34eecae`]},"type:92c6ee9f118b95f6":{declaration:`export type DataGridQuery = TabularQuery`,relatedTypes:[`type:92e5a903b83ae45d`]},"type:820f37c2a7749f81":{declaration:`export type DataGridQueryChangeHandler = (value: DataGridQuery) => void`,relatedTypes:[`type:92c6ee9f118b95f6`]},"type:e3389deab22aa1b8":{declaration:`export type DataGridRowSelection = TabularRowSelection`,relatedTypes:[`tabular-row-selection`]},"type:278db3d1ca2561aa":{declaration:`export type DataGridRowSelectionChangeHandler = (
  value: DataGridRowSelection
) => void`,relatedTypes:[`type:e3389deab22aa1b8`]},"type:1397dd7e572506a6":{declaration:`export type DataGridColumnState = TabularColumnState`,relatedTypes:[`type:62117f226cc816a2`]},"type:6606f54882ad011b":{declaration:`export type DataGridColumnStateChangeHandler = (value: DataGridColumnState) => void`,relatedTypes:[`type:1397dd7e572506a6`]},"type:8bd0af023041f9cf":{declaration:`export type DataGridAccessState = TabularAccessState`,relatedTypes:[`type:c9daf44d3ee07fde`]},"type:21c9c78102551781":{declaration:`export type DataGridAccessStateChangeHandler = (value: DataGridAccessState) => void`,relatedTypes:[`type:8bd0af023041f9cf`]},"type:e864c43e45c167c0":{declaration:`export type DataGridCursorState = GridCursorState`,relatedTypes:[`type:c150439a3e6b5e2e`]},"type:47c78933cc9e2c45":{declaration:`export type DataGridCursorChangeHandler = (value: DataGridCursorState) => void`,relatedTypes:[`type:e864c43e45c167c0`]},"type:2db37c917ce3a6e3":{declaration:`export type DataGridEditState = GridEditState`,relatedTypes:[`type:bbe6a2d22b2f0ed3`]},"type:258f6cc565cdd94a":{declaration:`export type DataGridEditStateChangeHandler = (value: DataGridEditState) => void`,relatedTypes:[`type:2db37c917ce3a6e3`]},"type:58917b8642b30945":{declaration:`export type DataGridColumnSizeChangeHandler = (
  value: DataGridColumnSizeState
) => void`,relatedTypes:[`type:6df91147535b1c29`]},"type:06bdd4b6b236a3d2":{declaration:`export interface DataGridOptions extends GridProfileOptions {}`,relatedTypes:[`type:1889e86ff74d86a4`]},"type:0b90df0a1f018a11":{declaration:`type DataTreeGridSourceResponse<Source extends SourceResolver> = Awaited<
  ReturnType<Source>
>`,relatedTypes:[`type:a836dba4ac7d5f8f`]},"type:80b4127c08a6a981":{declaration:`export type DataTreeGridSourceErrorHandler = (error: unknown) => void`,relatedTypes:[]},"type:8fe067182f3c1d29":{declaration:`export type DataTreeGridStatusChangeHandler = (
  status: DataTreeGridSourceStatus
) => void`,relatedTypes:[`type:b15b90a437ad50b7`]},"type:54db70f8d31351fb":{declaration:`export type DataTreeGridQuery = TabularQuery`,relatedTypes:[`type:92e5a903b83ae45d`]},"type:3c860a95bd3dc610":{declaration:`export type DataTreeGridQueryChangeHandler = (value: DataTreeGridQuery) => void`,relatedTypes:[`type:54db70f8d31351fb`]},"type:357cd2b1fa668030":{declaration:`export type DataTreeGridRowSelection = TabularRowSelection`,relatedTypes:[`tabular-row-selection`]},"type:cc13c8e936858c0d":{declaration:`export type DataTreeGridRowSelectionChangeHandler = (
  value: DataTreeGridRowSelection
) => void`,relatedTypes:[`type:357cd2b1fa668030`]},"type:d2ad40a16fd640ca":{declaration:`export type DataTreeGridColumnState = TabularColumnState`,relatedTypes:[`type:62117f226cc816a2`]},"type:3f7f2874d8be1bc0":{declaration:`export type DataTreeGridColumnStateChangeHandler = (
  value: DataTreeGridColumnState
) => void`,relatedTypes:[`type:d2ad40a16fd640ca`]},"type:7f2fa007fcb0ecae":{declaration:`export type DataTreeGridAccessState = TabularAccessState`,relatedTypes:[`type:c9daf44d3ee07fde`]},"type:e3f07df07b7589ba":{declaration:`export type DataTreeGridAccessStateChangeHandler = (
  value: DataTreeGridAccessState
) => void`,relatedTypes:[`type:7f2fa007fcb0ecae`]},"type:55a72f289dc656b8":{declaration:`export type DataTreeGridGroupID = TabularGroupID`,relatedTypes:[`type:014b91a6a62a2652`]},"type:00500af60ee6cb35":{declaration:`export type DataTreeGridExpansionChangeHandler = (
  value: readonly DataTreeGridGroupID[]
) => void`,relatedTypes:[`type:55a72f289dc656b8`]},"type:2315c3b0cbe9051e":{declaration:`export type DataTreeGridCursorState = GridCursorState`,relatedTypes:[`type:c150439a3e6b5e2e`]},"type:a5e15435118cfb72":{declaration:`export type DataTreeGridCursorChangeHandler = (
  value: DataTreeGridCursorState
) => void`,relatedTypes:[`type:2315c3b0cbe9051e`]},"type:0a6a0a3ca4c69735":{declaration:`export type DataTreeGridEditState = GridEditState`,relatedTypes:[`type:bbe6a2d22b2f0ed3`]},"type:d0db0de1f38a0edf":{declaration:`export type DataTreeGridEditStateChangeHandler = (
  value: DataTreeGridEditState
) => void`,relatedTypes:[`type:0a6a0a3ca4c69735`]},"type:9efe6b4414baea58":{declaration:`export type DataTreeGridColumnSizeChangeHandler = (
  value: DataTreeGridColumnSizeState
) => void`,relatedTypes:[`type:81b163a9db72313e`]},"type:b4b889816d66abc2":{declaration:`export interface DataTreeGridOptions extends GridProfileOptions {}`,relatedTypes:[`type:1889e86ff74d86a4`]},"type:f7e9efb435454e71":{declaration:`export type DateSegment = 'year' | 'month' | 'day'`,relatedTypes:[]},"type:58858b7bd9eee6bb":{declaration:`export type DataTableCommand = DOMDataTableCommand`,relatedTypes:[`type:01c17cffb9166c18`]},"type:2d3e8ccc4c16e245":{declaration:`export type DataTableError = TabularError`,relatedTypes:[`type:5acb9ba6cdbf6360`]},"type:9e19a1bb8b75697c":{declaration:`export type DataTableRequestState = TabularRequestState`,relatedTypes:[`type:c93ea7247c6a879e`]},"type:d48088730430a4b8":{declaration:`export type DataTableViewRow<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = TabularRow<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:58f5354b9816ee79`]},"type:b3203294cc155642":{declaration:`export type DataTableFieldPath<Cells extends object> = DataTableObjectPath<
  Cells,
  readonly []
>`,relatedTypes:[`type:9c23e4842a705a10`]},"type:c23217ee080ee3bf":{declaration:`export interface DataTablePartSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> extends DataTableRootSlotProps<LeafCells, GroupCells> {
  readonly row?: DataTableViewRow<LeafCells, GroupCells>
  readonly isGroup?: boolean
}`,relatedTypes:[`type:ac9109859120fec9`,`type:4affbead456f59d1`,`type:d48088730430a4b8`]},"type:345d90ead40fbf77":{declaration:`export type DataGridCommand = DataGridDOMCommand`,relatedTypes:[`type:4b33cafd6f21ae04`]},"type:27dc50edde26e4d9":{declaration:`export type DataGridError = TabularError`,relatedTypes:[`type:5acb9ba6cdbf6360`]},"type:5fd652364d23cbed":{declaration:`export type DataGridRequestState = TabularRequestState`,relatedTypes:[`type:c93ea7247c6a879e`]},"type:4cc17f9ecb66ab49":{declaration:`export type DataGridViewRow<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = TabularRow<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:58f5354b9816ee79`]},"type:71bdef52bec2934e":{declaration:`export interface DataGridPartSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> extends DataGridRootSlotProps<LeafCells, GroupCells> {
  readonly row?: DataGridViewRow<LeafCells, GroupCells>
  readonly isGroup?: boolean
}`,relatedTypes:[`type:ac9109859120fec9`,`type:7a9bb2af86dfbfcf`,`type:4cc17f9ecb66ab49`]},"type:5b76c336cc67f418":{declaration:`export type DataTreeGridError = TabularError`,relatedTypes:[`type:5acb9ba6cdbf6360`]},"type:54a0ceb014a75415":{declaration:`export type DataTreeGridRequestState = TabularRequestState`,relatedTypes:[`type:c93ea7247c6a879e`]},"type:70789aeb0ef38400":{declaration:`export type DataTreeGridViewRow<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = TabularRow<LeafCells, GroupCells>`,relatedTypes:[`type:ac9109859120fec9`,`type:58f5354b9816ee79`]},"type:f8d04b457e5178a0":{declaration:`export interface DataTreeGridPartSlotProps<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> extends DataTreeGridRootSlotProps<LeafCells, GroupCells> {
  readonly row?: DataTreeGridViewRow<LeafCells, GroupCells>
  readonly isGroup?: boolean
}`,relatedTypes:[`type:ac9109859120fec9`,`type:b0a88c632ce38418`,`type:70789aeb0ef38400`]},"type:925e0ab3a0316d78":{declaration:`export interface DOMChartLifecycleDiagnostics {
  readonly listeners: number
  readonly observers: number
  readonly frames: number
  readonly timers: number
  readonly subscriptions: number
  readonly overlayNodes: number
}`,relatedTypes:[]},"type:f58e7a822c0b8e85":{declaration:`export interface DOMChartPointerRegion {
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
}`,relatedTypes:[]},"type:b370188e685258ed":{declaration:`export type DialogRootSlotProps = PopupRootSlotProps`,relatedTypes:[`type:18b19ff1f74ba4f4`]},"type:45e3660dccf02582":{declaration:`export type DataTableViewResponse<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = TabularViewResponse<DataTableViewRow<LeafCells, GroupCells>>`,relatedTypes:[`type:ac9109859120fec9`,`type:94d223cf9778b570`,`type:d48088730430a4b8`]},"type:c15793f033026033":{declaration:`export interface DataTablePartProps {
  readonly as?: PrimitiveAs
  readonly asChild?: boolean
}`,relatedTypes:[`type:8933574f9c5ef02f`]},"type:7b4edc5929c8ca0b":{declaration:`export type DataTableRowID = TabularRowID`,relatedTypes:[`type:9a43641e8202c666`]},"type:5d46460a2f44462e":{declaration:`export type DataGridViewResponse<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = TabularViewResponse<DataGridViewRow<LeafCells, GroupCells>>`,relatedTypes:[`type:ac9109859120fec9`,`type:94d223cf9778b570`,`type:4cc17f9ecb66ab49`]},"type:9d44a73ec23dccf4":{declaration:`export interface DataGridPartProps {
  readonly as?: PrimitiveAs
  readonly asChild?: boolean
}`,relatedTypes:[`type:8933574f9c5ef02f`]},"type:e84faf1dba86fe70":{declaration:`export type DataGridRowID = TabularRowID`,relatedTypes:[`type:9a43641e8202c666`]},"type:461629274bf9b184":{declaration:`export type DataGridGroupID = TabularGroupID`,relatedTypes:[`type:014b91a6a62a2652`]},"type:e65a91a34ad83087":{declaration:`export type DataTreeGridViewResponse<
  LeafCells extends object = TabularCellRecord,
  GroupCells extends object = LeafCells
> = TabularViewResponse<DataTreeGridViewRow<LeafCells, GroupCells>>`,relatedTypes:[`type:ac9109859120fec9`,`type:94d223cf9778b570`,`type:70789aeb0ef38400`]},"type:462a3bee7cbc9bd3":{declaration:`export interface DataTreeGridPartProps {
  readonly as?: PrimitiveAs
  readonly asChild?: boolean
}`,relatedTypes:[`type:8933574f9c5ef02f`]},"type:b885e3e487491b30":{declaration:`export type DataTreeGridRowID = TabularRowID`,relatedTypes:[`type:9a43641e8202c666`]},"type:707981e93db7b096":{declaration:`type DataTableSourceRows<Source extends SourceResolver> =
  DataTableSourceResponse<Source> extends {
    readonly rows: readonly (infer Row)[]
  }
    ? Row
    : never`,relatedTypes:[`type:a836dba4ac7d5f8f`,`type:6960dab7d19fdea7`]},"type:4c97b3d5740c9ea0":{declaration:`export type DataTableSourceStatus = SourceStatus`,relatedTypes:[`type:a93ee1b3f7259cca`]},"type:41273408c99a42d9":{declaration:`export type DataTableColumnSizeState = DOMDataTableColumnSizeState`,relatedTypes:[`type:8ea7e9ef5026a0d9`]},"type:8ea7e9ef5026a0d9":{declaration:`export type DataTableColumnSizeState = TabularDOMColumnSizeState`,relatedTypes:[`type:c1a33d2bed6eebbf`]},"type:6e694999e34eecae":{declaration:`export type DataGridSourceStatus = SourceStatus`,relatedTypes:[`type:a93ee1b3f7259cca`]},"type:6df91147535b1c29":{declaration:`export type DataGridColumnSizeState = DOMDataGridColumnSizeState`,relatedTypes:[`type:f21f650299eb9aa8`]},"type:b15b90a437ad50b7":{declaration:`export type DataTreeGridSourceStatus = SourceStatus`,relatedTypes:[`type:a93ee1b3f7259cca`]},"type:81b163a9db72313e":{declaration:`export type DataTreeGridColumnSizeState = DOMDataTreeGridColumnSizeState`,relatedTypes:[`type:2f69f2e66f3332c1`]},"type:217b3f9d1e2f7e61":{declaration:`export type Dimension = Readonly<Record<string, number>>`,relatedTypes:[]},"type:e848dc467ac0f383":{declaration:`export type Direction = -1 | 1`,relatedTypes:[]},"type:27f1e486e1153f31":{declaration:`export type DOMVirtualResult<T> = Result<T, VirtualErrorCode>`,relatedTypes:[`type:d92f39c85a24b151`,`type:3c69c7510d941075`]},"type:01c17cffb9166c18":{declaration:`export type DataTableDOMCommand = SemanticDataTableCommand`,relatedTypes:[`type:945abaf87571b292`]},"type:9c23e4842a705a10":{declaration:`type DataTableObjectPath<
  Value extends object,
  Depth extends DataTablePathDepth
> = Depth['length'] extends 8
  ? never
  : string extends keyof Value
    ? string
    : {
        [Key in Extract<keyof Value, string>]:
          | Key
          | \`\${Key}\${DataTableNestedPath<Value[Key], DataTableNextDepth<Depth>>}\`
      }[Extract<keyof Value, string>]`,relatedTypes:[`type:f1887c8457771b3d`,`type:5ab1513e8daacef1`,`type:3593da1849bac41d`],typeSummary:`조건부 타입`},"type:82d5756d549071d3":{declaration:`export interface DataChartProps<
  Kind extends keyof ChartMarkStyles = keyof ChartMarkStyles
> {
  readonly label: string
  readonly styles?: ChartStyles<Kind> | undefined
  readonly animate?: ChartAppearanceProps['animate'] | undefined
  readonly tooltip?: boolean | undefined
}`,relatedTypes:[`type:5d168420a4b498ad`,`chart-styles`,`type:04100ea75ba6e0fd`]},"type:ee48750cdb10b25f":{declaration:`type DeclaredHandler<Value> = 0 extends 1 & Value ? never : ListenerSignature<Value>`,relatedTypes:[`type:10de346e949836bc`]},"type:f21f650299eb9aa8":{declaration:`export type DataGridColumnSizeState = TabularDOMColumnSizeState`,relatedTypes:[`type:c1a33d2bed6eebbf`]},"type:8bc2400dfccec0d0":{declaration:`export interface DataTableOptions extends TabularOptions {
  readonly onQueryChange?: (query: TabularQuery) => void
  readonly onRowSelectionChange?: (selection: TabularRowSelection) => void
  readonly onColumnStateChange?: (state: TabularColumnState) => void
  readonly onAccessStateChange?: (state: TabularAccessState) => void
  readonly onExpansionChange?: (expansion: readonly TabularGroupID[]) => void
}`,relatedTypes:[`type:0d37b1b8ace29ab9`,`type:92e5a903b83ae45d`,`tabular-row-selection`,`type:62117f226cc816a2`,`type:c9daf44d3ee07fde`,`type:014b91a6a62a2652`]},"type:2f69f2e66f3332c1":{declaration:`export type DataTreeGridColumnSizeState = TabularDOMColumnSizeState`,relatedTypes:[`type:c1a33d2bed6eebbf`]},"type:f1887c8457771b3d":{declaration:`type DataTablePathDepth = readonly unknown[]`,relatedTypes:[]},"type:5ab1513e8daacef1":{declaration:`type DataTableNestedPath<
  Value,
  Depth extends DataTablePathDepth
> = Value extends readonly unknown[]
  ? DataTableArrayPath<Value, Depth>
  : Value extends object
    ? \`.\${DataTableObjectPath<Value, Depth>}\`
    : never`,relatedTypes:[`type:f1887c8457771b3d`,`type:1095e1b1ea382631`,`type:9c23e4842a705a10`]},"type:3593da1849bac41d":{declaration:`type DataTableNextDepth<Depth extends DataTablePathDepth> = readonly [
  ...Depth,
  unknown
]`,relatedTypes:[`type:f1887c8457771b3d`]},"type:1095e1b1ea382631":{declaration:"type DataTableArrayPath<\n  Value extends readonly unknown[],\n  Depth extends DataTablePathDepth\n> = Depth['length'] extends 8\n  ? never\n  : number extends Value['length']\n    ? | `[${number}]`\n      | `[${number}]${DataTableNestedPath<Value[number], DataTableNextDepth<Depth>>}`\n    : {\n        [Index in DataTableTupleIndexes<Value>]:\n          | `[${Index}]`\n          | `[${Index}]${DataTableNestedPath<Value[Index & keyof Value], DataTableNextDepth<Depth>>}`\n      }[DataTableTupleIndexes<Value>]",relatedTypes:[`type:f1887c8457771b3d`,`type:5ab1513e8daacef1`,`type:3593da1849bac41d`,`type:78baa1f60ee5d52a`],typeSummary:`조건부 타입`},"type:78baa1f60ee5d52a":{declaration:`type DataTableTupleIndexes<Value extends readonly unknown[]> = Exclude<
  keyof Value,
  keyof (readonly unknown[])
> &
  \`\${number}\``,relatedTypes:[]}}})))()}n();export{t as default};