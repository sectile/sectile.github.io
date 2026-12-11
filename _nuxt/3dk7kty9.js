import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={pagination:{members:[{name:`total`,type:`number`,required:!0,description:`전체 항목 수입니다.`,guideNote:{guide:`pagination`,name:`total`}},{name:`model-value`,type:`number | undefined`,description:`현재 페이지 번호를 외부 상태에 연결합니다.`,guideNote:{guide:`pagination`,name:`v-model`}},{name:`default-value`,type:`number | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`items-per-page`,type:`number | undefined`,description:`v-model로 페이지를 제어할 때 함께 지정할 페이지당 항목 수입니다.`,guideNote:{guide:`pagination`,name:`items-per-page`}},{name:`default-items-per-page`,type:`number | undefined`,description:`초기 페이지별 항목 수입니다.`,guideNote:{guide:`pagination`,name:`default-items-per-page`}},{name:`sibling-count`,type:`number | undefined`,description:`현재 페이지의 양옆에 표시할 페이지 수를 지정합니다.`},{name:`show-edges`,type:`boolean | undefined`,description:`첫 페이지와 마지막 페이지를 페이지 목록에 표시합니다.`},{name:`show-controls`,type:`boolean | undefined`,description:`이전 및 다음 페이지 버튼을 표시합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`get-page-label`,type:`((page: number) => string) | undefined`,description:`페이지 번호를 받아 이동 버튼의 접근성 이름을 만듭니다.`},{name:`get-control-label`,type:`((control: PaginationControl) => string) | undefined`,description:`첫 페이지, 이전, 다음, 마지막 등 이동 조작의 접근성 이름을 만듭니다.`,relatedTypes:[`type:bde3fd9b43d0e6c0`]},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`@update:items-per-page`,eventName:`update:itemsPerPage`,type:`(size: number) => any`,description:`한 페이지에 표시할 항목 수가 바뀌면 새 값을 전달합니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(page: number) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`#default`,type:`(state: PaginationRootSlotProps) => unknown`,relatedTypes:[`type:c2ab2adf2a19b850`],description:`페이지 버튼과 생략 구분을 포함한 items를 제공합니다.`,guideNote:{guide:`pagination`,name:`#default`}}],methods:[]},"pagination-first":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`첫 페이지로 이동합니다.`}],methods:[]},"pagination-last":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`마지막 페이지로 이동합니다.`}],methods:[]},"path-scale":{members:[{name:`d`,type:`string`,required:!0,description:`거리를 표시할 SVG 경로 데이터입니다.`,guideNote:{guide:`path-scale`,name:`d`,example:`path-scale-example`}},{name:`view-box`,type:`readonly [number, number, number, number] | undefined`,description:`원본 좌표계의 최소 X, 최소 Y, 너비, 높이입니다. 생략하면 경로의 경계를 측정합니다.`,guideNote:{guide:`path-scale`,name:`view-box`,example:`path-scale-example`}},{name:`length`,type:`number | undefined`,description:`경로 끝의 판독값입니다. 생략하면 SVG 좌표 단위로 경로 길이를 표시합니다.`,guideNote:{guide:`path-scale`,name:`length`,example:`path-scale-example`}},{name:`step`,type:`number | undefined`,description:`눈금 사이의 간격입니다. 생략하면 표시 공간에 맞춰 정합니다.`,guideNote:{guide:`path-scale`,name:`step`,example:`path-scale-example`}},{name:`major-every`,type:`number | undefined`,description:`몇 번째 눈금마다 긴 선과 라벨을 표시할지 정합니다.`,guideNote:{guide:`path-scale`,name:`major-every`,example:`path-scale-example`,default:`5`}},{name:`unit`,type:`string | undefined`,description:`눈금의 단위를 한 곳에 표시합니다.`,guideNote:{guide:`path-scale`,name:`unit`,example:`path-scale-example`}},{name:`label`,type:`string | undefined`,description:`눈금 그래픽의 접근성 이름입니다.`,guideNote:{guide:`path-scale`,name:`label`,example:`path-scale-example`}},{name:`format-label`,type:`((value: number) => string) | undefined`,description:`큰 눈금의 값을 받아 표시할 문자열을 반환합니다.`,guideNote:{guide:`path-scale`,name:`format-label`,example:`path-scale-example`}}],methods:[]},"pie-chart":{members:[{name:`data`,type:`readonly Datum[]`,required:!0,description:`범주와 수치를 담은 배열입니다. 기본 필드는 label과 value입니다. 양수 값이 원의 각도를 결정합니다.`,guideNote:{guide:`pie-chart`,name:`data`}},{name:`get-id`,type:`((row: NoInfer<Datum>) => ChartID) | undefined`,description:`행의 고유 키를 반환합니다. 생략하면 행의 id 또는 배열 인덱스를 사용합니다.`,relatedTypes:[`type:696b3a94bf60f220`],guideNote:{guide:`pie-chart`,name:`get-id`}},{name:`label`,type:`string`,required:!0,description:`보조 기술에 전달하는 차트 이름입니다.`,guideNote:{guide:`pie-chart`,name:`label`}},{name:`styles`,type:`ChartStyles<"slice"> | undefined`,description:"`palette`로 조각의 순서별 색을 지정합니다. `slice`로 조각의 색, 투명도, 테두리를 설정하고 `byId`로 개별 조각을 강조할 수 있습니다.",relatedTypes:[`chart-styles`],guideNote:{guide:`pie-chart`,name:`styles`,example:`chart#chart-colors`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`플롯의 등장, 퇴장과 데이터 갱신에 Chart와 같은 애니메이션 설정을 사용합니다.`,guideNote:{guide:`pie-chart`,name:`animate`,example:`pie-chart-timeline`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`tooltip`,type:`boolean | undefined`,description:"기본 툴팁에 마크의 제목과 값을 표시합니다. `false`를 지정하면 숨깁니다.",guideNote:{guide:`pie-chart`,name:`tooltip`,example:`chart#chart-tooltip`}},{name:`category`,type:`ChartCategoryField<NoInfer<Datum>> | undefined`,description:`범주 값을 읽을 필드입니다. 문자열과 숫자를 사용할 수 있습니다.`,relatedTypes:[`type:00e3edef5a74b92d`],guideNote:{guide:`pie-chart`,name:`category`}},{name:`value`,type:`ChartValueField<NoInfer<Datum>> | undefined`,description:`조각의 크기를 정할 수치 필드입니다.`,relatedTypes:[`type:2fca2342d5b27c23`],guideNote:{guide:`pie-chart`,name:`value`}},{name:`inner-radius`,type:`number | undefined`,description:`0부터 1 미만의 비율입니다. 0보다 큰 값을 지정하면 가운데가 빈 도넛을 그립니다.`,guideNote:{guide:`pie-chart`,name:`inner-radius`,example:`chart-donut`}},{name:`outer-radius`,type:`number | undefined`,description:`그릴 수 있는 전체 반지름에 대한 바깥쪽 반지름의 비율입니다. 안쪽 반지름보다 커야 합니다.`,guideNote:{guide:`pie-chart`,name:`outer-radius`}},{name:`legend`,type:`boolean | undefined`,description:`차트의 색과 대응하는 범례를 표시합니다.`,guideNote:{guide:`pie-chart`,name:`legend`}},{name:`center`,type:`{ label: string; value?: string | number | undefined } | undefined`,description:`도넛 가운데 요약의 라벨과 값을 지정합니다. 값을 생략하면 양수 값의 합계를 표시합니다.`,guideNote:{guide:`pie-chart`,name:`center`,example:`chart-donut`}},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<StableID>) => unknown`,relatedTypes:[`chart-tooltip-datum`,`type:a807f85bc3d02e54`],description:'가리키거나 포커스한 마크의 제목, 값과 계열을 받아 기본 툴팁 내용을 바꿉니다. `:tooltip="false"`이면 슬롯도 표시하지 않습니다.',guideNote:{guide:`pie-chart`,name:`#tooltip`,example:`chart#chart-tooltip`}}],methods:[]},"pin-input":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`모든 칸의 입력과 키보드 포커스를 비활성화합니다. 연결된 값은 유지합니다.`,guideNote:{guide:`pin-input`,name:`disabled`,example:`basic-example`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`string | undefined`,description:`입력한 코드를 문자열로 연결합니다.`,guideNote:{guide:`pin-input`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`입력한 코드를 표시하고 칸의 포커스를 유지합니다. 타이핑, 붙여넣기, <kbd>Backspace</kbd> 입력은 값을 바꾸지 않습니다.`,guideNote:{guide:`pin-input`,name:`readonly`,example:`basic-example`}},{name:`default-value`,type:`string | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`length`,type:`number | undefined`,description:`입력할 코드 자리 수를 지정합니다.`,guideNote:{guide:`pin-input`,name:`length`}},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`placeholder`,type:`string | undefined`,description:`아직 채우지 않은 각 칸에 표시할 기호입니다.`,guideNote:{guide:`pin-input`,name:`placeholder`,example:`basic-example`,default:`◦`}},{name:`@complete`,eventName:`complete`,type:`(_value: string) => any`,description:"사용자가 입력하거나 붙여넣어 모든 자리를 채우면 완성된 코드를 받습니다. `v-model`로 완성된 값을 넣을 때는 발생하지 않으며, 입력 중인 코드는 `v-model`에서 읽습니다.",guideNote:{guide:`pin-input`,name:`@complete`,example:`basic-example`}},{name:`mask`,type:`boolean | undefined`,description:`입력한 문자를 가립니다.`,guideNote:{guide:`pin-input`,name:`mask`}},{name:`otp`,type:`boolean | undefined`,description:`브라우저가 일회용 인증 코드를 자동으로 채울 수 있도록 입력 목적을 표시합니다.`},{name:`accept`,type:`((value: string, index: number) => boolean) | undefined`,description:`입력하거나 붙여넣을 수 있는 문자를 제한합니다.`},{name:`#default`,type:`(props: PinInputRootSlotProps) => VNodeChild`,relatedTypes:[`type:c8ffc1e9db26d27d`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},popover:{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`anchor`,type:`HTMLElement | null | undefined`,description:`Positioned roots prefer this element over a rendered Anchor or Trigger.`},{name:`shift`,type:`boolean | undefined`,description:`Overrides cross-axis shifting inherited from avoidCollisions.`},{name:`side`,type:`RectSide | undefined`,description:`팝오버가 놓일 방향입니다.`,relatedTypes:[`type:dc436ef5caf462e0`],guideNote:{guide:`popover`,name:`side`}},{name:`align`,type:`RectAlign | undefined`,description:`기준 요소에 맞춰 정렬할 위치입니다.`,relatedTypes:[`type:a06fc31ada83397d`],guideNote:{guide:`popover`,name:`align`}},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`open`,type:`boolean | undefined | undefined`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`Overrides the flip policy inherited from avoidCollisions.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`close-on-interact-outside`,type:`boolean | undefined`,description:"바깥 클릭만 따로 설정합니다. 지정하면 `dismissible`보다 우선합니다.",guideNote:{guide:`popover`,name:`close-on-interact-outside`}},{name:`mode`,type:`"hover" | "click" | undefined`,description:"`click`은 트리거를 누르면 엽니다. `hover`는 포인터를 올려도 열리며, 트리거와 본문을 벗어나면 닫힙니다.",guideNote:{guide:`popover`,name:`mode`,example:`popover-mode`,default:`"click"`}},{name:`close-label`,type:`string | undefined`,description:`기본 닫기 버튼의 접근성 이름입니다.`,guideNote:{guide:`popover`,name:`close-label`,default:`"닫기"`}},{name:`close-on-escape`,type:`boolean | undefined`,description:"Escape만 따로 설정합니다. 지정하면 `dismissible`보다 우선합니다.",guideNote:{guide:`popover`,name:`close-on-escape`}},{name:`arrow-padding`,type:`number | undefined`,description:`팝업 화살표가 팝업 양 끝에 닿지 않도록 여백을 픽셀로 지정합니다.`},{name:`open-delay`,type:`number | undefined`,description:"`hover` 모드에서 포인터를 올린 뒤 열리기까지의 대기 시간(ms)입니다.",guideNote:{guide:`popover`,name:`open-delay`,example:`popover-mode`,default:`0`}},{name:`close-delay`,type:`number | undefined`,description:"`hover`로 열린 팝오버에서 포인터가 트리거와 본문을 벗어난 뒤 닫히기까지의 대기 시간(ms)입니다.",guideNote:{guide:`popover`,name:`close-delay`,example:`popover-mode`,default:`180`}},{name:`modal`,type:`boolean | undefined`,description:`팝업이 열려 있는 동안 바깥 영역의 조작을 제한하는 모달 모드를 켭니다.`},{name:`described-by`,type:`string | null | undefined`,description:`Omit for the compound Description ID; null removes optional description association.`},{name:`initial-focus`,type:`HTMLElement | undefined`,description:`팝업이 열릴 때 먼저 포커스를 받을 요소를 지정합니다.`},{name:`auto-focus`,type:`boolean | undefined`,description:`팝업이 열릴 때 내부로 포커스를 자동으로 옮길지 지정합니다.`},{name:`restore-focus`,type:`boolean | undefined`,description:`팝업이 닫힐 때 이전 포커스로 돌아갈지 지정합니다.`},{name:`restore-focus-target`,type:`HTMLElement | null | undefined`,description:`Explicit initiating element; null uses the ordinary Trigger fallback.`},{name:`trap-focus`,type:`boolean | undefined`,description:`팝업이 열려 있는 동안 <kbd>Tab</kbd> 이동을 내부에 가둡니다.`},{name:`interact-outside-exclusions`,type:`readonly HTMLElement[] | undefined`,description:`팝업 바깥에 있어도 닫기 조건에서 제외할 요소를 지정합니다.`},{name:`close-button`,type:`boolean | undefined`,description:"오른쪽 위에 기본 닫기 버튼을 표시합니다. 본문을 직접 조합할 때는 `PopoverContent`에 지정합니다.",guideNote:{guide:`popover`,name:`close-button`,example:`basic-example`,default:`false`}},{name:`panel-width`,type:`string | undefined`,description:"패널이 사용할 너비를 CSS 길이로 지정합니다. 화면과 배치 위치의 가용 너비를 넘지 않습니다. 지정하지 않으면 내용에 맞춘 너비를 사용합니다. 본문을 직접 조합할 때는 `PopoverContent`에 지정합니다.",guideNote:{guide:`popover`,name:`panel-width`,example:`popover-panel-width`}},{name:`dismissible`,type:`boolean | undefined`,description:`바깥 클릭과 Escape로 닫을 수 있게 합니다. 닫기 버튼은 별도로 동작합니다.`,guideNote:{guide:`popover`,name:`dismissible`,example:`popover-stay-open`,default:`true`}},{name:`title`,type:`string | undefined`,description:`팝업 제목에 표시할 텍스트를 지정합니다.`},{name:`description`,type:`string | undefined`,description:`사용자가 컨트롤이나 팝업의 목적을 이해할 수 있도록 추가 설명을 제공합니다.`},{name:`trigger-label`,type:`string | undefined`,description:`기본 트리거 버튼의 텍스트입니다.`,guideNote:{guide:`popover`,name:`trigger-label`}},{name:`trigger-icon`,type:`Component | undefined`,description:`기본 열기 버튼의 텍스트 앞에 표시할 아이콘입니다.`,guideNote:{guide:`popover`,name:`trigger-icon`,example:`basic-example`}},{name:`panel-class`,type:`string | undefined`,description:`팝업 패널에 적용할 CSS 클래스를 지정합니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => void`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@after-close`,eventName:`afterClose`,type:`() => void`,description:`팝업을 닫는 절차가 완료되면 호출됩니다.`},{name:`@interact-outside`,eventName:`interactOutside`,type:`InteractOutsideHandler`,description:`팝업 바깥에서 일어난 상호작용을 전달합니다.`,relatedTypes:[`type:b8131dbdc40e6e52`]},{name:`@update:open`,eventName:`update:open`,type:`(open: boolean) => void`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`controller`,type:`undefined | OverlayController<Input, Data>`,description:`열기와 닫기, 열기 전 준비 상태를 외부에서 제어할 컨트롤러를 연결합니다.`,relatedTypes:[`overlay-controller`]},{name:`#default`,type:`(
  state: PopupRootSlotProps & ({ close(): Promise<void> } & PanelReady<Data>)
) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`,`type:e190f2f5a493da06`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trigger`,type:`(
  state: PopupRootSlotProps & ({ close(): Promise<void> } & PanelReady<Data>)
) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`,`type:e190f2f5a493da06`],description:`팝오버를 여는 버튼을 직접 구성합니다.`,guideNote:{guide:`popover`,name:`#trigger`}},{name:`#body`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:`트리거 옆에 표시할 내용을 배치합니다. 슬롯의 close()를 호출하면 팝오버를 닫습니다.`,guideNote:{guide:`popover`,name:`#body`}},{name:`#actions`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:`콘텐츠에 연결할 동작 버튼을 배치합니다.`},{name:`#footer-leading`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:`푸터의 시작 쪽에 보조 정보나 동작을 배치합니다.`},{name:`#feedback`,type:`(state: OverlayFeedbackState) => VNodeChild`,relatedTypes:[`overlay-feedback-state`],description:`동작의 진행 결과나 오류 안내를 표시합니다.`}],methods:[{name:`requestClose`,type:`() => void`,description:`컴포넌트의 닫기 절차를 거쳐 팝업을 닫도록 요청합니다.`}]},"popover-anchor":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`떠 있는 콘텐츠의 위치를 계산할 때 기준이 되는 요소입니다.`}],methods:[]},"popover-arrow":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`팝업이 어떤 트리거에 붙어 있는지 시각적으로 나타냅니다.`}],methods:[]},"popover-close":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`열린 콘텐츠를 닫습니다.`}],methods:[]},"popover-content":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`close-button`,type:`boolean | undefined`,description:`오른쪽 위에 기본 닫기 버튼을 표시합니다.`,guideNote:{guide:`popover`,name:`Content close-button`,example:`popover-stay-open`,default:`false`}},{name:`close-label`,type:`string | undefined`,description:`기본 닫기 버튼의 접근성 이름입니다.`,guideNote:{guide:`popover`,name:`Content close-label`,example:`popover-stay-open`,default:`"닫기"`}},{name:`panel-width`,type:`string | undefined`,description:`패널이 사용할 너비를 CSS 길이로 지정합니다. 화면과 배치 위치의 가용 너비를 넘지 않습니다.`,guideNote:{guide:`popover`,name:`Content panel-width`,example:`popover-panel-width`}},{name:`#default`,type:`() => VNodeChild`,description:`트리거 또는 현재 값에 연결된 콘텐츠를 담습니다.`},{name:`#actions`,type:`() => VNodeChild`,description:`콘텐츠에 연결할 동작 버튼을 배치합니다.`}],methods:[]},"popover-description":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`콘텐츠의 목적이나 추가 설명을 연결합니다.`}],methods:[]},"popover-portal":{members:[{name:`to`,type:`HostPortalTarget | undefined`,description:`콘텐츠를 렌더링할 포털 대상을 지정합니다.`,relatedTypes:[`type:2de0414f434ca250`]},{name:`disabled`,type:`boolean | undefined`,description:`포털 이동을 끄고 현재 위치에 콘텐츠를 렌더링합니다.`},{name:`defer`,type:`boolean | undefined`,description:`같은 렌더링 주기에서 포털 대상이 준비된 뒤 콘텐츠를 옮깁니다.`}],methods:[]},"popover-title":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`콘텐츠의 제목을 표시하고 접근성 이름으로 연결합니다.`}],methods:[]},"popover-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`컨트롤을 실행하거나 콘텐츠를 여는 버튼입니다.`}],methods:[]},primitive:{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`렌더링할 HTML 요소 이름 또는 Vue 컴포넌트입니다.`,relatedTypes:[`type:8933574f9c5ef02f`],guideNote:{guide:`primitive`,name:`as`}},{name:`as-child`,type:`boolean | undefined`,description:`슬롯에 전달한 단일 자식에 루트의 속성을 적용합니다.`,guideNote:{guide:`primitive`,name:`as-child`}},{name:`element-ref`,type:`((element: unknown) => void) | undefined`,description:`실제로 렌더링한 DOM 요소를 참조에 연결합니다.`}],methods:[]},progress:{members:[{name:`label`,type:`string | undefined`,description:`어떤 작업의 진행 상태인지 보조 기술에 알립니다.`,guideNote:{guide:`progress`,name:`label`,example:`usage`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`value`,type:`string | number | null | undefined`,description:"현재 진행량을 숫자로 전달합니다. `null`이면 완료 비율이 정해지지 않은 상태를 표시합니다.",guideNote:{guide:`progress`,name:`value`,example:`progress-indeterminate`}},{name:`max`,type:`string | number | undefined`,description:`value가 도달할 완료 값을 지정합니다.`,guideNote:{guide:`progress`,name:`max`,example:`progress-max`}},{name:`format-value`,type:`ProgressValueFormatter | undefined`,description:`현재 값을 화면이나 보조 기술에 표시할 문자열로 변환합니다.`,relatedTypes:[`type:5cb0504886208bb0`]},{name:`show-value`,type:`boolean | undefined`,description:`진행 상태 표시와 함께 현재 값을 텍스트로 보여 줍니다.`},{name:`#value`,type:`(state: ProgressRootSlotProps) => unknown`,relatedTypes:[`type:81e19c93ee66f952`],description:`현재 진행값을 받아 단위와 문맥을 함께 표시합니다.`,guideNote:{guide:`progress`,name:`#value`,example:`progress-value`}}],methods:[]},"type:2123fe32ae08a093":{declaration:`type PrefetchTrigger = 'visibility' | 'interaction'`,relatedTypes:[]},"type:8933574f9c5ef02f":{declaration:`export type PrimitiveAs = string | Component`,relatedTypes:[]},"type:5fbc0387b411bfab":{declaration:`export type Path = string | readonly Segment[]`,relatedTypes:[`type:b7db56aef20dd9ae`]},"type:f2feb506f94b3f32":{declaration:`type PrimaryModifier = 'ctrl' | 'meta'`,relatedTypes:[]},"type:47f28a62521ba566":{declaration:`export interface Point {
  readonly x: number
  readonly y: number
}`,relatedTypes:[]},"type:a49d72b7775337cc":{declaration:`export type PositionPadding = number | Partial<Insets>`,relatedTypes:[`type:bec6e7482cd51976`]},"type:41b208b4be637c86":{declaration:`export type PositionBoundary = 'viewport' | Element`,relatedTypes:[]},"type:01f310e41cc0b898":{declaration:`export type PositionStrategy = 'absolute' | 'fixed'`,relatedTypes:[]},"type:7757bfaf9041a89f":{declaration:`export type PositionTracking = 'events' | 'animation-frame'`,relatedTypes:[]},"type:e4c6e8b4d5622532":{declaration:`export type PopupCloseReason =
  | 'escape'
  | 'interact-outside'
  | 'close-button'
  | 'programmatic'
  | 'ancestor-closed'
  | 'swipe'
  | 'select'`,description:"Why an open popup closed. `select` reports a close caused by choosing a value; `programmatic` covers every other\nrequest, including a trigger toggle, whose input method tells a user from a caller.",relatedTypes:[]},"type:be50c6510cca470d":{declaration:`export interface ProgressMessages {
  readonly start: string
  readonly pause: string
  /** Continues a paused timer. */
  readonly resume: string
  /** Starts a completed timer again. */
  readonly restart: string
  /** Returns the timer to its start value. */
  readonly reset: string
}`,description:`Timer action buttons.`,relatedTypes:[],typeSummary:`{ start, pause, resume, restart, reset }`},"type:fde8ba2209bb9f2f":{declaration:`export type PositionRect = Rect`,description:`A viewport CSS-pixel snapshot. Zero dimensions represent a point.`,relatedTypes:[`type:4ae6b4517ea90021`]},"type:bde3fd9b43d0e6c0":{declaration:`export type PaginationControl =
  'first-page' | 'previous-page' | 'next-page' | 'last-page'`,relatedTypes:[]},"type:c2ab2adf2a19b850":{declaration:`export interface PaginationRootSlotProps {
  readonly page: number
  readonly itemsPerPage: number
  readonly pageCount: number
  readonly range: PaginationItemRange
  readonly items: readonly PaginationViewItem[]
}`,relatedTypes:[`type:30888827e5b03e12`,`type:9f988d405da4dce9`]},"type:18b19ff1f74ba4f4":{declaration:`export interface PopupRootSlotProps {
  readonly open: boolean
  readonly disabled: boolean
  readonly inputMethod: PopupInputMethod
  /** Canonical paint generation; absent before DOM admission, including SSR. */
  readonly presentation: DOMLayerPresentationSnapshot | undefined
}`,relatedTypes:[`type:441608162da79c7b`,`type:7252064368012d86`]},"type:e190f2f5a493da06":{declaration:`type PanelReady<Data> =
  | {
      ready: true
      data: Data
    }
  | {
      ready: false
      data: undefined
    }`,relatedTypes:[]},"type:4f3ac36b4b3f7287":{declaration:`type PanelSlot<Data> = (
  state: PanelScope & {
    ready: true
    data: Data
  }
) => VNodeChild`,relatedTypes:[`type:5f1fb84867d2f1f1`]},"type:4721eda10e5555ec":{declaration:`export interface PopupTriggerBinding {
  /** Template ref for the trigger element or a component that renders it. */
  readonly ref: (element: unknown) => void
  /** A popover trigger renders closed; once mounted the trigger group projects these attributes. */
  readonly 'aria-haspopup'?: 'dialog'
  readonly 'aria-expanded'?: 'false'
}`,relatedTypes:[]},"type:5cb0504886208bb0":{declaration:`export type ProgressValueFormatter = (value: string) => string`,relatedTypes:[]},"type:81e19c93ee66f952":{declaration:`export interface ProgressRootSlotProps {
  readonly value: string | null
  readonly max: string
  readonly valueText: string | null
  readonly percentage: number | null
  readonly status: 'indeterminate' | 'progressing' | 'complete'
}`,relatedTypes:[]},"type:396b07040d4266cf":{declaration:`export interface PickerCellSlotProps {
  readonly value: DateValue
  readonly selected: boolean
  readonly inRange: boolean
  readonly highlighted: boolean
  readonly current: boolean
  readonly disabled: boolean
  readonly outsideMonth: boolean
}`,relatedTypes:[`date-value`]},"type:6a73f428bc5f85cd":{declaration:`export interface PickerRootSlotProps<Value extends PickerValue = PickerValue> {
  readonly value: Value
  readonly highlightedValue: DateValue
  readonly open: boolean
  readonly dates: readonly (readonly DateValue[])[]
  readonly months: readonly (readonly CalendarMonthValue[])[]
  readonly years: readonly (readonly PickerYearValue[])[]
  readonly view: {
    readonly year: number
    readonly month: number
  }
  readonly viewMode: CalendarViewMode
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[`type:bf73db2afd3fa34a`,`date-value`,`type:f890312fffc5ced6`,`type:707465852877f374`,`type:65999a21987427d1`],typeSummary:`{ value, highlightedValue, open, dates, months, years, view, viewMode, … }`},"type:a22f1047619208a7":{declaration:`export interface PopoverHover {
  readonly openDelay: number
  readonly closeDelay: number
}`,description:"Validated hover timing for a popover; created by `createPopoverHover`.",relatedTypes:[]},"type:6de8115597d9f77f":{declaration:`export interface PickerMonthCellSlotProps {
  readonly value: CalendarMonthValue
  readonly selected: boolean
  readonly inRange: boolean
  readonly highlighted: boolean
  readonly current: boolean
  readonly disabled: boolean
}`,relatedTypes:[`type:f890312fffc5ced6`]},"type:588c942a0a3466c1":{declaration:`export interface PickerContentSlotProps<
  Value extends PickerValue = PickerValue
> extends PickerRootSlotProps<Value> {
  readonly presentation: DOMLayerPresentationSnapshot | undefined
}`,relatedTypes:[`type:bf73db2afd3fa34a`,`type:6a73f428bc5f85cd`,`type:7252064368012d86`]},"type:c8ffc1e9db26d27d":{declaration:`export interface PinInputRootSlotProps {
  readonly value: string
  readonly complete: boolean
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[]},"type:28c1383c1f939cc4":{declaration:`export type PublicComponentName = keyof typeof publicComponents`,description:`라이브러리 공개 레지스트리에 등록된 컴포넌트 이름입니다.`,relatedTypes:[]},"type:30888827e5b03e12":{declaration:`export interface PaginationItemRange {
  readonly start: number
  readonly end: number
  readonly total: number
}`,relatedTypes:[]},"type:9f988d405da4dce9":{declaration:`export type PaginationItem =
  | {
      readonly type: 'page'
      readonly page: number
      readonly selected: boolean
    }
  | {
      readonly type: 'ellipsis'
      readonly side: 'start' | 'end'
    }
  | {
      readonly type: 'control'
      readonly control: PaginationControl
      readonly targetPage: number
      readonly disabled: boolean
    }`,relatedTypes:[`type:bde3fd9b43d0e6c0`],typeSummary:`{ type: 'page', page, selected } | { type: 'ellipsis', side: 'start' | 'end' } | { type: 'control', control, targetPage, disabled }`},"type:441608162da79c7b":{declaration:`export type PopupInputMethod = 'keyboard' | 'pointer' | 'programmatic'`,description:`Origin of one open-state request, not a second interaction state machine.`,relatedTypes:[]},"type:5f1fb84867d2f1f1":{declaration:`type PanelScope = DialogRootSlotProps & {
  close(): Promise<void>
}`,relatedTypes:[`type:b370188e685258ed`]},"type:7ff197ad8297770e":{declaration:`export interface ProfileContext<State, Event, Command, Connection> {
  readonly controller: VueProfileController<State, Event, Command>
  readonly snapshot: Readonly<ShallowRef<State>>
  readonly acceptedViewState: ComputedRef<TabularAcceptedViewState>
  readonly requestState: ComputedRef<TabularRequestState>
  readonly query: ComputedRef<TabularQuery>
  readonly rowSelection: ComputedRef<TabularRowSelection>
  readonly columnState: ComputedRef<TabularColumnState>
  readonly accessState: ComputedRef<TabularAccessState>
  readonly connection: ShallowRef<Connection | null>
  readonly slots: ProfileSlots
  /** Element id prefix for this table instance, shared by server rendering and the connection. */
  readonly idPrefix: string
}`,relatedTypes:[`type:1ee07dab20fc7b3f`,`type:99ec446c2750c26c`,`type:c93ea7247c6a879e`,`type:92e5a903b83ae45d`,`tabular-row-selection`,`type:62117f226cc816a2`,`type:c9daf44d3ee07fde`,`type:e5062bbe2aa7d787`],typeSummary:`{ controller, snapshot, acceptedViewState, requestState, query, rowSelection, columnState, accessState, … }`},"type:bf73db2afd3fa34a":{declaration:`export type PickerValue =
  DateValue | DateRange | DateTimeValue | DateTimeRange | null`,relatedTypes:[`date-value`,`type:e289de5a19102f82`,`date-time-value`,`date-time-range`]},"type:707465852877f374":{declaration:`export interface PickerYearValue {
  readonly year: number
}`,relatedTypes:[]},"type:068df5ed9a85f365":{declaration:`export type PublicComponentTypes = PublicLibrary extends {
  readonly library: infer Library
}
  ? Library
  : Record<never, never>`,description:`Public component types by public name, once the root entry registers the library.`,relatedTypes:[`type:b15465018a53ddc1`]},"type:2b8b1400ae8a1ab0":{declaration:`interface Props<Input = unknown, Output = Input> {
  readonly version: 1
  readonly vendor: string
  readonly validate: (
    value: unknown,
    options?: Options
  ) => Result<Output> | Promise<Result<Output>>
  readonly types?: Types<Input, Output>
}`,description:`스키마 버전, 검증 함수, 선택적인 입출력 타입 정보를 담습니다.`,relatedTypes:[`type:a30b4fc88e119d44`,`type:46f3b8428cf83305`,`type:0863b9ff78b5f818`]},"type:be4e896238e82a78":{declaration:`export interface PositionOptions {
  readonly side?: PositionSide
  readonly align?: PositionAlign
  readonly sideOffset?: number
  readonly collisionPadding?: PositionPadding
  readonly collisionBoundary?: PositionBoundary
  readonly avoidCollisions?: boolean
  /** Overrides the flip policy inherited from avoidCollisions. */
  readonly flip?: boolean
  /** Overrides cross-axis shifting inherited from avoidCollisions. */
  readonly shift?: boolean
  readonly arrowPadding?: number
  readonly hideWhenDetached?: boolean
  readonly strategy?: PositionStrategy
  readonly tracking?: PositionTracking
}`,relatedTypes:[`type:2655f22b15ab3699`,`type:90a9bd222d7cbcc4`,`type:a49d72b7775337cc`,`type:41b208b4be637c86`,`type:01f310e41cc0b898`,`type:7757bfaf9041a89f`],typeSummary:`{ side?, align?, sideOffset?, collisionPadding?, collisionBoundary?, avoidCollisions?, flip?, shift?, … }`},"type:e5062bbe2aa7d787":{declaration:`interface ProfileSlots {
  readonly rows: readonly TabularRow[]
  root(): Readonly<Record<string, unknown>>
  row<Fields extends object>(
    fields: Fields
  ): Readonly<Record<string, unknown>> & Readonly<Fields>
}`,relatedTypes:[`type:58f5354b9816ee79`]},"type:c5de0491dee23981":{declaration:`export interface PointChartDatum<ID extends StableID = StableID> {
  readonly id: ID
  readonly x: number
  readonly y: number
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:b15465018a53ddc1":{declaration:`export interface PublicLibrary {}`,description:`The public library, registered by the root entry as \`library\`, so the shared helpers below
resolve public names without depending on the library that uses them. A property keeps each
component type lazy: resolving one name does not resolve the others.
The root entry registers the public library for name resolution.`,relatedTypes:[]},"type:2655f22b15ab3699":{declaration:`export type PositionSide = RectSide`,relatedTypes:[`type:dc436ef5caf462e0`]},"type:90a9bd222d7cbcc4":{declaration:`export type PositionAlign = RectAlign`,relatedTypes:[`type:a06fc31ada83397d`]},"type:0c8fab1067a7f6e9":{declaration:`export interface PaginationState {
  readonly page: number
  readonly itemsPerPage: number
}`,relatedTypes:[]},"type:93948b9f4510f93f":{declaration:`interface PathSegment {
  readonly key: PropertyKey
}`,relatedTypes:[]}}})))()}n();export{t as default};