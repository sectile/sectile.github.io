import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={"media-gesture":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`제스처를 받을 요소를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`],guideNote:{guide:`media-gesture`,name:`as`}},{name:`as-child`,type:`boolean | undefined`,description:`기본 슬롯에 배치한 단일 요소에 제스처를 연결합니다.`,guideNote:{guide:`media-gesture`,name:`as-child`}},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`start`,type:`(input: {
  readonly pointerType: string
  readonly point: Point
}) => boolean`,required:!0,description:"포인터의 시작 위치를 받습니다. `true`를 반환하면 제스처에 참여합니다.",relatedTypes:[`type:47f28a62521ba566`],guideNote:{guide:`media-gesture`,name:`start`}},{name:`admit-pointer`,type:`((input: MediaPointerAdmission) => boolean) | undefined`,description:`대상과 포인터 유형을 받아 제스처에 사용할 입력인지 결정합니다. 기본 동작은 링크나 입력 등 자체 조작이 있는 요소를 보호합니다.`,relatedTypes:[`media-pointer-admission`],guideNote:{guide:`media-gesture`,name:`admit-pointer`}},{name:`drag-threshold`,type:`number | undefined`,description:"드래그로 인식하기까지 필요한 이동 거리입니다. 기본값은 `4px`입니다.",guideNote:{guide:`media-gesture`,name:`drag-threshold`}},{name:`@gesture-end`,eventName:`gestureEnd`,type:`(reason: MediaGestureEnd) => any`,description:`드래그나 핀치가 끝나면 종료 사유를 전달합니다.`,relatedTypes:[`media-gesture-end`],guideNote:{guide:`media-gesture`,name:`@gesture-end`}},{name:`@gesture-move`,eventName:`gestureMove`,type:`(input: MediaGestureInput) => any`,description:`드래그와 핀치 중 이전 좌표와 현재 좌표를 전달합니다. 요소 이동이나 확대 배율은 호출부에서 정합니다.`,relatedTypes:[`media-gesture-input`],guideNote:{guide:`media-gesture`,name:`@gesture-move`}},{name:`#default`,type:`(
  state: Pick<UseMediaGestureReturn, 'cancel' | 'measure'> & {
    error: MediaGestureErrorCode | undefined
  }
) => unknown`,relatedTypes:[`type:a99785236ad7f336`,`type:42d780fda1127f8a`],description:`진행 중인 제스처를 취소하는 cancel, 대상과 좌표를 측정하는 measure, 연결 오류 error를 받습니다.`,guideNote:{guide:`media-gesture`,name:`#default`},typeSummary:`(state: Pick<UseMediaGestureReturn, 'cancel' | 'measure'> & { error }) => unknown`}],methods:[]},"media-gesture-end":{declaration:`export type MediaGestureEnd =
  | 'complete'
  | 'cancel'
  | 'capture-lost'
  | 'blur'
  | 'hidden'
  | 'manual'
  | 'disconnect'
  | 'unavailable'`,type:`MediaGestureEnd`,relatedTypes:[]},"media-gesture-input":{declaration:`export type MediaGestureInput =
  | {
      readonly kind: 'drag'
      readonly before: Point
      readonly after: Point
    }
  | {
      readonly kind: 'pinch'
      readonly before: readonly [Point, Point]
      readonly after: readonly [Point, Point]
    }`,type:`MediaGestureInput`,description:`드래그나 핀치에서 포인터의 이전 위치와 현재 위치를 뷰포트 좌표로 전달합니다.`,relatedTypes:[`type:47f28a62521ba566`],typeSummary:`{ kind: 'drag', before, after } | { kind: 'pinch', before, after }`},"media-gesture-options":{declaration:`export interface MediaGestureOptions extends Omit<MediaGestureOptions, 'element'> {
  readonly element: Readonly<Ref<HTMLElement | null>>
  readonly active?: Readonly<Ref<boolean>>
}`,type:`UseMediaGestureOptions`,relatedTypes:[`type:cec4bb672c9a1208`]},"media-pointer-admission":{declaration:`export interface MediaPointerAdmission {
  readonly origin: Element
  readonly pointerType: string
  readonly point: Point
  readonly protectedOrigin: boolean
}`,type:`MediaPointerAdmission`,relatedTypes:[`type:47f28a62521ba566`]},menu:{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`default-highlighted-value`,type:`string | null | undefined`,description:`강조 항목을 외부에서 제어하지 않을 때 처음 강조할 값을 지정합니다.`},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`@invoke`,eventName:`invoke`,type:`(_value: string) => any`,description:`실행한 명령의 id를 반환합니다.`,guideNote:{guide:`menu`,name:`@invoke`}},{name:`text-value`,type:`((id: string) => string) | undefined`,description:`텍스트 기반 항목 탐색과 필터링에 사용할 값을 지정합니다.`},{name:`@update:open`,eventName:`update:open`,type:`(_value: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`is-item-disabled`,type:`((id: string) => boolean) | undefined`,description:"콜백이 `true`를 반환한 항목을 비활성화합니다."},{name:`items`,type:`readonly Command[]`,required:!0,description:`id와 parentID로 명령을 배치합니다. label은 명령 이름, icon은 이름 앞의 아이콘입니다.`,relatedTypes:[`type:afcc8f2979f90388`],guideNote:{guide:`menu`,name:`items`}},{name:`trigger-label`,type:`string | undefined`,description:`팝업을 여는 트리거의 접근성 이름을 지정합니다.`},{name:`actions`,type:`Readonly<Record<string, ActionBinding>> | undefined`,description:`명령을 식별자별로 매핑해 각 항목에서 실행할 동작을 지정합니다.`,relatedTypes:[`action-binding`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`#default`,type:`(props: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trigger`,type:`(state: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`팝업을 열거나 실행할 트리거를 직접 구성합니다.`}],methods:[]},menubar:{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`default-highlighted-value`,type:`string | null | undefined`,description:`강조 항목을 외부에서 제어하지 않을 때 처음 강조할 값을 지정합니다.`},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`@invoke`,eventName:`invoke`,type:`(_value: string) => any`,description:`항목을 실행하면 해당 항목의 값을 전달합니다.`},{name:`text-value`,type:`((id: string) => string) | undefined`,description:`각 id의 이름을 키보드 탐색에 사용할 텍스트로 변환합니다.`,guideNote:{guide:`menubar`,name:`text-value`}},{name:`@update:open`,eventName:`update:open`,type:`(_value: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`is-item-disabled`,type:`((id: string) => boolean) | undefined`,description:"콜백이 `true`를 반환한 항목을 비활성화합니다."},{name:`items`,type:`readonly Command[]`,required:!0,description:`id와 parentID로 최상위 메뉴와 하위 명령을 구성합니다. icon으로 명령 이름 앞에 아이콘을 표시합니다.`,relatedTypes:[`type:afcc8f2979f90388`],guideNote:{guide:`menubar`,name:`items`}},{name:`trigger-label`,type:`string | undefined`,description:`팝업을 여는 트리거의 접근성 이름을 지정합니다.`},{name:`actions`,type:`Readonly<Record<string, ActionBinding>> | undefined`,description:`명령을 식별자별로 매핑해 각 항목에서 실행할 동작을 지정합니다.`,relatedTypes:[`action-binding`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`#default`,type:`(props: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trigger`,type:`(state: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`팝업을 열거나 실행할 트리거를 직접 구성합니다.`}],methods:[]},"menu-button":{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`shift`,type:`boolean | undefined`,description:`팝업을 열린 방향에 수직인 축에서 이동해 경계 안에 맞춥니다. 이 옵션은 avoid-collisions의 이동 설정을 덮어씁니다.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`default-highlighted-value`,type:`string | null | undefined`,description:`강조 항목을 외부에서 제어하지 않을 때 처음 강조할 값을 지정합니다.`},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`@invoke`,eventName:`invoke`,type:`(_value: string) => any`,description:`누른 메뉴 항목의 id를 받습니다.`,guideNote:{guide:`menu-button`,name:`@invoke`}},{name:`open`,type:`boolean | undefined`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`지정한 방향에 공간이 부족하면 반대쪽도 검토합니다. 이 옵션은 avoid-collisions의 뒤집기 설정을 덮어씁니다.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`text-value`,type:`((id: string) => string) | undefined`,description:`텍스트 기반 항목 탐색과 필터링에 사용할 값을 지정합니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(_reason: PopupCloseReason) => any`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(_value: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`is-item-disabled`,type:`((id: string) => boolean) | undefined`,description:"콜백이 `true`를 반환한 항목을 비활성화합니다."},{name:`items`,type:`readonly Command[]`,required:!0,description:`버튼에서 열리는 메뉴의 명령입니다. 각 항목에 label, icon, shortcut을 지정할 수 있습니다.`,relatedTypes:[`type:afcc8f2979f90388`],guideNote:{guide:`menu-button`,name:`items`}},{name:`trigger-label`,type:`string | undefined`,description:`팝업을 여는 트리거의 접근성 이름을 지정합니다.`},{name:`actions`,type:`Readonly<Record<string, ActionBinding>> | undefined`,description:`명령을 식별자별로 매핑해 각 항목에서 실행할 동작을 지정합니다.`,relatedTypes:[`action-binding`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`trigger-icon`,type:`Component | undefined`,description:`기본 열기 버튼의 텍스트 앞에 표시할 아이콘입니다.`,guideNote:{guide:`menu-button`,name:`trigger-icon`,example:`menu-button-icons`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`#default`,type:`(props: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trigger`,type:`(state: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`팝업을 열거나 실행할 트리거를 직접 구성합니다.`}],methods:[]},"menu-button-content":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`트리거 또는 현재 값에 연결된 콘텐츠를 담습니다.`}],methods:[]},"menu-button-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`variant`,type:`"outline" | "soft" | undefined`,description:`컴포넌트의 시각적 강조 방식을 선택합니다.`},{name:`icon`,type:`Component | undefined`,description:`텍스트와 함께 표시할 아이콘을 지정합니다.`},{name:`loading`,type:`boolean | undefined`,description:`요청을 처리 중인 상태를 표시합니다.`},{name:`#default`,type:`(state: MenuRootSlotProps) => unknown`,relatedTypes:[`type:18f3cee75095dc2b`],description:`컨트롤을 실행하거나 콘텐츠를 여는 버튼입니다.`},{name:`#leading`,type:`() => unknown`,description:`가로 배치의 시작 쪽에 콘텐츠나 동작을 배치합니다.`},{name:`#trailing`,type:`() => unknown`,description:`가로 배치의 끝 쪽에 콘텐츠나 동작을 배치합니다.`}],methods:[]},"menu-item":{members:[{name:`value`,type:`string`,required:!0,description:`메뉴를 실행할 때 전달되는 명령 항목의 값을 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`prefetch`,type:`boolean | undefined`,description:`내부 목적지로 이동하기 전에 라우트 리소스를 미리 불러올지 지정합니다.`},{name:`prefetch-on`,type:`PrefetchTrigger | Partial<Record<PrefetchTrigger, boolean>> | undefined`,description:`내부 목적지의 라우트 리소스를 미리 불러올 조건을 지정합니다.`,relatedTypes:[`type:2123fe32ae08a093`]},{name:`no-prefetch`,type:`boolean | undefined`,description:`내부 목적지의 라우트 리소스를 미리 불러오는 동작을 끕니다.`},{name:`icon`,type:`Component | undefined`,description:`명령 이름 앞에 표시할 Vue 아이콘 컴포넌트입니다.`,guideNote:{guide:`context-menu`,name:`MenuItem.icon`}},{name:`tone`,type:`"danger" | undefined`,description:"`danger`로 지정하면 삭제 같은 명령이 위험 색상으로 표시됩니다.",guideNote:{guide:`context-menu`,name:`MenuItem.tone`}},{name:`href`,type:`string | undefined`,description:`링크가 이동할 URL을 지정합니다.`},{name:`to`,type:`LinkDestination | undefined`,description:`이동할 내부 라우트의 경로나 위치 객체를 지정합니다.`,relatedTypes:[`type:00d819cd5eb6c4fd`]},{name:`external`,type:`boolean | undefined`,description:`목적지를 외부 링크로 처리합니다.`},{name:`replace`,type:`boolean | undefined`,description:`내부 이동 시 브라우저 방문 기록의 현재 항목을 교체합니다.`},{name:`#default`,type:`(state: MenuItemSlotProps) => unknown`,relatedTypes:[`type:d748f5e8dda38a9f`],description:`루트에 등록된 값 하나를 표시하고 상호작용을 연결합니다.`},{name:`#leading`,type:`(state: MenuItemSlotProps) => unknown`,relatedTypes:[`type:d748f5e8dda38a9f`],description:`상태에 따라 바뀌는 아이콘이나 사용자 정의 아이콘을 넣습니다.`,guideNote:{guide:`context-menu`,name:`MenuItem #leading`}},{name:`#trailing`,type:`(state: MenuItemSlotProps) => unknown`,relatedTypes:[`type:d748f5e8dda38a9f`],description:`가로 배치의 끝 쪽에 콘텐츠나 동작을 배치합니다.`}],methods:[]},"menu-item-link":{members:[{name:`external`,type:`boolean | undefined`,description:`목적지를 외부 링크로 처리합니다.`},{name:`replace`,type:`boolean | undefined`,description:`내부 이동 시 브라우저 방문 기록의 현재 항목을 교체합니다.`},{name:`prefetch`,type:`boolean | undefined`,description:`내부 목적지로 이동하기 전에 라우트 리소스를 미리 불러올지 지정합니다.`},{name:`no-prefetch`,type:`boolean | undefined`,description:`내부 목적지의 라우트 리소스를 미리 불러오는 동작을 끕니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`icon`,type:`Component | undefined`,description:`텍스트와 함께 표시할 아이콘을 지정합니다.`},{name:`href`,type:`string | undefined`,description:`링크가 이동할 URL을 지정합니다.`},{name:`to`,type:`LinkDestination | undefined`,description:`이동할 내부 라우트의 경로나 위치 객체를 지정합니다.`,relatedTypes:[`type:00d819cd5eb6c4fd`]},{name:`prefetch-on`,type:`PrefetchTrigger | Partial<Record<PrefetchTrigger, boolean>> | undefined`,description:`내부 목적지의 라우트 리소스를 미리 불러올 조건을 지정합니다.`,relatedTypes:[`type:2123fe32ae08a093`]},{name:`as`,type:`string | Component | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`},{name:`value`,type:`string`,required:!0,description:`이 링크를 메뉴의 항목으로 식별할 값을 지정합니다.`},{name:`#default`,type:`(state: MenuItemSlotProps) => VNodeChild`,relatedTypes:[`type:d748f5e8dda38a9f`],description:`메뉴에서 주소로 이동하는 항목입니다. 내부 라우트나 외부 URL을 연결합니다.`}],methods:[]},"menu-separator":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`}],methods:[]},"menu-sub-content":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`for`,type:`string`,required:!0,description:`이 콘텐츠가 속한 상위 메뉴 id입니다.`,guideNote:{guide:`menubar`,name:`Content for`}},{name:`#default`,type:`(props: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`상위 메뉴 항목에서 열린 하위 명령을 담습니다.`}],methods:[]},meter:{members:[{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`value`,type:`string | number`,required:!0,description:`구간 안에서 나타낼 측정값입니다.`,guideNote:{guide:`meter`,name:`value`}},{name:`max`,type:`string | number | undefined`,description:`측정 범위의 최댓값입니다.`,guideNote:{guide:`meter`,name:`max`}},{name:`format-value`,type:`MeterValueFormatter | undefined`,description:`현재 값을 화면이나 보조 기술에 표시할 문자열로 변환합니다.`,relatedTypes:[`type:c10e0e850a2920ec`]},{name:`min`,type:`string | number | undefined`,description:`측정 범위의 최솟값입니다.`,guideNote:{guide:`meter`,name:`min`}},{name:`low`,type:`string | number | undefined`,description:`측정값을 낮은 구간으로 판단하는 경계입니다.`,guideNote:{guide:`meter`,name:`low`}},{name:`high`,type:`string | number | undefined`,description:`측정값을 높은 구간으로 판단하는 경계입니다.`,guideNote:{guide:`meter`,name:`high`}},{name:`optimum`,type:`string | number | undefined`,description:`측정 범위에서 가장 바람직한 값을 지정합니다.`,guideNote:{guide:`meter`,name:`optimum`}},{name:`#footer`,type:`(state: MeterRootSlotProps) => VNodeChild`,relatedTypes:[`type:8f8125ecbac88e71`],description:`측정값 아래에 상태나 기준값을 표시합니다. 현재 구간은 zone으로 받습니다.`,guideNote:{guide:`meter`,name:`#footer`,example:`meter-optimum`}}],methods:[]},"meter-group":{members:[{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`items`,type:`readonly MeterGroupEntry[]`,required:!0,description:`구간별 id, 이름, 값의 배열을 전달합니다.`,relatedTypes:[`type:4d0d35e05d6973b7`],guideNote:{guide:`meter-group`,name:`items`}},{name:`max`,type:`string | number | undefined`,description:`전체 눈금의 크기입니다.`,guideNote:{guide:`meter-group`,name:`max`}},{name:`format-value`,type:`MeterGroupValueFormatter | undefined`,description:`개별 구간의 값을 표시할 형식을 지정합니다.`,relatedTypes:[`type:6676f60fd22499dd`],guideNote:{guide:`meter-group`,name:`format-value`}},{name:`low`,type:`string | number | undefined`,description:`측정값이 낮은 구간에 해당하는지 판단할 경계를 지정합니다.`},{name:`high`,type:`string | number | undefined`,description:`측정값이 높은 구간에 해당하는지 판단할 경계를 지정합니다.`},{name:`optimum`,type:`string | number | undefined`,description:`측정 범위에서 바람직한 값으로 표시할 기준을 지정합니다.`},{name:`format-total`,type:`MeterGroupTotalFormatter | undefined`,description:`모든 구간의 합계를 표시할 형식을 지정합니다.`,relatedTypes:[`type:514e32cea81d2a77`],guideNote:{guide:`meter-group`,name:`format-total`}},{name:`#legend`,type:`(state: MeterGroupRootSlotProps) => VNodeChild`,relatedTypes:[`type:9162e8c9d324a47b`],description:`segments를 받아 범례의 항목 내용을 조합합니다.`,guideNote:{guide:`meter-group`,name:`#legend`}},{name:`#footer`,type:`(state: MeterGroupRootSlotProps) => VNodeChild`,relatedTypes:[`type:9162e8c9d324a47b`],description:`범례 아래에 전체 사용량의 상태를 표시합니다.`,guideNote:{guide:`meter-group`,name:`#footer`,example:`meter-group-threshold`}}],methods:[]},"multi-thumb-slider":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`multi-thumb-slider`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`readonly (string | number)[] | undefined`,description:`손잡이별 현재 값을 배열로 연결합니다.`,guideNote:{guide:`multi-thumb-slider`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`multi-thumb-slider`,name:`readonly`}},{name:`default-value`,type:`readonly (string | number)[] | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_values: readonly string[]) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`orientation`,type:`"horizontal" | "vertical" | undefined`,description:`항목이나 조작 영역의 가로 또는 세로 방향을 지정합니다.`},{name:`step`,type:`string | number | undefined`,description:`값을 한 단계 조작할 때 적용할 간격을 지정합니다.`},{name:`direction`,type:`"ltr" | "rtl" | undefined`,description:`가로 트랙에서 값이 커지는 방향을 지정합니다. 포인터 조작과 <kbd>←</kbd> 또는 <kbd>→</kbd>에 함께 적용합니다.`,guideNote:{guide:`multi-thumb-slider`,name:`direction`}},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`max`,type:`string | number | undefined`,description:`입력하거나 선택할 수 있는 가장 큰 값을 지정합니다.`},{name:`format-value`,type:`((value: string, id: string) => string) | undefined`,description:`현재 값을 화면이나 보조 기술에 표시할 문자열로 변환합니다.`},{name:`min`,type:`string | number | undefined`,description:`입력하거나 선택할 수 있는 가장 작은 값을 지정합니다.`},{name:`thumbs`,type:`readonly string[]`,required:!0,description:`각 손잡이의 식별자를 값 배열과 같은 순서로 등록합니다.`,guideNote:{guide:`multi-thumb-slider`,name:`thumbs`}},{name:`get-thumb-label`,type:`((id: string) => string) | undefined`,description:`스크린 리더가 각 손잡이를 ‘최소 금액’, ‘최대 금액’처럼 구분해 읽을 이름을 제공합니다.`,guideNote:{guide:`multi-thumb-slider`,name:`get-thumb-label`}},{name:`min-gap`,type:`number | undefined`,description:`두 손잡이 사이에 유지할 최소 간격을 스텝 수로 지정합니다.`,guideNote:{guide:`multi-thumb-slider`,name:`min-gap`}},{name:`allow-cross`,type:`boolean | undefined`,description:`슬라이더 손잡이가 서로의 위치를 지나갈 수 있게 합니다.`},{name:`#default`,type:`(props: MultiThumbSliderRootSlotProps) => VNodeChild`,relatedTypes:[`type:83fe6abad2e7e2c5`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"type:2da9cdb8117b1758":{declaration:`type MarkStyleKind = keyof ChartMarkStyles`,relatedTypes:[`type:5d168420a4b498ad`]},"type:42d780fda1127f8a":{declaration:`export type MediaGestureErrorCode =
  'dom.media-gesture-invalid' | 'dom.media-gesture-unavailable'`,relatedTypes:[]},"type:cec4bb672c9a1208":{declaration:`export interface MediaGestureOptions {
  readonly element: HTMLElement
  /** Explicit pointer admission, including protected native controls. Wheel protection is unchanged. */
  readonly admitPointer?: (input: MediaPointerAdmission) => boolean
  /** Client-pixel claim distance. Defaults to 4 with explicit admission, otherwise 0. */
  readonly dragThreshold?: number
  readonly onStart: (input: {
    readonly pointerType: string
    readonly point: Point
  }) => boolean
  readonly onMove: (input: MediaGestureInput) => void
  readonly onEnd?: (reason: MediaGestureEnd) => void
  /** Opt-in unmodified vertical wheel input. Return true to consume the native action. */
  readonly onWheel?: (input: MediaWheelInput) => boolean
}`,relatedTypes:[`media-pointer-admission`,`type:47f28a62521ba566`,`media-gesture-input`,`media-gesture-end`,`type:410a96d18d54bb1b`],typeSummary:`{ element, admitPointer?(), dragThreshold?, onStart(), onMove(), onEnd?(), onWheel?() }`},"type:f83bf0f651f61f4c":{declaration:`export interface MenuMessages {
  /** Trigger text of a menu button without a trigger label. */
  readonly menu: string
  /** Name of the command palette search field and results. */
  readonly search: string
  readonly searching: string
  readonly noResults: string
  /** A command palette group whose search failed. */
  readonly searchFailed: (group: string) => string
  readonly retry: string
  /** Footer hint next to the arrow keys of the command palette dialog. */
  readonly navigate: string
  /** Footer action that opens the highlighted command. */
  readonly open: string
  /** Footer action that closes the command palette dialog. */
  readonly close: string
}`,relatedTypes:[],typeSummary:`{ menu, search, searching, noResults, searchFailed(), retry, navigate, open, … }`},"type:18f3cee75095dc2b":{declaration:`export interface MenuRootSlotProps {
  readonly open: boolean
  readonly highlightedValue: string | null
  readonly openPath: readonly string[]
  readonly disabled: boolean
  readonly model: MenuModel<string>
  readonly presentation: DOMLayerPresentationSnapshot | undefined
}`,relatedTypes:[`type:f0142eb2359d02b8`,`type:7252064368012d86`]},"type:d748f5e8dda38a9f":{declaration:`export interface MenuItemSlotProps {
  readonly value: string
  readonly highlighted: boolean
  readonly open: boolean
  readonly disabled: boolean
  readonly branch: boolean
}`,relatedTypes:[]},"type:c10e0e850a2920ec":{declaration:`export type MeterValueFormatter = (value: string) => string`,relatedTypes:[]},"type:8f8125ecbac88e71":{declaration:`export interface MeterRootSlotProps {
  readonly value: string
  readonly min: string
  readonly max: string
  readonly low: string
  readonly high: string
  readonly optimum: string
  readonly valueText: string
  readonly percentage: number
  readonly zone: 'optimum' | 'suboptimal' | 'even-less-good'
}`,relatedTypes:[],typeSummary:`{ value, min, max, low, high, optimum, valueText, percentage, … }`},"type:4d0d35e05d6973b7":{declaration:`export interface MeterGroupEntry {
  readonly id: string
  readonly value: number | string
  readonly label: string
}`,relatedTypes:[]},"type:6676f60fd22499dd":{declaration:`export type MeterGroupValueFormatter = (
  value: string,
  entry: MeterGroupEntry
) => string`,relatedTypes:[`type:4d0d35e05d6973b7`]},"type:514e32cea81d2a77":{declaration:`export type MeterGroupTotalFormatter = (total: string, max: string) => string`,relatedTypes:[]},"type:9162e8c9d324a47b":{declaration:`export interface MeterGroupRootSlotProps {
  readonly segments: readonly MeterGroupSegmentSlotProps[]
  readonly max: string
  readonly total: string
  readonly remaining: string
  readonly percentage: number
  readonly zone: 'optimum' | 'suboptimal' | 'even-less-good'
  readonly valueText: string
}`,relatedTypes:[`type:746e351b3bd6c9f6`]},"type:83fe6abad2e7e2c5":{declaration:`export interface MultiThumbSliderRootSlotProps {
  readonly values: readonly string[]
  readonly percentages: readonly number[]
  readonly activeThumb: string | null
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[]},"type:663da753f5e9d340":{declaration:`export interface MasonryLayoutState<
  ID extends StableID = StableID,
  Policy extends MasonryMeasurementPolicy = MasonryMeasurementPolicy
> {
  readonly [masonryLayoutStateBrand]: true
  readonly domain: Sequence<ID>
  readonly extents: ExtentIndex
  readonly axis: LinearAxis
  readonly flow: LinearFlow
  readonly laneCount: number
  readonly laneExtent: number
  readonly laneGap: number
  readonly itemGap: number
  readonly placementPolicy: MasonryPlacementPolicy
  readonly measurementPolicy: Policy
  readonly maxLanes: number
  readonly generation: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c478291e077087cb`,`type:2680f080e8126207`,`type:65302c03e9c26494`,`type:b33c6344b36814f6`,`type:ad3824762e38a77c`,`type:1bb9ae5584a5e8ec`],typeSummary:`{ domain, extents, axis, flow, laneCount, laneExtent, laneGap, itemGap, … }`},"type:c478291e077087cb":{declaration:`export type MasonryMeasurementPolicy = 'repack' | 'preserve-lanes'`,relatedTypes:[]},"type:e5d4f1e26d66a88c":{declaration:`interface MediaGestureMethods {
  cancel(): void
  measure(): Result<MediaViewportMeasurement<readonly []>, MediaGestureErrorCode>
  measure<const Points extends readonly Point[]>(
    points: Points
  ): Result<MediaViewportMeasurement<Points>, MediaGestureErrorCode>
}`,relatedTypes:[`type:d92f39c85a24b151`,`type:8f2b27917fd86979`,`type:42d780fda1127f8a`,`type:47f28a62521ba566`]},"type:410a96d18d54bb1b":{declaration:`export interface MediaWheelInput {
  readonly anchor: Point
  readonly delta: number
  readonly viewport: Size
}`,relatedTypes:[`type:47f28a62521ba566`,`type:5eba9013031be7bf`]},"type:3b9270359b89c4e3":{declaration:`export interface MenuRootProps {
  readonly items: readonly MenuItemDefinition<string>[]
  readonly disabledItems?: readonly string[]
  readonly disabled?: boolean
  readonly defaultHighlightedValue?: string | null
  readonly label?: string
  readonly textValue?: (id: string) => string
  readonly policies?: MenuPolicies<string>
  readonly as?: PrimitiveAs
  readonly asChild?: boolean
}`,relatedTypes:[`type:f8984eddfd8db417`,`type:d6d2cf4d6c3b3271`,`type:8933574f9c5ef02f`],typeSummary:`{ items, disabledItems?, disabled?, defaultHighlightedValue?, label?, textValue?(), policies?, as?, … }`},"type:f0142eb2359d02b8":{declaration:`export interface MenuModel<ID extends StableID = StableID> {
  readonly tree: Tree<ID>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:70eb497628cb76ca`]},"type:852acb7c47e404af":{declaration:`type MenuNodes = NavigationMenuRootProps['items']`,relatedTypes:[`type:2af28e189e2a0b3e`]},"type:746e351b3bd6c9f6":{declaration:`export interface MeterGroupSegmentSlotProps {
  readonly id: string
  readonly label: string
  readonly value: string
  readonly valueText: string
  readonly start: string
  readonly end: string
  readonly percentage: number
  readonly startPercentage: number
  readonly endPercentage: number
}`,relatedTypes:[],typeSummary:`{ id, label, value, valueText, start, end, percentage, startPercentage, … }`},"type:1bb9ae5584a5e8ec":{declaration:`export type MasonryPlacementPolicy = 'shortest' | 'round-robin'`,relatedTypes:[]},"type:e829c6eb5d2cfb7b":{declaration:`export interface MasonryPlacement<
  ID extends StableID = StableID
> extends VirtualPlacement<ID> {
  readonly lane: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:2974762c761ee499`]},"type:8f2b27917fd86979":{declaration:`export interface MediaViewportMeasurement<
  Points extends readonly Point[] = readonly Point[]
> {
  readonly viewport: Size
  readonly points: {
    readonly [Index in keyof Points]: Point
  }
}`,relatedTypes:[`type:47f28a62521ba566`,`type:5eba9013031be7bf`]},"type:d6d2cf4d6c3b3271":{declaration:`export interface MenuPolicies<ID extends StableID = StableID> {
  readonly disabled?: (id: ID) => boolean
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:c8f016470b093c62":{declaration:`export type MoveResult<ID extends StableID> =
  | {
      readonly kind: 'found'
      readonly id: ID
      readonly scanned: number
    }
  | {
      readonly kind: 'none'
      readonly scanned: number
    }
  | {
      readonly kind: 'resource-rejected'
      readonly scanned: number
      readonly error: SectileError
    }`,relatedTypes:[`type:a807f85bc3d02e54`,`type:cf4337478b28377d`],typeSummary:`{ kind: 'found', id, scanned } | { kind: 'none', scanned } | { kind: 'resource-rejected', scanned, error }`}}})))()}n();export{t as default};