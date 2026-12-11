import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={"virtual-grid":{members:[{name:`@error`,eventName:`error`,type:`(error: SectileError<VirtualErrorCode>) => void`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`,relatedTypes:[`type:cf4337478b28377d`,`type:3c69c7510d941075`]},{name:`as`,type:`string | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`},{name:`items`,type:`readonly Value[]`,required:!0,description:`가상화 레이아웃이 배치할 항목 목록을 전달합니다.`},{name:`scrollport`,type:`VirtualizerScrollportTarget | null | undefined`,description:`뷰포트 크기와 스크롤 위치를 읽을 스크롤 컨테이너를 지정합니다.`,relatedTypes:[`type:306bf7ff516192cf`]},{name:`@state-change`,eventName:`stateChange`,type:`(state: TrackGridLayoutState<ID>) => unknown`,description:`가상화 레이아웃의 새 상태를 전달합니다.`,relatedTypes:[`type:78cfe4b362100366`]},{name:`get-i-d`,type:`VirtualCollectionIDResolver<Value, ID>`,required:!0,description:`각 항목에서 안정적인 식별자를 얻는 함수를 지정합니다.`,relatedTypes:[`type:1975b6aa7d21858e`]},{name:`overscan`,type:`number | Partial<Insets> | undefined`,description:`뷰포트 바깥에서 미리 렌더링할 기본 범위를 지정합니다. 빠르게 스크롤하면 이를 지원하는 배치 전략이 스크롤 방향으로 범위를 일시적으로 넓힐 수 있습니다.`,relatedTypes:[`type:bec6e7482cd51976`]},{name:`viewport-insets`,type:`number | Partial<Insets> | undefined`,description:`뷰포트 가장자리에서 고정 영역이 차지하는 공간을 가상화 계산에 반영합니다.`,relatedTypes:[`type:bec6e7482cd51976`]},{name:`max-items`,type:`number | undefined`,description:`한 번의 렌더링 계획에 포함할 수 있는 항목 수의 상한을 지정합니다.`},{name:`initial-viewport`,type:`Rect | undefined`,description:`실제 스크롤 영역을 측정하기 전 계산에 사용할 뷰포트를 지정합니다.`,relatedTypes:[`type:4ae6b4517ea90021`]},{name:`defer-initial-layout`,type:`boolean | undefined`,description:`마운트 후 첫 배치를 계산합니다. 크기 정책에 필요한 측정용 항목은 먼저 렌더링할 수 있습니다.`,guideNote:{guide:`virtual-list`,name:`Grid defer-initial-layout`}},{name:`content-as`,type:`string | undefined`,description:`가상 항목을 담을 콘텐츠 요소의 HTML 태그를 지정합니다.`},{name:`item-as`,type:`string | undefined`,description:`가상 항목마다 렌더링할 HTML 태그를 지정합니다.`},{name:`item-attributes`,type:`((value: Value, index: number) => Readonly<Record<string, unknown>>) | undefined`,description:`항목과 인덱스를 받아 해당 항목 요소에 적용할 속성을 반환합니다.`},{name:`part-attributes`,type:`| Readonly<
      Partial<
        Record<'surface' | 'footer' | 'header', Readonly<Record<string, unknown>>>
      >
    >
  | undefined`,description:`가상화 표면과 헤더, 푸터 요소에 적용할 속성을 지정합니다.`,typeSummary:`Readonly<Partial<…>> | undefined`},{name:`@plan-change`,eventName:`planChange`,type:`(plan: VirtualLayoutPlan<ID>) => unknown`,description:`렌더링할 항목과 배치 좌표를 담은 새 계획을 전달합니다.`,relatedTypes:[`type:1cc9dc4b3e03ab8a`]},{name:`row-gap`,type:`number | undefined`,description:`가상 그리드에서 인접한 행 사이 간격을 지정합니다.`},{name:`item-size`,type:`number | undefined | undefined`,description:`행의 고정 높이입니다.`,guideNote:{guide:`virtual-list`,name:`Grid item-size`,example:`virtual-grid-fixed-lanes`}},{name:`estimate-item-size`,type:`undefined | VirtualExtentEstimate<Value>`,description:`각 항목의 높이를 추정하는 함수입니다.`,relatedTypes:[`type:0a889fa657a0fe45`],guideNote:{guide:`virtual-list`,name:`Grid estimate-item-size`,example:`virtual-grid-row-heights`}},{name:`lanes`,type:`number | undefined | undefined`,description:`고정 열 개수입니다.`,guideNote:{guide:`virtual-list`,name:`Grid lanes`,example:`virtual-grid-fixed-lanes`}},{name:`min-lane-size`,type:`undefined | number`,description:`반응형 열의 최소 너비입니다.`,guideNote:{guide:`virtual-list`,name:`Grid min-lane-size`,example:`virtual-grid-responsive`}},{name:`max-lanes`,type:`undefined | number`,description:`반응형 배치에서 허용할 최대 열 수입니다.`,guideNote:{guide:`virtual-list`,name:`Grid max-lanes`,example:`virtual-grid-responsive`}},{name:`lane-gap`,type:`number | undefined`,description:`열 사이의 간격입니다.`,guideNote:{guide:`virtual-list`,name:`Grid lane-gap`,example:`virtual-grid-fixed-lanes`}},{name:`#header`,type:`() => VNodeChild`,description:`본문 앞에 표시할 콘텐츠를 배치합니다.`},{name:`#item`,type:`(props: VirtualGridSlotProps<Value, ID>) => VNodeChild`,relatedTypes:[`type:9795c48bfdd6d170`],description:`항목 값과 행 및 열 위치를 받습니다.`,guideNote:{guide:`virtual-list`,name:`Grid #item`,example:`virtual-grid-basic`}},{name:`#empty`,type:`() => VNodeChild`,description:`표시할 항목이 없을 때 렌더링할 콘텐츠입니다.`},{name:`#footer`,type:`() => VNodeChild`,description:`본문 뒤에 표시할 콘텐츠를 배치합니다.`}],methods:[{name:`refresh`,type:`() => void`,description:`현재 뷰포트와 항목을 기준으로 가상화 계산을 예약합니다.`},{name:`flush`,type:`() => VirtualizerOperationResult<VirtualLayoutPlan<ID>>`,relatedTypes:[`type:1474feecd2dd0624`,`type:1cc9dc4b3e03ab8a`],description:`대기 중인 가상화 계산을 즉시 처리하고 배치 결과를 반환합니다.`},{name:`scrollToID`,type:`(
  id: ID,
  alignment?: VirtualScrollAlignment | undefined
) => VirtualizerOperationResult<Point>`,relatedTypes:[`type:c509a3e87ce25e0d`,`type:1474feecd2dd0624`,`type:47f28a62521ba566`],description:`항목의 현재 행과 열 위치를 계산해 스크롤합니다.`,guideNote:{guide:`virtual-list`,name:`Grid scrollToID()`,example:`virtual-grid-jump`}}]},virtualizer:{members:[{name:`scrollport`,type:`VirtualizerScrollportTarget | null | undefined`,description:`뷰포트 크기와 스크롤 위치를 읽을 스크롤 컨테이너를 지정합니다.`,relatedTypes:[`type:306bf7ff516192cf`]},{name:`overscan`,type:`number | Partial<Insets> | undefined`,description:`뷰포트 바깥에서 미리 렌더링할 기본 범위를 지정합니다. 빠르게 스크롤하면 이를 지원하는 배치 전략이 스크롤 방향으로 범위를 일시적으로 넓힐 수 있습니다.`,relatedTypes:[`type:bec6e7482cd51976`],guideNote:{guide:`virtualizer`,name:`overscan`}},{name:`viewport-insets`,type:`number | Partial<Insets> | undefined`,description:`뷰포트 가장자리에서 고정 영역이 차지하는 공간을 가상화 계산에 반영합니다.`,relatedTypes:[`type:bec6e7482cd51976`]},{name:`initial-viewport`,type:`Rect | undefined`,description:`실제 스크롤 영역을 측정하기 전 계산에 사용할 뷰포트를 지정합니다.`,relatedTypes:[`type:4ae6b4517ea90021`]},{name:`measure`,type:`VirtualMeasurementResolver<object, StableID, unknown> | undefined`,description:`가상 항목의 실제 크기를 측정하는 방식을 지정합니다.`,relatedTypes:[`type:81d87565cc097ee6`,`type:a807f85bc3d02e54`]},{name:`measure-batch`,type:`VirtualMeasurementBatchResolver<object, StableID, unknown> | undefined`,description:`한 번에 관찰된 여러 항목의 크기를 받아 레이아웃에 적용할 측정값을 반환합니다.`,relatedTypes:[`type:a5d638d1c26eef29`,`type:a807f85bc3d02e54`]},{name:`measure-items`,type:`boolean | undefined`,description:`렌더링된 항목의 크기를 관찰할지 지정합니다. 생략하면 측정 함수가 있을 때 관찰합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`@error`,eventName:`error`,type:`(_error: SectileError<VirtualErrorCode>) => any`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`,relatedTypes:[`type:cf4337478b28377d`,`type:3c69c7510d941075`]},{name:`@state-change`,eventName:`stateChange`,type:`(_state: object) => any`,description:`가상화 레이아웃의 새 상태를 전달합니다.`},{name:`strategy`,type:`VirtualLayoutStrategy<object, StableID, unknown, unknown>`,required:!0,description:`뷰포트에 어떤 항목을 어떤 위치에 배치할지 결정하는 Sectile 전략입니다.`,relatedTypes:[`type:d0c650a01ff143f7`,`type:a807f85bc3d02e54`],guideNote:{guide:`virtualizer`,name:`strategy`}},{name:`@plan-change`,eventName:`planChange`,type:`(_plan: VirtualLayoutPlan<StableID>) => any`,description:`렌더링할 항목과 배치 좌표를 담은 새 계획을 전달합니다.`,relatedTypes:[`type:1cc9dc4b3e03ab8a`,`type:a807f85bc3d02e54`]},{name:`default-state`,type:`object`,required:!0,description:`처음 사용할 레이아웃 상태입니다.`,guideNote:{guide:`virtualizer`,name:`default-state`}},{name:`#default`,type:`(props: VirtualizerRootSlotProps) => VNodeChild`,relatedTypes:[`type:407377dc4bc61dd2`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"virtualizer-footer":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`본문 뒤에 놓이는 부가 동작이나 정보를 담습니다.`}],methods:[]},"virtualizer-header":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`본문 앞에 놓이는 제목이나 설명을 담습니다.`}],methods:[]},"virtualizer-item":{members:[{name:`size`,type:`VirtualizerItemSize | undefined`,description:`컴포넌트의 크기를 선택합니다.`,relatedTypes:[`type:0c15dac8b9755ab9`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`placement`,type:`VirtualPlacement<StableID>`,required:!0,description:`가상화 계획에서 얻은 항목의 위치와 크기를 요소에 적용합니다.`,relatedTypes:[`type:2974762c761ee499`,`type:a807f85bc3d02e54`]},{name:`#default`,type:`(placement: VirtualPlacement<StableID>) => VNodeChild`,relatedTypes:[`type:2974762c761ee499`,`type:a807f85bc3d02e54`],description:`placement를 받아 항목을 스크롤 영역의 해당 좌표에 배치합니다.`}],methods:[]},"virtualizer-surface":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(plan: VirtualLayoutPlan<StableID> | null) => VNodeChild`,relatedTypes:[`type:1cc9dc4b3e03ab8a`,`type:a807f85bc3d02e54`],description:`가상 항목의 전체 스크롤 영역과 각 항목의 좌표 기준을 제공합니다.`}],methods:[]},"virtual-list":{members:[{name:`@error`,eventName:`error`,type:`(error: SectileError<VirtualErrorCode>) => void`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`,relatedTypes:[`type:cf4337478b28377d`,`type:3c69c7510d941075`]},{name:`as`,type:`string | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`},{name:`axis`,type:`LinearAxis | undefined`,description:`목록 항목을 배치할 스크롤 축을 지정합니다.`,relatedTypes:[`type:b33c6344b36814f6`]},{name:`items`,type:`readonly Value[]`,required:!0,description:`가상화할 전체 항목입니다.`,guideNote:{guide:`virtual-list`,name:`items`}},{name:`scrollport`,type:`VirtualizerScrollportTarget | null | undefined`,description:`뷰포트와 스크롤 위치를 읽을 외부 요소입니다. 외부 요소에 data-opus-virtual-scrollport를 붙여 목록과 주변 콘텐츠가 같은 영역에서 스크롤되게 합니다.`,relatedTypes:[`type:306bf7ff516192cf`],guideNote:{guide:`virtual-list`,name:`scrollport`,example:`virtual-list-scrollport`}},{name:`@state-change`,eventName:`stateChange`,type:`(state: LinearLayoutState<ID>) => unknown`,description:`가상화 레이아웃의 새 상태를 전달합니다.`,relatedTypes:[`type:6b5d02c2259f5197`]},{name:`gap`,type:`number | undefined`,description:`목록의 인접한 항목 사이 간격을 지정합니다.`},{name:`get-i-d`,type:`VirtualCollectionIDResolver<Value, ID>`,required:!0,description:`앞이나 뒤에 기록을 추가해도 유지되는 항목 식별자입니다.`,relatedTypes:[`type:1975b6aa7d21858e`],guideNote:{guide:`virtual-list`,name:`getID`}},{name:`overscan`,type:`number | Partial<Insets> | undefined`,description:`뷰포트 바깥에서 미리 렌더링할 기본 범위를 지정합니다. 빠르게 스크롤하면 이를 지원하는 배치 전략이 스크롤 방향으로 범위를 일시적으로 넓힐 수 있습니다.`,relatedTypes:[`type:bec6e7482cd51976`],guideNote:{guide:`virtual-list`,name:`overscan`}},{name:`viewport-insets`,type:`number | Partial<Insets> | undefined`,description:`뷰포트 가장자리에서 고정 영역이 차지하는 공간을 가상화 계산에 반영합니다.`,relatedTypes:[`type:bec6e7482cd51976`]},{name:`max-items`,type:`number | undefined`,description:`한 번의 렌더링 계획에 포함할 수 있는 항목 수의 상한을 지정합니다.`},{name:`initial-viewport`,type:`Rect | undefined`,description:`실제 스크롤 영역을 측정하기 전 계산에 사용할 뷰포트를 지정합니다.`,relatedTypes:[`type:4ae6b4517ea90021`]},{name:`defer-initial-layout`,type:`boolean | undefined`,description:`항목 ID와 첫 레이아웃을 마운트 후 계산합니다. initial-viewport를 주면 그 영역으로 먼저 배치합니다.`,guideNote:{guide:`virtual-list`,name:`defer-initial-layout`,example:`virtual-list-range-source`,default:`false`}},{name:`content-as`,type:`string | undefined`,description:`가상 항목을 담을 콘텐츠 요소의 HTML 태그를 지정합니다.`},{name:`item-as`,type:`string | undefined`,description:`가상 항목마다 렌더링할 HTML 태그를 지정합니다.`},{name:`item-attributes`,type:`((value: Value, index: number) => Readonly<Record<string, unknown>>) | undefined`,description:`항목과 인덱스를 받아 해당 항목 요소에 적용할 속성을 반환합니다.`},{name:`part-attributes`,type:`| Readonly<
      Partial<
        Record<'surface' | 'footer' | 'header', Readonly<Record<string, unknown>>>
      >
    >
  | undefined`,description:`가상화 표면과 헤더, 푸터 요소에 적용할 속성을 지정합니다.`,typeSummary:`Readonly<Partial<…>> | undefined`},{name:`@plan-change`,eventName:`planChange`,type:`(plan: VirtualLayoutPlan<ID>) => unknown`,description:"새 계획의 `placements`에서 표시 범위와 마운트된 항목을 읽습니다.",relatedTypes:[`type:1cc9dc4b3e03ab8a`],guideNote:{guide:`virtual-list`,name:`@plan-change`}},{name:`item-size`,type:`number | undefined | undefined`,description:`모든 항목의 크기를 같은 값으로 지정합니다.`,guideNote:{guide:`virtual-list`,name:`item-size`}},{name:`estimate-item-size`,type:`undefined | VirtualExtentEstimate<Value>`,description:`각 항목의 크기를 추정하는 함수입니다. 두 크기 prop을 생략하면 실제 콘텐츠를 측정합니다.`,relatedTypes:[`type:0a889fa657a0fe45`],guideNote:{guide:`virtual-list`,name:`estimate-item-size`}},{name:`#header`,type:`() => VNodeChild`,description:`본문 앞에 표시할 콘텐츠를 배치합니다.`},{name:`#item`,type:`(props: VirtualListSlotProps<Value, ID>) => VNodeChild`,relatedTypes:[`type:de1578dc271d107e`],description:"현재 항목의 `value`와 위치를 받아 항목을 렌더링합니다.",guideNote:{guide:`virtual-list`,name:`#item`}},{name:`#empty`,type:`() => VNodeChild`,description:`표시할 항목이 없을 때의 콘텐츠를 구성합니다.`,guideNote:{guide:`virtual-list`,name:`#empty`}},{name:`#footer`,type:`() => VNodeChild`,description:`본문 뒤에 표시할 콘텐츠를 배치합니다.`}],methods:[{name:`refresh`,type:`() => void`,description:`현재 뷰포트와 항목을 기준으로 가상화 계산을 예약합니다.`},{name:`flush`,type:`() => VirtualizerOperationResult<VirtualLayoutPlan<ID>>`,relatedTypes:[`type:1474feecd2dd0624`,`type:1cc9dc4b3e03ab8a`],description:`대기 중인 가상화 계산을 즉시 처리하고 배치 결과를 반환합니다.`},{name:`scrollToID`,type:`(
  id: ID,
  alignment?: VirtualScrollAlignment | undefined
) => VirtualizerOperationResult<Point>`,relatedTypes:[`type:c509a3e87ce25e0d`,`type:1474feecd2dd0624`,`type:47f28a62521ba566`],description:`식별자로 가상 항목을 찾아 지정한 뷰포트 정렬 위치로 스크롤합니다.`}]},"virtual-masonry":{members:[{name:`@error`,eventName:`error`,type:`(error: SectileError<VirtualErrorCode>) => void`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`,relatedTypes:[`type:cf4337478b28377d`,`type:3c69c7510d941075`]},{name:`as`,type:`string | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`},{name:`items`,type:`readonly Value[]`,required:!0,description:`가상화 레이아웃이 배치할 항목 목록을 전달합니다.`},{name:`scrollport`,type:`VirtualizerScrollportTarget | null | undefined`,description:`뷰포트 크기와 스크롤 위치를 읽을 스크롤 컨테이너를 지정합니다.`,relatedTypes:[`type:306bf7ff516192cf`]},{name:`@state-change`,eventName:`stateChange`,type:`(state: MasonryLayoutState<ID, MasonryMeasurementPolicy>) => unknown`,description:`가상화 레이아웃의 새 상태를 전달합니다.`,relatedTypes:[`type:663da753f5e9d340`,`type:c478291e077087cb`]},{name:`get-i-d`,type:`VirtualCollectionIDResolver<Value, ID>`,required:!0,description:`각 항목에서 안정적인 식별자를 얻는 함수를 지정합니다.`,relatedTypes:[`type:1975b6aa7d21858e`]},{name:`overscan`,type:`number | Partial<Insets> | undefined`,description:`뷰포트 바깥에서 미리 렌더링할 기본 범위를 지정합니다. 빠르게 스크롤하면 이를 지원하는 배치 전략이 스크롤 방향으로 범위를 일시적으로 넓힐 수 있습니다.`,relatedTypes:[`type:bec6e7482cd51976`]},{name:`viewport-insets`,type:`number | Partial<Insets> | undefined`,description:`뷰포트 가장자리에서 고정 영역이 차지하는 공간을 가상화 계산에 반영합니다.`,relatedTypes:[`type:bec6e7482cd51976`]},{name:`max-items`,type:`number | undefined`,description:`한 번의 렌더링 계획에 포함할 수 있는 항목 수의 상한을 지정합니다.`},{name:`initial-viewport`,type:`Rect | undefined`,description:`실제 측정 전에 사용할 영역입니다. 열 간격을 담을 폭이 충분해지면 첫 배치를 계산합니다.`,relatedTypes:[`type:4ae6b4517ea90021`],guideNote:{guide:`virtual-list`,name:`Masonry initial-viewport`,example:`virtual-masonry-basic`}},{name:`content-as`,type:`string | undefined`,description:`가상 항목을 담을 콘텐츠 요소의 HTML 태그를 지정합니다.`},{name:`item-as`,type:`string | undefined`,description:`가상 항목마다 렌더링할 HTML 태그를 지정합니다.`},{name:`item-attributes`,type:`((value: Value, index: number) => Readonly<Record<string, unknown>>) | undefined`,description:`항목과 인덱스를 받아 해당 항목 요소에 적용할 속성을 반환합니다.`},{name:`part-attributes`,type:`| Readonly<
      Partial<
        Record<'surface' | 'footer' | 'header', Readonly<Record<string, unknown>>>
      >
    >
  | undefined`,description:`가상화 표면과 헤더, 푸터 요소에 적용할 속성을 지정합니다.`,typeSummary:`Readonly<Partial<…>> | undefined`},{name:`@plan-change`,eventName:`planChange`,type:`(plan: VirtualLayoutPlan<ID>) => unknown`,description:`렌더링할 항목과 배치 좌표를 담은 새 계획을 전달합니다.`,relatedTypes:[`type:1cc9dc4b3e03ab8a`]},{name:`item-gap`,type:`number | undefined`,description:`같은 열 안에서 항목과 항목 사이의 간격을 지정합니다.`},{name:`measurement-policy`,type:`MasonryMeasurementPolicy | undefined`,description:"기본값은 높이가 달라져도 각 항목의 열을 유지합니다. `repack`을 지정하면 높이를 보정할 때 열 배치를 다시 계산합니다. 이 설정은 마운트할 때 정합니다.",relatedTypes:[`type:c478291e077087cb`],guideNote:{guide:`virtual-list`,name:`Masonry measurement-policy`,example:`virtual-masonry-expand`,default:`preserve-lanes`}},{name:`item-size`,type:`number | undefined | undefined`,description:`항목의 고정 높이입니다.`,guideNote:{guide:`virtual-list`,name:`Masonry item-size`}},{name:`estimate-item-size`,type:`undefined | VirtualExtentEstimate<Value>`,description:`각 항목의 높이를 추정하는 함수입니다. 두 크기 prop을 생략하면 실제 콘텐츠를 측정합니다.`,relatedTypes:[`type:0a889fa657a0fe45`],guideNote:{guide:`virtual-list`,name:`Masonry estimate-item-size`,example:`virtual-masonry-fixed-lanes`}},{name:`lanes`,type:`number | undefined | undefined`,description:`고정 열 개수입니다.`,guideNote:{guide:`virtual-list`,name:`Masonry lanes`,example:`virtual-masonry-fixed-lanes`}},{name:`min-lane-size`,type:`undefined | number`,description:`반응형 열의 최소 너비입니다.`,guideNote:{guide:`virtual-list`,name:`Masonry min-lane-size`,example:`virtual-masonry-relayout`}},{name:`max-lanes`,type:`undefined | number`,description:`반응형 배치에서 허용할 최대 열 수입니다.`,guideNote:{guide:`virtual-list`,name:`Masonry max-lanes`,example:`virtual-masonry-relayout`}},{name:`lane-gap`,type:`number | undefined`,description:`열 사이의 간격입니다.`,guideNote:{guide:`virtual-list`,name:`Masonry lane-gap`,example:`virtual-masonry-relayout`}},{name:`placement`,type:`"shortest" | "round-robin" | undefined`,description:`가장 짧은 열부터 채우거나 정해진 열 순서대로 배치합니다.`,guideNote:{guide:`virtual-list`,name:`Masonry placement`,example:`virtual-masonry-placement`}},{name:`#header`,type:`() => VNodeChild`,description:`본문 앞에 표시할 콘텐츠를 배치합니다.`},{name:`#item`,type:`(props: VirtualMasonrySlotProps<Value, ID>) => VNodeChild`,relatedTypes:[`type:3c1f86c6c31386e9`],description:`가상 레이아웃에 배치된 항목의 내용을 렌더링합니다.`},{name:`#empty`,type:`() => VNodeChild`,description:`표시할 항목이 없을 때 렌더링할 콘텐츠입니다.`},{name:`#footer`,type:`() => VNodeChild`,description:`본문 뒤에 표시할 콘텐츠를 배치합니다.`}],methods:[{name:`refresh`,type:`() => void`,description:`현재 뷰포트와 항목을 기준으로 가상화 계산을 예약합니다.`},{name:`flush`,type:`() => VirtualizerOperationResult<VirtualLayoutPlan<ID>>`,relatedTypes:[`type:1474feecd2dd0624`,`type:1cc9dc4b3e03ab8a`],description:`대기 중인 가상화 계산을 즉시 처리하고 배치 결과를 반환합니다.`},{name:`scrollToID`,type:`(
  id: ID,
  alignment?: VirtualScrollAlignment | undefined
) => VirtualizerOperationResult<Point>`,relatedTypes:[`type:c509a3e87ce25e0d`,`type:1474feecd2dd0624`,`type:47f28a62521ba566`],description:`식별자로 가상 항목을 찾아 지정한 뷰포트 정렬 위치로 스크롤합니다.`},{name:`repack`,type:`() => VirtualizerOperationResult<
  VirtualLayoutMutation<MasonryLayoutState<ID, MasonryMeasurementPolicy>>
>`,relatedTypes:[`type:1474feecd2dd0624`,`type:ca80e4d4ab734d64`,`type:663da753f5e9d340`,`type:c478291e077087cb`],description:`현재 높이와 배치 정책으로 항목의 열을 다시 정합니다.`,guideNote:{guide:`virtual-list`,name:`Masonry repack()`}}]},"virtual-spatial":{members:[{name:`get-rect`,type:`(value: Value, index: number) => Rect`,required:!0,description:`항목의 x, y, width, height를 반환하는 함수입니다.`,relatedTypes:[`type:4ae6b4517ea90021`],guideNote:{guide:`virtual-spatial`,name:`getRect`}},{name:`get-z-index`,type:`VirtualSpatialZIndexResolver<Value> | undefined`,description:`같은 좌표를 덮는 항목의 표시 순서를 정합니다.`,relatedTypes:[`type:1c05dcc88a273c79`],guideNote:{guide:`virtual-spatial`,name:`getZIndex`}},{name:`size-ownership`,type:`VirtualSpatialSizeOwnership`,required:!0,description:`크기를 항목의 사각형으로 선언할지, 마운트된 DOM에서 측정할지 정합니다.`,relatedTypes:[`type:f1a673f3201371cb`],guideNote:{guide:`virtual-spatial`,name:`size-ownership`}},{name:`defer-initial-layout`,type:`boolean | undefined`,description:`항목 ID를 읽고 좌표 레이아웃을 계산하는 시점을 마운트 후로 미룹니다. initial-viewport가 있으면 해당 영역을 먼저 사용합니다.`,guideNote:{guide:`virtual-spatial`,name:`defer-initial-layout`}},{name:`items`,type:`readonly Value[]`,required:!0,description:`가상화 레이아웃이 배치할 항목 목록을 전달합니다.`},{name:`get-i-d`,type:`VirtualCollectionIDResolver<Value, ID>`,required:!0,description:`각 항목에서 안정적인 식별자를 얻는 함수를 지정합니다.`,relatedTypes:[`type:1975b6aa7d21858e`]},{name:`overscan`,type:`number | Partial<Insets> | undefined`,description:`뷰포트 바깥에서 미리 렌더링할 기본 범위를 지정합니다. 빠르게 스크롤하면 이를 지원하는 배치 전략이 스크롤 방향으로 범위를 일시적으로 넓힐 수 있습니다.`,relatedTypes:[`type:bec6e7482cd51976`]},{name:`viewport-insets`,type:`number | Partial<Insets> | undefined`,description:`뷰포트 가장자리에서 고정 영역이 차지하는 공간을 가상화 계산에 반영합니다.`,relatedTypes:[`type:bec6e7482cd51976`]},{name:`scrollport`,type:`VirtualizerScrollportTarget | null | undefined`,description:`뷰포트 크기와 스크롤 위치를 읽을 스크롤 컨테이너를 지정합니다.`,relatedTypes:[`type:306bf7ff516192cf`]},{name:`max-items`,type:`number | undefined`,description:`한 번의 렌더링 계획에 포함할 수 있는 항목 수의 상한을 지정합니다.`},{name:`initial-viewport`,type:`Rect | undefined`,description:`실제 스크롤 영역을 측정하기 전 계산에 사용할 뷰포트를 지정합니다.`,relatedTypes:[`type:4ae6b4517ea90021`]},{name:`as`,type:`string | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`},{name:`content-as`,type:`string | undefined`,description:`가상 항목을 담을 콘텐츠 요소의 HTML 태그를 지정합니다.`},{name:`item-as`,type:`string | undefined`,description:`가상 항목마다 렌더링할 HTML 태그를 지정합니다.`},{name:`item-attributes`,type:`((value: Value, index: number) => Readonly<Record<string, unknown>>) | undefined`,description:`항목과 인덱스를 받아 해당 항목 요소에 적용할 속성을 반환합니다.`},{name:`part-attributes`,type:`| Readonly<
      Partial<
        Record<'surface' | 'footer' | 'header', Readonly<Record<string, unknown>>>
      >
    >
  | undefined`,description:`가상화 표면과 헤더, 푸터 요소에 적용할 속성을 지정합니다.`,typeSummary:`Readonly<Partial<…>> | undefined`},{name:`@state-change`,eventName:`stateChange`,type:`(state: SpatialLayoutState<ID>) => unknown`,description:`가상화 레이아웃의 새 상태를 전달합니다.`,relatedTypes:[`type:241b22bec7380bde`]},{name:`@plan-change`,eventName:`planChange`,type:`(plan: VirtualLayoutPlan<ID>) => unknown`,description:`렌더링할 항목과 배치 좌표를 담은 새 계획을 전달합니다.`,relatedTypes:[`type:1cc9dc4b3e03ab8a`]},{name:`@error`,eventName:`error`,type:`(error: SectileError<VirtualErrorCode>) => void`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`,relatedTypes:[`type:cf4337478b28377d`,`type:3c69c7510d941075`]},{name:`#header`,type:`() => VNodeChild`,description:`본문 앞에 표시할 콘텐츠를 배치합니다.`},{name:`#item`,type:`(props: VirtualSpatialSlotProps<Value, ID>) => VNodeChild`,relatedTypes:[`type:eb728667bed6bf27`],description:`항목의 값과 배치 정보, 겹침 순서를 받습니다.`,guideNote:{guide:`virtual-spatial`,name:`#item`}},{name:`#empty`,type:`() => VNodeChild`,description:`표시할 항목이 없을 때 렌더링할 콘텐츠입니다.`},{name:`#footer`,type:`() => VNodeChild`,description:`본문 뒤에 표시할 콘텐츠를 배치합니다.`}],methods:[{name:`refresh`,type:`() => void`,description:`현재 뷰포트와 항목을 기준으로 가상화 계산을 예약합니다.`},{name:`flush`,type:`() => VirtualizerOperationResult<VirtualLayoutPlan<ID>>`,relatedTypes:[`type:1474feecd2dd0624`,`type:1cc9dc4b3e03ab8a`],description:`대기 중인 가상화 계산을 즉시 처리하고 배치 결과를 반환합니다.`},{name:`scrollToID`,type:`(
  id: ID,
  alignment?: VirtualScrollAlignment | undefined
) => VirtualizerOperationResult<Point>`,relatedTypes:[`type:c509a3e87ce25e0d`,`type:1474feecd2dd0624`,`type:47f28a62521ba566`],description:`지정한 항목이 보이도록 가로축과 세로축의 스크롤 위치를 조정합니다.`,guideNote:{guide:`virtual-spatial`,name:`scrollToID()`}}]},"type:8283019b1ccc7f92":{declaration:`type ViewportRuler = Omit<RulerProps, 'end' | 'orientation' | 'unit'>`,relatedTypes:[`type:f2a5d25cf5bf6fcf`]},"type:668ff565f19decb6":{declaration:`type ViewAction = 'backward' | 'forward' | 'zoomIn' | 'zoomOut' | 'reset'`,relatedTypes:[]},"type:3c69c7510d941075":{declaration:`export type VirtualErrorCode = CoreErrorCode | VirtualOwnErrorCode`,relatedTypes:[`type:8d008efdafedd382`,`type:0eb69b8741e4b583`]},"type:306bf7ff516192cf":{declaration:`export type VirtualizerScrollportTarget =
  'root' | 'document' | HTMLElement | Document`,relatedTypes:[]},"type:1975b6aa7d21858e":{declaration:`export type VirtualCollectionIDResolver<
  Value,
  ID extends StableID = StableID
> = OwnerVirtualCollectionIDResolver<Value, ID>`,relatedTypes:[`type:a807f85bc3d02e54`,`type:49408e4508061ea2`]},"type:1cc9dc4b3e03ab8a":{declaration:`export interface VirtualLayoutPlan<ID extends StableID = StableID> {
  readonly generation: number
  readonly contentSize: VirtualSize
  readonly viewport: VirtualRect
  readonly renderBounds: VirtualRect
  readonly placements: readonly VirtualPlacement<ID>[]
  readonly anchor: VirtualAnchor<ID> | null
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:d5be8f4f5acef8e7`,`type:e50848138b9bf81f`,`type:2974762c761ee499`,`type:0bd4443c1cd3cbe5`]},"type:0a889fa657a0fe45":{declaration:`export type VirtualExtentEstimate<Value> =
  | number
  | {
      bivarianceHack(value: Value, index: number): number
    }['bivarianceHack']`,relatedTypes:[]},"type:de1578dc271d107e":{declaration:`export interface VirtualListSlotProps<
  Value = unknown,
  ID extends StableID = StableID
> extends VirtualCollectionItemSlotProps<Value, ID> {}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:29070392eb021669`]},"type:1474feecd2dd0624":{declaration:`export type VirtualizerOperationResult<T> = Result<
  T,
  VirtualErrorCode | VirtualizerHostErrorCode
>`,relatedTypes:[`type:d92f39c85a24b151`,`type:3c69c7510d941075`,`type:4ff1ef76a0be65d3`]},"type:c509a3e87ce25e0d":{declaration:`export type VirtualScrollAlignment = 'start' | 'center' | 'end' | 'nearest'`,relatedTypes:[]},"type:9795c48bfdd6d170":{declaration:`export interface VirtualGridSlotProps<
  Value = unknown,
  ID extends StableID = StableID
> extends VirtualCollectionItemSlotProps<Value, ID> {
  readonly row: number
  readonly column: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:29070392eb021669`]},"type:3c1f86c6c31386e9":{declaration:`export interface VirtualMasonrySlotProps<
  Value = unknown,
  ID extends StableID = StableID
> extends VirtualCollectionItemSlotProps<Value, ID> {
  readonly placement: MasonryPlacement<ID>
  readonly lane: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:29070392eb021669`,`type:e829c6eb5d2cfb7b`]},"type:ca80e4d4ab734d64":{declaration:`export interface VirtualLayoutMutation<State> {
  readonly state: State
  readonly scrollDelta: VirtualPoint
  readonly measurementRepair?: VirtualMeasurementRepair
}`,relatedTypes:[`type:4033ad359d8d074b`,`type:04279b711fc2de16`]},"type:1c05dcc88a273c79":{declaration:`export type VirtualSpatialZIndexResolver<Value> =
  | number
  | {
      bivarianceHack(value: Value, index: number): number
    }['bivarianceHack']`,relatedTypes:[]},"type:f1a673f3201371cb":{declaration:`export type VirtualSpatialSizeOwnership = 'declared' | 'mounted'`,relatedTypes:[]},"type:eb728667bed6bf27":{declaration:`export interface VirtualSpatialSlotProps<
  Value = unknown,
  ID extends StableID = StableID
> extends VirtualCollectionItemSlotProps<Value, ID> {
  readonly placement: SpatialPlacement<ID>
  readonly zIndex: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:29070392eb021669`,`type:6d8c4e773ebc4922`]},"type:81d87565cc097ee6":{declaration:`export type VirtualMeasurementResolver<State, ID extends StableID, Measurement> = (
  context: VirtualMeasurementContext<State, ID>
) => Measurement | readonly Measurement[] | null`,relatedTypes:[`type:a807f85bc3d02e54`,`type:4840ec66e030e4fb`]},"type:a5d638d1c26eef29":{declaration:`export type VirtualMeasurementBatchResolver<
  State,
  ID extends StableID,
  Measurement
> = (
  state: State,
  entries: readonly Omit<VirtualMeasurementContext<State, ID>, 'state'>[]
) => readonly Measurement[]`,relatedTypes:[`type:a807f85bc3d02e54`,`type:4840ec66e030e4fb`]},"type:d0c650a01ff143f7":{declaration:`export interface VirtualLayoutStrategy<
  State,
  ID extends StableID,
  Measurement,
  Mutation
> {
  readonly kind: string
  /** The strategy accepts a speculative window and enforces its output budget. */
  readonly supportsPrefetch?: true
  tryQuery(
    state: State,
    input: VirtualQueryInput
  ): VirtualResult<VirtualLayoutPlan<ID>>
  /** Resolve the same anchor as an ordinary viewport query without producing a plan. */
  tryAnchor?(
    state: State,
    viewport: VirtualRect
  ): VirtualResult<VirtualAnchor<ID> | null>
  tryMeasure(
    state: State,
    batch: VirtualMeasurementBatch<Measurement, ID>
  ): VirtualResult<VirtualLayoutMutation<State>>
  tryMutate(
    state: State,
    input: VirtualMutationInput<Mutation, ID>
  ): VirtualResult<VirtualLayoutMutation<State>>
  tryScrollTarget(
    state: State,
    id: ID,
    viewport: VirtualRect,
    alignment?: VirtualScrollAlignment
  ): VirtualResult<VirtualPoint>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:e5d3d79bd5e8b628`,`type:283e73dd7f2537de`,`type:1cc9dc4b3e03ab8a`,`type:e50848138b9bf81f`,`type:0bd4443c1cd3cbe5`,`type:57c49e45ed901986`,`type:ca80e4d4ab734d64`,`type:ca2eb0d2593c54cb`,`type:c509a3e87ce25e0d`,`type:4033ad359d8d074b`],typeSummary:`{ kind, supportsPrefetch?: true, tryQuery(), tryAnchor?(), tryMeasure(), tryMutate(), tryScrollTarget() }`},"type:407377dc4bc61dd2":{declaration:`export interface VirtualizerRootSlotProps {
  readonly state: object
  readonly plan: VirtualLayoutPlan<StableID> | null
  readonly placements: readonly VirtualPlacement<StableID>[]
  scrollTo(
    id: StableID,
    alignment?: VirtualScrollAlignment
  ): VirtualizerOperationResult<VirtualPoint>
  measure(
    measurements: readonly unknown[]
  ): VirtualizerOperationResult<VirtualLayoutMutation<object>>
  mutate(
    mutation: unknown,
    options?: VirtualizerMutationOptions
  ): VirtualizerOperationResult<VirtualLayoutMutation<object>>
  refresh(): void
  refreshItemMeasurements(): void
  flush(): VirtualizerOperationResult<VirtualLayoutPlan<StableID>>
}`,relatedTypes:[`type:1cc9dc4b3e03ab8a`,`type:a807f85bc3d02e54`,`type:2974762c761ee499`,`type:c509a3e87ce25e0d`,`type:1474feecd2dd0624`,`type:4033ad359d8d074b`,`type:ca80e4d4ab734d64`,`type:39fe99fc12e4cec9`],typeSummary:`{ state, plan, placements, scrollTo(), measure(), mutate(), refresh(), refreshItemMeasurements(), … }`},"type:0c15dac8b9755ab9":{declaration:`export type VirtualizerItemSize = 'none' | 'width' | 'height' | 'both'`,relatedTypes:[]},"type:2974762c761ee499":{declaration:`export interface VirtualPlacement<ID extends StableID = StableID> {
  readonly id: ID
  readonly index: number
  readonly rect: VirtualRect
  readonly visible: boolean
  readonly zIndex?: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:e50848138b9bf81f`]},"type:858fd7190b3170e2":{declaration:`export type ValidationTrigger = 'input' | 'blur' | 'submit'`,relatedTypes:[]},"type:6c1f21e8058b5e5b":{declaration:`export type Validation =
  | {
      readonly generation: number
      readonly status: 'idle'
      readonly trigger: null
      readonly intent: null
    }
  | {
      readonly generation: number
      readonly status: Exclude<ValidationStatus, 'idle'>
      readonly trigger: ValidationTrigger
      readonly intent: ValidationIntent
    }`,relatedTypes:[`type:2290b656aba469aa`,`type:858fd7190b3170e2`,`type:f0a8db991b628d27`],typeSummary:`{ generation, status: 'idle', trigger: null, intent: null } | { generation, status, trigger, intent }`},"type:1ee07dab20fc7b3f":{declaration:`export interface VueProfileController<
  State,
  Event,
  Command,
  ControlledValues extends TabularControlledValues = TabularControlledValues
> extends SemanticController<State, Event, Command, ControlledValues> {
  readonly snapshot: Readonly<ShallowRef<State>>
  readonly acceptedViewState: ComputedRef<TabularAcceptedViewState>
  readonly requestState: ComputedRef<TabularRequestState>
}`,relatedTypes:[`type:7d82d6bf68737102`,`type:34bac9fa3750389a`,`type:99ec446c2750c26c`,`type:c93ea7247c6a879e`],typeSummary:`{ snapshot, acceptedViewState, requestState }`},"type:0eb69b8741e4b583":{declaration:`export type VirtualOwnErrorCode =
  | 'extent-index-ceiling-exceeded'
  | 'extent-index-move-invalid'
  | 'extent-index-size-invalid'
  | 'extent-index-splice-invalid'
  | 'extent-index-update-invalid'
  | 'extent-invalid'
  | 'virtual-collection-input-invalid'
  | 'virtual-collection-patch-invalid'
  | 'virtual-lane-policy-invalid'
  | 'virtual-size-policy-invalid'
  | 'virtual-layout-domain-mismatch'
  | 'virtual-layout-generation-exhausted'
  | 'virtual-layout-geometry-invalid'
  | 'virtual-layout-inserted-extents-mismatch'
  | 'virtual-layout-measurement-invalid'
  | 'virtual-layout-measurement-stale'
  | 'virtual-layout-mutation-invalid'
  | 'virtual-layout-region-invalid'
  | 'virtual-layout-region-overlap'
  | 'virtual-layout-scroll-target-invalid'
  | 'virtual-layout-snapshot-invalid'
  | 'virtual-layout-window-mismatch'`,relatedTypes:[],typeSummary:`'extent-index-ceiling-exceeded' | 'extent-index-move-invalid' | 'extent-index-size-invalid' | 'extent-index-splice-invalid' | …`},"type:49408e4508061ea2":{declaration:`export type VirtualCollectionIDResolver<Value, ID extends StableID> = {
  bivarianceHack(value: Value, index: number): ID
}['bivarianceHack']`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:d5be8f4f5acef8e7":{declaration:`export type VirtualSize = Size`,relatedTypes:[`type:5eba9013031be7bf`]},"type:e50848138b9bf81f":{declaration:`export type VirtualRect = Rect`,relatedTypes:[`type:4ae6b4517ea90021`]},"type:0bd4443c1cd3cbe5":{declaration:`export interface VirtualAnchor<ID extends StableID = StableID> {
  readonly id: ID
  readonly viewportOffset: VirtualPoint
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:4033ad359d8d074b`]},"type:29070392eb021669":{declaration:`export interface VirtualCollectionItemSlotProps<
  Value = unknown,
  ID extends StableID = StableID
> {
  readonly value: Value
  readonly id: ID
  readonly index: number
  readonly placement: VirtualPlacement<ID>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:2974762c761ee499`]},"type:4ff1ef76a0be65d3":{declaration:`export type VirtualizerHostErrorCode = 'virtualizer-not-connected'`,relatedTypes:[]},"type:42c25e0dd5e0a792":{declaration:`export interface VirtualIndexedView<T> {
  /** Constant-time cardinality. */
  readonly size: number
  /** Indexed lookup; O(log n) worst-case across Virtual representations. */
  at(index: number): T | undefined
  /** Lazy full traversal in O(n) time without snapshot allocation. */
  iterate(): IterableIterator<T>
  /** Full traversal in O(n) time without snapshot allocation. */
  forEach(callback: (value: T, index: number) => void): void
  /** Explicit immutable snapshot materialization in O(n) time and output space. */
  toArray(): readonly T[]
}`,relatedTypes:[],typeSummary:`{ size, at(), iterate(), forEach(), toArray() }`},"type:4033ad359d8d074b":{declaration:`export type VirtualPoint = Point`,relatedTypes:[`type:47f28a62521ba566`]},"type:04279b711fc2de16":{declaration:`export interface VirtualMeasurementRepair {
  readonly x?: VirtualMeasurementShrink
  readonly y?: VirtualMeasurementShrink
}`,relatedTypes:[`type:9d8a6afc0f4d0c3f`]},"type:4840ec66e030e4fb":{declaration:`export interface VirtualMeasurementContext<State, ID extends StableID> {
  readonly element: HTMLElement
  readonly entry: ResizeObserverEntry
  readonly placement: VirtualPlacement<ID>
  readonly state: State
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:2974762c761ee499`]},"type:e5d3d79bd5e8b628":{declaration:`export interface VirtualQueryInput {
  readonly viewport: VirtualRect
  readonly overscan?: number | Partial<VirtualInsets>
  /** Speculative expansion. If it exceeds the item budget, use the ordinary bounds. */
  readonly prefetch?: {
    readonly overscan: Partial<VirtualInsets>
    readonly maxItems: number
  }
  /** Recent contraction samples for a bounded render window repair. */
  readonly measurementRepair?: VirtualMeasurementRepair
}`,relatedTypes:[`type:e50848138b9bf81f`,`type:5c8c758235d116fa`,`type:04279b711fc2de16`],typeSummary:`{ viewport, overscan?, prefetch?, measurementRepair? }`},"type:283e73dd7f2537de":{declaration:`export type VirtualResult<
  T,
  Code extends VirtualErrorCode = VirtualErrorCode
> = Result<T, Code>`,relatedTypes:[`type:3c69c7510d941075`,`type:d92f39c85a24b151`]},"type:57c49e45ed901986":{declaration:`export interface VirtualMeasurementBatch<
  Measurement,
  ID extends StableID = StableID
> {
  readonly generation: number
  readonly measurements: readonly Measurement[]
  readonly anchor?: VirtualAnchor<ID> | null
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:0bd4443c1cd3cbe5`]},"type:ca2eb0d2593c54cb":{declaration:`export interface VirtualMutationInput<Mutation, ID extends StableID = StableID> {
  readonly mutation: Mutation
  readonly anchor?: VirtualAnchor<ID> | null
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:0bd4443c1cd3cbe5`]},"type:39fe99fc12e4cec9":{declaration:`export interface VirtualizerMutationOptions {
  /** Reconfigures native item observations after the new layout is accepted. */
  readonly measureItems?: boolean
}`,relatedTypes:[]},"type:15d3a60f73e19c76":{declaration:`export type VirtualScrollport = HTMLElement | Document`,relatedTypes:[]},"type:5c8c758235d116fa":{declaration:`export type VirtualInsets = Insets`,relatedTypes:[`type:bec6e7482cd51976`]},"type:a0f98c7928640e18":{declaration:`export type VirtualViewportReader = (scrollport: VirtualScrollport) => VirtualRect`,relatedTypes:[`type:15d3a60f73e19c76`,`type:e50848138b9bf81f`]},"type:5438b3037efe4ee1":{declaration:`export type VirtualScrollWriter = (
  scrollport: VirtualScrollport,
  point: VirtualPoint
) => void`,relatedTypes:[`type:15d3a60f73e19c76`,`type:4033ad359d8d074b`]},"type:52aea13dc7eea6a8":{declaration:`export interface VirtualizerEnvironment {
  requestFrame(callback: FrameRequestCallback): number
  cancelFrame(handle: number): void
  createResizeObserver(callback: ResizeObserverCallback): ResizeObserver
}`,relatedTypes:[]},"type:ab873b3fd4a17587":{declaration:`export type VirtualizerErrorHandler = NonNullable<
  VirtualizerOptions<unknown, StableID, unknown, unknown>['onError']
>`,relatedTypes:[`type:875ad8bad9b068e8`,`type:a807f85bc3d02e54`]},"type:b86e49211825f08e":{declaration:`export interface VirtualizerConnection<
  State,
  ID extends StableID,
  Measurement,
  Mutation
> {
  getState(): State
  getPlan(): VirtualLayoutPlan<ID>
  setState(state: State): DOMVirtualResult<VirtualLayoutPlan<ID>>
  setOverscan(
    overscan?: number | Partial<VirtualInsets>
  ): DOMVirtualResult<VirtualLayoutPlan<ID>>
  setViewportInsets(
    viewportInsets?: number | Partial<VirtualInsets>
  ): DOMVirtualResult<VirtualLayoutPlan<ID>>
  registerFrame(element: HTMLElement): () => void
  registerItem(element: HTMLElement, id: ID): () => void
  measure(
    measurements: readonly Measurement[]
  ): DOMVirtualResult<VirtualLayoutMutation<State>>
  mutate(
    mutation: Mutation,
    options?: VirtualizerMutationOptions
  ): DOMVirtualResult<VirtualLayoutMutation<State>>
  /** Returns the accepted physical point. If pending measurements change the
   * physical range, settlement follows the plan's surface-size commit.
   * Measured targets retain alignment until independent scrolling, state
   * replacement, target removal, or disconnection. */
  scrollTo(
    id: ID,
    alignment?: VirtualScrollAlignment
  ): DOMVirtualResult<VirtualPoint>
  refresh(): void
  /** Lets a renderer settle a deferred correction after it applies the plan's size. */
  settleSurface(): void
  /** Refreshes native observations after a measurement context changes. */
  refreshItemMeasurements(): void
  flush(): DOMVirtualResult<VirtualLayoutPlan<ID>>
  disconnect(): void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:1cc9dc4b3e03ab8a`,`type:27f1e486e1153f31`,`type:5c8c758235d116fa`,`type:ca80e4d4ab734d64`,`type:39fe99fc12e4cec9`,`type:c509a3e87ce25e0d`,`type:4033ad359d8d074b`],typeSummary:`{ getState(), getPlan(), setState(), setOverscan(), setViewportInsets(), registerFrame(), registerItem(), measure(), … }`},"type:f0a8db991b628d27":{declaration:`export type ValidationIntent = 'interaction' | 'submission'`,relatedTypes:[]},"type:2290b656aba469aa":{declaration:`export type ValidationStatus = 'idle' | 'validating' | 'valid' | 'invalid'`,relatedTypes:[]},"type:9d8a6afc0f4d0c3f":{declaration:`export interface VirtualMeasurementShrink {
  readonly previous: number
  readonly measured: number
}`,relatedTypes:[]},"type:875ad8bad9b068e8":{declaration:`export interface VirtualizerOptions<
  State,
  ID extends StableID,
  Measurement,
  Mutation
> {
  readonly scrollport: VirtualScrollport
  readonly surface: HTMLElement
  readonly state: State
  readonly strategy: VirtualLayoutStrategy<State, ID, Measurement, Mutation>
  /** Base distance outside the viewport. Participating strategies can reserve more in the direction of native scroll. A zero side disables its reservation. */
  readonly overscan?: number | Partial<VirtualInsets>
  readonly viewportInsets?: number | Partial<VirtualInsets>
  readonly measure?: VirtualMeasurementResolver<State, ID, Measurement>
  /** Resolves current observer entries together instead of calling measure per item. */
  readonly measureBatch?: VirtualMeasurementBatchResolver<State, ID, Measurement>
  /** Initially observe registered items when a resolver is available. Defaults to true. */
  readonly measureItems?: boolean
  readonly readViewport?: VirtualViewportReader
  readonly writeScroll?: VirtualScrollWriter
  readonly environment?: VirtualizerEnvironment
  readonly onPlanChange?: (
    plan: VirtualLayoutPlan<ID>,
    connection: VirtualizerConnection<State, ID, Measurement, Mutation>
  ) => void
  readonly onStateChange?: (state: State) => void
  readonly onError?: (error: SectileError<VirtualErrorCode>) => void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:15d3a60f73e19c76`,`type:d0c650a01ff143f7`,`type:5c8c758235d116fa`,`type:81d87565cc097ee6`,`type:a5d638d1c26eef29`,`type:a0f98c7928640e18`,`type:5438b3037efe4ee1`,`type:52aea13dc7eea6a8`,`type:1cc9dc4b3e03ab8a`,`type:b86e49211825f08e`,`type:cf4337478b28377d`,`type:3c69c7510d941075`],typeSummary:`{ scrollport, surface, state, strategy, overscan?, viewportInsets?, measure?, measureBatch?, … }`}}})))()}n();export{t as default};