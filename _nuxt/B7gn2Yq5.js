import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={calendar:{members:[{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`calendar`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`날짜 또는 기간 선택 영역에 접근성 이름을 지정합니다.`},{name:`model-value`,type:`DateValue | null | undefined`,description:`선택한 날짜 또는 비어 있는 값을 연결합니다.`,relatedTypes:[`date-value`],guideNote:{guide:`calendar`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`calendar`,name:`readonly`}},{name:`default-value`,type:`DateValue | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`,relatedTypes:[`date-value`]},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: DateValue | null) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`date-value`]},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`default-highlighted-value`,type:`DateValue | undefined`,description:`탐색 중인 날짜를 외부에서 제어하지 않을 때 초기로 강조할 날짜입니다.`,relatedTypes:[`date-value`]},{name:`name`,type:`string | undefined`,description:`선택한 날짜를 폼에 제출할 때 필드 이름으로 사용합니다.`,guideNote:{guide:`calendar`,name:`name`}},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`time`,type:`TimeValue | null | undefined`,description:"시간 선택값을 연결합니다. `null`로 연결하면 미선택 상태로 시와 분 목록을 표시합니다. 폼의 날짜 입력 이름과 시간 모델은 독립적입니다.",relatedTypes:[`time-value`],guideNote:{guide:`calendar`,name:`v-model:time`,example:`calendar-with-time`}},{name:`@update:highlighted-value`,eventName:`update:highlightedValue`,type:`(value: DateValue) => any`,description:`달력에서 탐색 중인 날짜가 바뀌면 그 날짜를 전달합니다.`,relatedTypes:[`date-value`]},{name:`highlighted-value`,type:`DateValue | undefined`,description:`달력에서 키보드로 탐색 중인 날짜를 연결합니다.`,relatedTypes:[`date-value`]},{name:`reference-date`,type:`DateValue | undefined`,description:`오늘 표시와 초기 탐색의 기준이 되는 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`default-view`,type:`CalendarViewMode | undefined`,description:`처음 표시할 달력 보기 단위입니다.`,relatedTypes:[`type:65999a21987427d1`],guideNote:{guide:`calendar`,name:`default-view`}},{name:`min-time`,type:`TimeValue | undefined`,description:`시간 목록에서 선택할 수 있는 가장 이른 시각입니다.`,relatedTypes:[`time-value`],guideNote:{guide:`calendar`,name:`min-time`}},{name:`max-time`,type:`TimeValue | undefined`,description:`시간 목록에서 선택할 수 있는 가장 늦은 시각입니다.`,relatedTypes:[`time-value`],guideNote:{guide:`calendar`,name:`max-time`}},{name:`hour-step`,type:`number | undefined`,description:`시 단위 선택 간격을 지정합니다.`},{name:`minute-step`,type:`number | undefined`,description:`분 단위 선택 간격을 지정합니다.`},{name:`second-step`,type:`number | undefined`,description:`초 단위 선택 간격을 지정합니다.`},{name:`millisecond-step`,type:`number | undefined`,description:`밀리초 단위 선택 간격을 지정합니다.`},{name:`browse-periods`,type:`boolean | undefined`,description:`Previous and next controls browse the displayed period for an available date.`},{name:`time-precision`,type:`TimeFieldPrecision | undefined`,description:"시간 열의 정밀도입니다. 기본값은 `minute`입니다.",relatedTypes:[`type:8c162af4784fa045`],guideNote:{guide:`calendar`,name:`time-precision`}},{name:`@update:time`,eventName:`update:time`,type:`(time: TimeValue | null) => void`,description:`인라인 시간 선택에서 확정한 시각을 전달합니다.`,relatedTypes:[`time-value`]},{name:`week-starts-on`,type:`1 | 3 | 4 | 2 | 5 | 6 | 7 | undefined`,description:`한 주의 첫 요일을 지정합니다. 1은 월요일, 7은 일요일입니다.`},{name:`max-scan`,type:`number | undefined`,description:`선택 가능한 날짜를 찾을 때 검사할 후보의 최대 개수를 지정합니다.`},{name:`unavailable`,type:`((value: DateValue) => boolean) | undefined`,description:`날짜를 받아 선택을 막을지 판단하는 함수입니다.`,relatedTypes:[`date-value`],guideNote:{guide:`calendar`,name:`unavailable`}},{name:`max`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 늦은 날짜를 지정합니다.`,relatedTypes:[`date-value`]},{name:`min`,type:`DateValue | undefined`,description:`선택하거나 확정할 수 있는 가장 이른 날짜를 지정합니다.`,relatedTypes:[`date-value`]}],methods:[]},"calendar-heatmap":{members:[{name:`label`,type:`string`,required:!0,description:`보조 기술에 전달하는 차트 이름입니다.`,guideNote:{guide:`calendar-heatmap`,name:`label`}},{name:`data`,type:`readonly Datum[]`,required:!0,description:`기본 필드인 date와 value로 날짜와 값을 받습니다. 같은 UTC 날짜의 값은 합산합니다.`,guideNote:{guide:`calendar-heatmap`,name:`data`}},{name:`styles`,type:`ChartStyles<"cell"> | undefined`,description:"`scale`로 값의 색상 척도를 정하고 `cell`로 셀 여백과 모서리를 바꿉니다. `byId`의 키로 해당 UTC 날짜 자정의 epoch 밀리초를 사용합니다.",relatedTypes:[`chart-styles`],guideNote:{guide:`calendar-heatmap`,name:`styles`,example:`heatmap-chart#basic-example`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`플롯의 등장, 퇴장과 데이터 갱신에 Chart와 같은 애니메이션 설정을 사용합니다.`,guideNote:{guide:`calendar-heatmap`,name:`animate`,example:`calendar-heatmap-timeline`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`tooltip`,type:`boolean | undefined`,description:"기본 툴팁에 마크의 제목과 값을 표시합니다. `false`를 지정하면 숨깁니다.",guideNote:{guide:`calendar-heatmap`,name:`tooltip`,example:`chart#chart-tooltip`}},{name:`date`,type:`FieldOf<NoInfer<Datum>, string | number | Date> | undefined`,description:`날짜를 읽을 필드입니다. Date, epoch 밀리초, YYYY-MM-DD 형식의 문자열을 받습니다.`,relatedTypes:[`type:a698a9dfbece4ed5`],guideNote:{guide:`calendar-heatmap`,name:`date`}},{name:`value`,type:`ChartValueField<NoInfer<Datum>> | undefined`,description:`날짜별로 합산할 수치 필드입니다.`,relatedTypes:[`type:2fca2342d5b27c23`],guideNote:{guide:`calendar-heatmap`,name:`value`}},{name:`value-label`,type:`string | undefined`,description:`색 범례에서 사용할 값의 이름입니다.`,guideNote:{guide:`calendar-heatmap`,name:`value-label`}},{name:`week-starts-on`,type:`0 | 1 | undefined`,description:`0은 일요일, 1은 월요일부터 한 주를 시작합니다. 기본값은 1입니다.`,guideNote:{guide:`calendar-heatmap`,name:`week-starts-on`}},{name:`legend`,type:`boolean | undefined`,description:`차트의 색과 대응하는 범례를 표시합니다.`,guideNote:{guide:`calendar-heatmap`,name:`legend`}},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<StableID>) => unknown`,relatedTypes:[`chart-tooltip-datum`,`type:a807f85bc3d02e54`],description:'가리키거나 포커스한 마크의 제목, 값과 계열을 받아 기본 툴팁 내용을 바꿉니다. `:tooltip="false"`이면 슬롯도 표시하지 않습니다.',guideNote:{guide:`calendar-heatmap`,name:`#tooltip`,example:`chart#chart-tooltip`}}],methods:[]},"candlestick-chart":{members:[{name:`label`,type:`string`,required:!0,description:`보조 기술에 전달하는 차트 이름입니다.`,guideNote:{guide:`candlestick-chart`,name:`label`}},{name:`styles`,type:`ChartStyles<"candle"> | undefined`,description:"`candle`에서 몸통 폭과 테두리, 꼬리 두께를 지정합니다. 상승과 하락 색은 `rise`, `fall`에 지정합니다. `byId`의 키로 거래 시점의 epoch 밀리초를 사용합니다.",relatedTypes:[`chart-styles`],guideNote:{guide:`candlestick-chart`,name:`styles`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`플롯의 등장, 퇴장과 데이터 갱신에 Chart와 같은 애니메이션 설정을 사용합니다.`,guideNote:{guide:`candlestick-chart`,name:`animate`,example:`candlestick-chart-timeline`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`tooltip`,type:`boolean | undefined`,description:"기본 툴팁에 마크의 제목과 값을 표시합니다. `false`를 지정하면 숨깁니다.",guideNote:{guide:`candlestick-chart`,name:`tooltip`,example:`chart#chart-tooltip`}},{name:`data`,type:`readonly Readonly<{
  date: number | Date
  open: number
  high: number
  low: number
  close: number
}>[]`,required:!0,description:`date, open, high, low, close를 가진 배열입니다. 날짜는 Date 또는 epoch 밀리초를 받습니다.`,guideNote:{guide:`candlestick-chart`,name:`data`}},{name:`x-axis`,type:`ChartAxisOptions | undefined`,description:`축의 범위, 눈금 수, 라벨과 단위를 설정합니다.`,relatedTypes:[`type:5edfb849ce8b7a0f`],guideNote:{guide:`candlestick-chart`,name:`x-axis`}},{name:`y-axis`,type:`ChartAxisOptions | undefined`,description:`축의 범위, 눈금 수, 라벨과 단위를 설정합니다.`,relatedTypes:[`type:5edfb849ce8b7a0f`],guideNote:{guide:`candlestick-chart`,name:`y-axis`}},{name:`legend`,type:`boolean | undefined`,description:`차트의 색과 대응하는 범례를 표시합니다.`,guideNote:{guide:`candlestick-chart`,name:`legend`}},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<StableID>) => unknown`,relatedTypes:[`chart-tooltip-datum`,`type:a807f85bc3d02e54`],description:'가리키거나 포커스한 마크의 제목, 값과 계열을 받아 기본 툴팁 내용을 바꿉니다. `:tooltip="false"`이면 슬롯도 표시하지 않습니다.',guideNote:{guide:`candlestick-chart`,name:`#tooltip`,example:`chart#chart-tooltip`}}],methods:[]},"canvas-viewport":{members:[{name:`width`,type:`number`,required:!0,description:`작업물 좌표 단위로 지정하는 가로 길이입니다.`,guideNote:{guide:`canvas-viewport`,name:`width`,example:`canvas-viewport-static`}},{name:`height`,type:`number`,required:!0,description:`작업물 좌표 단위로 지정하는 세로 길이입니다.`,guideNote:{guide:`canvas-viewport`,name:`height`,example:`canvas-viewport-static`}},{name:`rulers`,type:`CanvasViewportRulers | undefined`,description:"가로와 세로 눈금자를 표시합니다. `unit`은 모서리에 표시하고 `x`와 `y`는 각 방향의 시작 좌표와 간격을 지정합니다. `visible: false`는 격자에 적용되는 간격을 유지하면서 눈금자를 감춥니다.",relatedTypes:[`canvas-viewport-rulers`],guideNote:{guide:`canvas-viewport`,name:`rulers`,example:`canvas-viewport-navigation`}},{name:`label`,type:`string | undefined`,description:`작업 영역의 접근성 이름입니다.`,guideNote:{guide:`canvas-viewport`,name:`label`,example:`canvas-viewport-navigation`}},{name:`fill`,type:`boolean | undefined`,description:`부모가 제공한 가로와 세로 공간을 채웁니다.`,guideNote:{guide:`canvas-viewport`,name:`fill`,example:`workspace#workspace-example`,default:`false`}},{name:`interactive`,type:`boolean | undefined`,description:`포인터와 키보드 탐색을 켭니다. 끈 상태에서도 지정한 뷰로 작업물을 표시합니다.`,guideNote:{guide:`canvas-viewport`,name:`interactive`,example:`canvas-viewport-static`,default:`true`}},{name:`controls`,type:`boolean | undefined`,description:`탐색을 켠 상태에서 확대, 축소, 맞춤 버튼을 표시합니다. 앱 툴바에서 배율을 조작할 때는 끌 수 있습니다.`,guideNote:{guide:`canvas-viewport`,name:`controls`,example:`canvas-viewport-navigation`,default:`true`}},{name:`grid`,type:`boolean | undefined`,description:`작업물에 눈금과 같은 간격의 격자를 표시합니다. 눈금자 표시 여부와 독립적입니다.`,guideNote:{guide:`canvas-viewport`,name:`grid`,example:`canvas-viewport-navigation`,default:`false`}},{name:`pixels-per-unit`,type:`number | undefined`,description:`100% 배율에서 작업물 한 단위에 해당하는 CSS 픽셀 수입니다. 생략하면 영역에 맞춘 크기가 100%입니다.`,guideNote:{guide:`canvas-viewport`,name:`pixels-per-unit`,example:`canvas-viewport-navigation`}},{name:`zoom-limits`,type:`{ min: number; max: number } | undefined`,description:`확대와 축소가 가능한 최소 및 최대 백분율입니다.`,guideNote:{guide:`canvas-viewport`,name:`zoom-limits`,example:`canvas-viewport-navigation`,default:`{ min: 25, max: 400 }`}},{name:`admit-pointer`,type:`((input: MediaPointerAdmission) => boolean) | undefined`,description:`작업물 안의 포인터 입력을 뷰포트 제스처로 받을지 결정합니다.`,relatedTypes:[`media-pointer-admission`],guideNote:{guide:`canvas-viewport`,name:`admit-pointer`,example:`workspace#workspace-example`}},{name:`view`,type:`CanvasViewportView | null | undefined`,description:"뷰포트 중심 기준 CSS 픽셀 이동량 `x`, `y`와 배율 `zoom`을 연결합니다. `null`을 전달하면 작업 영역을 측정한 뒤 맞춥니다.",relatedTypes:[`canvas-viewport-view`],guideNote:{guide:`canvas-viewport`,name:`v-model:view`,example:`canvas-viewport-navigation`,default:`null`}},{name:`@update:view`,eventName:`update:view`,type:`(value: CanvasViewportView | null) => any`,description:`이동, 확대 또는 맞춤으로 작업물의 뷰를 변경하면 새 값을 전달합니다.`,relatedTypes:[`canvas-viewport-view`],guideNote:{guide:`canvas-viewport`,name:`@update:view`,example:`canvas-viewport-navigation`}},{name:`#default`,type:`() => unknown`,description:`작업물 안에 표시할 콘텐츠입니다.`,guideNote:{guide:`canvas-viewport`,name:`#default`,example:`canvas-viewport-static`}}],methods:[{name:`fit`,type:`() => void`,description:`작업물을 가운데에 배치하고 배율 한계 안에서 작업 영역에 맞춥니다.`,guideNote:{guide:`canvas-viewport`,name:`fit`,example:`canvas-viewport-navigation`}},{name:`zoomBy`,type:`(percentagePoints: number) => void`,description:`현재 배율에 전달한 퍼센트포인트를 더합니다. 음수는 축소합니다.`,guideNote:{guide:`canvas-viewport`,name:`zoomBy`,example:`canvas-viewport-navigation`}}]},"canvas-viewport-rulers":{declaration:`export interface CanvasViewportRulers {
  visible?: boolean
  unit?: string
  x?: ViewportRuler
  y?: ViewportRuler
}`,type:`CanvasViewportRulers`,relatedTypes:[`type:8283019b1ccc7f92`]},"canvas-viewport-view":{declaration:`export interface CanvasViewportView {
  x: number
  y: number
  zoom: number
}`,type:`CanvasViewportView`,description:`Displacement from the viewport center in CSS pixels and zoom in percent.`,relatedTypes:[]},card:{members:[{name:`as`,type:`"div" | "section" | "article" | "aside" | "li" | undefined`,description:`문서 구조에 맞춰 카드의 바깥 HTML 요소를 지정합니다.`,guideNote:{guide:`card`,name:`as`,default:`div`}},{name:`title`,type:`string | undefined`,description:`카드 헤더의 인라인 시작 쪽에 표시할 제목입니다.`,guideNote:{guide:`card`,name:`title`}},{name:`description`,type:`string | undefined`,description:`제목 아래에 표시할 선택 설명입니다. 제목을 생략하면 설명만 표시합니다.`,guideNote:{guide:`card`,name:`description`}},{name:`heading-level`,type:`1 | 3 | 4 | 2 | 5 | 6 | undefined`,description:`제목의 HTML 제목 레벨을 지정합니다.`,guideNote:{guide:`card`,name:`heading-level`,default:`3`}},{name:`#actions`,type:`() => VNodeChild`,description:`헤더의 인라인 끝 쪽에 동작이나 상태를 배치합니다. 공간이 좁으면 제목과 설명 아래로 줄을 바꿉니다.`,guideNote:{guide:`card`,name:`#actions`}},{name:`#default`,type:`() => VNodeChild`,description:`카드 본문에 필요한 콘텐츠를 배치합니다.`,guideNote:{guide:`card`,name:`#default`}},{name:`#footer`,type:`() => VNodeChild`,description:`본문 아래에 보조 정보나 동작을 배치합니다.`,guideNote:{guide:`card`,name:`#footer`}}],methods:[]},carousel:{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`paused`,type:`boolean | undefined`,description:`자동 재생을 일시 정지할지 외부 상태와 연결합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`string | null | undefined`,description:`현재 슬라이드 id를 외부 상태에 연결합니다.`,guideNote:{guide:`carousel`,name:`v-model`}},{name:`default-value`,type:`string | null | undefined`,description:`처음 표시할 슬라이드의 id입니다.`,guideNote:{guide:`carousel`,name:`default-value`}},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string | null) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`orientation`,type:`"horizontal" | "vertical" | undefined`,description:`항목이나 조작 영역의 가로 또는 세로 방향을 지정합니다.`},{name:`slides`,type:`readonly (string | Slide)[]`,required:!0,description:`슬라이드의 id, 제목과 설명을 지정합니다.`,relatedTypes:[`type:9f2d67de564e472e`],guideNote:{guide:`carousel`,name:`slides`}},{name:`default-paused`,type:`boolean | undefined`,description:`자동 재생의 초기 일시 정지 상태를 지정합니다.`},{name:`autoplay`,type:`boolean | CarouselAutoplayOptions | undefined`,description:`슬라이드를 자동으로 넘길지와 재생 옵션을 지정합니다.`,relatedTypes:[`type:d75618fb403694d2`]},{name:`get-slide-label`,type:`((id: string, index: number, count: number) => string) | undefined`,description:`식별자와 현재 순서, 전체 개수로 각 슬라이드의 접근성 이름을 만듭니다.`},{name:`get-indicator-label`,type:`((id: string, index: number, count: number) => string) | undefined`,description:`해당 슬라이드로 이동하는 인디케이터의 접근성 이름을 만듭니다.`},{name:`indicator-group-label`,type:`string | undefined`,description:`슬라이드 인디케이터를 묶는 영역의 접근성 이름입니다.`},{name:`get-pause-label`,type:`((paused: boolean) => string) | undefined`,description:`일시 정지 여부에 따라 재생 버튼의 접근성 이름을 만듭니다.`},{name:`@announce`,eventName:`announce`,type:`(_value: string) => any`,description:`보조 기술에 읽어 줄 활성 슬라이드 안내 문구를 전달합니다.`},{name:`@update:paused`,eventName:`update:paused`,type:`(_value: boolean) => any`,description:`자동 재생의 일시 정지 상태가 바뀌면 새 값을 전달합니다.`},{name:`indicators`,type:`boolean | undefined`,description:`슬라이드 이동 표시점을 표시합니다.`,guideNote:{guide:`carousel`,name:`indicators`}},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`wrap`,type:`boolean | undefined`,description:`마지막 슬라이드 다음에 첫 슬라이드로 순환할 수 있게 합니다.`},{name:`#default`,type:`(props: CarouselRootSlotProps) => VNodeChild`,relatedTypes:[`type:fe694ca178bd3221`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#slide`,type:`(state: { slide: Slide }) => VNodeChild`,relatedTypes:[`type:9f2d67de564e472e`],description:`현재 slide 데이터로 본문을 직접 구성합니다.`,guideNote:{guide:`carousel`,name:`#slide`}},{name:`#controls`,type:`(state: CarouselRootSlotProps) => VNodeChild`,relatedTypes:[`type:fe694ca178bd3221`],description:`슬라이드의 배치는 유지하고 이동 및 재생 버튼을 직접 배치합니다.`,guideNote:{guide:`carousel`,name:`#controls`,example:`carousel-indicators`}}],methods:[]},"carousel-indicator":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`value`,type:`string`,required:!0,description:`이동 표시를 slides 항목의 id에 연결합니다.`,guideNote:{guide:`carousel`,name:`Indicator value`}},{name:`#default`,type:`(props: CarouselIndicatorSlotProps) => VNodeChild`,relatedTypes:[`type:01a51588d8323525`],description:`해당 슬라이드로 이동하고 현재 슬라이드를 표시합니다.`}],methods:[]},"carousel-indicator-group":{members:[{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`#default`,type:`(props: CarouselRootSlotProps) => VNodeChild`,relatedTypes:[`type:fe694ca178bd3221`],description:`슬라이드마다 연결된 이동 버튼을 묶습니다.`}],methods:[]},"carousel-next":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`#default`,type:`(props: CarouselRootSlotProps) => VNodeChild`,relatedTypes:[`type:fe694ca178bd3221`],description:`다음 항목, 단계 또는 페이지로 이동합니다.`}],methods:[]},"carousel-pause":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: {
  value: string | null
  index: number | null
  count: number
  paused: boolean
  disabled: boolean
}) => any`,description:`슬라이드의 자동 재생을 일시 정지하거나 다시 시작합니다.`}],methods:[]},"carousel-previous":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`#default`,type:`(props: CarouselRootSlotProps) => VNodeChild`,relatedTypes:[`type:fe694ca178bd3221`],description:`직전 항목, 단계 또는 페이지로 이동합니다.`}],methods:[]},"cascade-select":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`cascade-select`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`inline`,type:`boolean | undefined`,description:`계층 목록을 화면에 바로 표시합니다. 팝업과 같은 노드와 선택 모델을 사용합니다.`,guideNote:{guide:`cascade-select`,name:`inline`,default:`false`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`string | null | undefined`,description:"선택한 노드의 `id`를 연결합니다. 선택이 없으면 `null`입니다.",guideNote:{guide:`cascade-select`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`cascade-select`,name:`readonly`}},{name:`default-value`,type:`string | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string | null) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`shift`,type:`boolean | undefined`,description:`팝업을 열린 방향에 수직인 축에서 이동해 경계 안에 맞춥니다. 이 옵션은 avoid-collisions의 이동 설정을 덮어씁니다.`},{name:`nodes`,type:`readonly TreeNodeInput<string>[] & readonly CascadeNode[]`,required:!0,description:`id와 parentID로 계층을 지정합니다. 노드에 icon을 넣으면 선택 목록의 항목 이름 앞에 표시합니다.`,relatedTypes:[`type:f8984eddfd8db417`,`type:dd9bc8434dbc2b53`],guideNote:{guide:`cascade-select`,name:`nodes`}},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`@highlight`,eventName:`highlight`,type:`(_value: string | null) => any`,description:"키보드나 포인터로 강조한 항목의 값을 전달합니다. 강조가 해제되면 `null`을 받습니다."},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`open`,type:`boolean | undefined`,description:`팝업 방식에서 목록의 열림 상태를 연결합니다.`,guideNote:{guide:`cascade-select`,name:`v-model:open`}},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`지정한 방향에 공간이 부족하면 반대쪽도 검토합니다. 이 옵션은 avoid-collisions의 뒤집기 설정을 덮어씁니다.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`text-value`,type:`((id: string) => string) | undefined`,description:`노드 id에 해당하는 표시 이름을 반환합니다.`,guideNote:{guide:`cascade-select`,name:`text-value`}},{name:`@close-request`,eventName:`closeRequest`,type:`(_reason: PopupCloseReason) => any`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(_value: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`column-labels`,type:`readonly string[] | undefined`,description:`각 열의 접근성 이름을 순서대로 지정합니다.`,guideNote:{guide:`cascade-select`,name:`column-labels`}},{name:`placeholder`,type:`string | undefined`,description:`선택하지 않았을 때 표시할 안내입니다.`,guideNote:{guide:`cascade-select`,name:`placeholder`}},{name:`eligible`,type:`((id: string) => boolean) | undefined`,description:`이동하거나 선택할 수 있는 후보를 제한하는 조건을 지정합니다.`},{name:`selectable`,type:`((id: string, leaf: boolean) => boolean) | undefined`,description:`항목 식별자와 리프 여부를 받아 해당 항목을 선택할 수 있는지 판단합니다.`},{name:`clearable`,type:`boolean | undefined`,description:`선택을 지울 수 있는 버튼을 표시합니다.`,guideNote:{guide:`cascade-select`,name:`clearable`}},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`}],methods:[]},chart:{members:[{name:`limits`,type:`ChartLimits | undefined`,description:`차트가 처리할 데이터와 계열의 크기 제한을 지정합니다.`,relatedTypes:[`type:c56b5ae7303dbd7c`]},{name:`model-value`,type:`ChartSelection<ID> | undefined`,description:`현재 값을 외부 상태와 연결합니다.`,relatedTypes:[`type:a206f89c320da679`]},{name:`default-model-value`,type:`ChartSelection<ID> | undefined`,description:`선택값을 외부에서 제어하지 않을 때 적용할 초기 선택입니다.`,relatedTypes:[`type:a206f89c320da679`]},{name:`active-datum`,type:`ID | null | undefined`,description:`현재 활성 데이터 항목의 식별자를 연결합니다.`},{name:`default-active-datum`,type:`ID | null | undefined`,description:`처음 활성화할 데이터 항목의 식별자를 지정합니다.`},{name:`cursor`,type:`ID | null | undefined`,description:`키보드 탐색 커서가 가리키는 데이터 항목의 식별자를 연결합니다.`},{name:`default-cursor`,type:`ID | null | undefined`,description:`탐색 커서의 초기 데이터 항목 식별자를 지정합니다.`},{name:`view`,type:`ChartViewState<ID> | null | undefined`,description:`이동과 확대가 적용된 축별 표시 범위를 연결합니다.`,relatedTypes:[`type:fd29b2e7bf9b487c`]},{name:`default-view`,type:`ChartViewState<ID> | null | undefined`,description:`표시 범위를 외부에서 제어하지 않을 때 적용할 초기 범위입니다.`,relatedTypes:[`type:fd29b2e7bf9b487c`]},{name:`patch`,type:`ChartPatch<ID> | null | undefined`,description:`현재 차트 데이터에 적용할 변경분을 전달합니다.`,relatedTypes:[`type:83373a4f54e31114`]},{name:`dom`,type:`| Omit<DOMChartOptions<ID>, 'navigation' | 'root' | 'canvas' | 'controller'>
  | undefined`,description:`접근성 이름과 렌더러 등 Sectile의 DOM 설정입니다. renderer로 Canvas2D 또는 WebGL2를 선택하고 overlay로 축, 그리드, 범례를 그릴 주체를 지정합니다.`,relatedTypes:[`type:9a98b94e7104868b`],guideNote:{guide:`chart`,name:`dom`}},{name:`@error`,eventName:`error`,type:`(error: unknown) => void`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: ChartSelection<ID>) => unknown`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`type:a206f89c320da679`]},{name:`@update:active-datum`,eventName:`update:activeDatum`,type:`(value: ID | null) => unknown`,description:`활성 데이터 항목이 바뀌면 새 식별자를 전달합니다.`},{name:`@update:cursor`,eventName:`update:cursor`,type:`(value: ID | null) => unknown`,description:`키보드 탐색 커서가 이동하면 새 항목의 식별자를 전달합니다.`},{name:`@update:view`,eventName:`update:view`,type:`(value: ChartViewState<ID> | null) => unknown`,description:`이동이나 확대 후 차트의 새 표시 범위를 전달합니다.`,relatedTypes:[`type:fd29b2e7bf9b487c`]},{name:`@command`,eventName:`command`,type:`(command: ChartCommand<ID>) => unknown`,description:`차트 상호작용에서 발생한 명령과 해당 데이터를 전달합니다.`,relatedTypes:[`type:3fa74029e5f5d2b0`]},{name:`styles`,type:`ChartStyles | undefined`,description:"차트가 그리는 요소와 축, 보조선, 범례, 툴팁의 외형을 설정합니다. 팔레트는 계열이나 원형 조각 순서로 반복합니다. 테마 기본값에 요소별 옵션을 적용하고 `bySeries`와 `byId`가 지정한 속성을 차례로 덮어씁니다. 계열은 데이터 필드나 선언한 레이어 ID, 항목은 행이나 마크의 ID로 찾습니다. 차트 prop이나 `createChartData`에 전달할 수 있습니다. 내장 Canvas 렌더러에서 적용됩니다. DOM에 사용자 렌더러를 지정한 경우 마크는 그 렌더러가 그립니다.",relatedTypes:[`chart-styles`],guideNote:{guide:`chart`,name:`styles`,example:`chart-mark-styles`}},{name:`series`,type:`ChartSeries | undefined`,description:"한 개의 선 또는 막대 계열의 데이터와 두 축을 설정합니다. `type`은 `line`과 `bar`를 지원하며 기본값은 `line`입니다.",relatedTypes:[`type:498b9a3b1c23c28f`],guideNote:{guide:`chart`,name:`series`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:"기본 Canvas 테마의 애니메이션 설정입니다. `threshold`는 플롯이 화면에 보이는 비율로, 0부터 1까지 지정하며 기본값은 0입니다. `enter: true`는 기준에 도달하고 데이터가 준비되면 마크를 그립니다. `enter: { delay: 200 }`은 시작을 200ms 늦춥니다. `leave: true`는 기준 미만으로 내려가면 축과 범례를 유지하며 마크를 숨깁니다. 다시 기준에 도달하면 `enter`를 재생합니다. `update: true`는 데이터 갱신에 적용됩니다. 모션 감소 설정을 따릅니다.",guideNote:{guide:`chart`,name:`animate`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`grid`,type:`ChartGrid | undefined`,description:"기본 Canvas 테마의 보조선 방향입니다. `x`는 세로, `y`는 가로, `both`는 두 방향, `none`은 숨김, `auto`는 주 수치축을 따릅니다.",relatedTypes:[`type:a71c37345bed2a99`],guideNote:{guide:`chart`,name:`grid`}},{name:`format-tick`,type:`ChartTickFormatter | undefined`,description:"기본 Canvas 테마의 축 눈금 텍스트를 바꿉니다. 빈 문자열은 라벨을 숨기고, `undefined`는 기본 서식을 사용합니다.",relatedTypes:[`type:1684157262b37af5`],guideNote:{guide:`chart`,name:`format-tick`}},{name:`tooltip`,type:`boolean | "shared" | undefined`,description:"`shared`는 첫 번째 계열의 X축을 기준으로 같은 축 값을 가진 계열을 한 툴팁에 표시합니다. 가로 막대는 Y 범주를 기준으로 묶습니다. 기본값 `true`는 가리키거나 포커스한 개별 항목을 표시하고, `false`는 툴팁을 숨깁니다. `true`에서 계열이 여럿이면 그 항목의 계열을 강조하고 나머지 계열을 흐리게 표시합니다. 선은 가리킨 X값에서 가장 가까운 점을 고릅니다.",guideNote:{guide:`chart`,name:`tooltip`}},{name:`tooltip-group`,type:`ChartTooltipGroup | undefined`,description:`공유 툴팁에서 여러 축 값을 하나의 그룹 이름으로 묶습니다.`,relatedTypes:[`chart-tooltip-group`],guideNote:{guide:`chart`,name:`tooltip-group`}},{name:`#default`,type:`(scope: ChartRootSlotProps<ID>) => VNodeChild`,relatedTypes:[`type:79fcb6a93a062908`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<ID>) => VNodeChild`,relatedTypes:[`chart-tooltip-datum`],description:`마크나 계열의 값으로 내용을 구성합니다. 공유 툴팁은 items, 집계 마크는 aggregate, 정의로 만든 차트의 관측값은 info로 전달합니다.`,guideNote:{guide:`chart`,name:`#tooltip`}}],methods:[{name:`getCanvas`,type:`() => HTMLCanvasElement | null`,description:`현재 차트의 렌더링 캔버스를 반환합니다.`},{name:`getDeclarationDiagnostics`,type:`() => ChartDeclarationDiagnostics`,relatedTypes:[`type:883a2a8281e18e68`],description:`등록한 축과 계열 선언의 진단 결과를 반환합니다.`},{name:`refresh`,type:`() => void`,description:`현재 선언과 데이터로 차트를 다시 계산합니다.`}]},"chart-provider":{members:[{name:`#default`,type:`(props: ChartProviderSlotProps<ID>) => VNodeChild`,relatedTypes:[`type:8847c59f0838b8f2`],description:`이 Provider에서 설정한 상태나 동작을 사용해야 하는 하위 컴포넌트를 배치합니다.`}],methods:[]},"chart-root":{members:[{name:`limits`,type:`ChartLimits | undefined`,description:`차트가 처리할 데이터와 계열의 크기 제한을 지정합니다.`,relatedTypes:[`type:c56b5ae7303dbd7c`]},{name:`model-value`,type:`ChartSelection<ID> | undefined`,description:`현재 값을 외부 상태와 연결합니다.`,relatedTypes:[`type:a206f89c320da679`]},{name:`default-model-value`,type:`ChartSelection<ID> | undefined`,description:`선택값을 외부에서 제어하지 않을 때 적용할 초기 선택입니다.`,relatedTypes:[`type:a206f89c320da679`]},{name:`active-datum`,type:`ID | null | undefined`,description:`현재 활성 데이터 항목의 식별자를 연결합니다.`},{name:`default-active-datum`,type:`ID | null | undefined`,description:`처음 활성화할 데이터 항목의 식별자를 지정합니다.`},{name:`cursor`,type:`ID | null | undefined`,description:`키보드 탐색 커서가 가리키는 데이터 항목의 식별자를 연결합니다.`},{name:`default-cursor`,type:`ID | null | undefined`,description:`탐색 커서의 초기 데이터 항목 식별자를 지정합니다.`},{name:`view`,type:`ChartViewState<ID> | null | undefined`,description:`이동과 확대가 적용된 축별 표시 범위를 연결합니다.`,relatedTypes:[`type:fd29b2e7bf9b487c`]},{name:`default-view`,type:`ChartViewState<ID> | null | undefined`,description:`표시 범위를 외부에서 제어하지 않을 때 적용할 초기 범위입니다.`,relatedTypes:[`type:fd29b2e7bf9b487c`]},{name:`patch`,type:`ChartPatch<ID> | null | undefined`,description:`현재 차트 데이터에 적용할 변경분을 전달합니다.`,relatedTypes:[`type:83373a4f54e31114`]},{name:`dom`,type:`| Omit<DOMChartOptions<ID>, 'navigation' | 'root' | 'canvas' | 'controller'>
  | undefined`,description:`DOM 차트 연결에 전달할 상호작용 및 배치 설정입니다.`,relatedTypes:[`type:9a98b94e7104868b`]},{name:`@error`,eventName:`error`,type:`(error: unknown) => void`,description:`컴포넌트에서 처리 중 발생한 오류를 전달합니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: ChartSelection<ID>) => unknown`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`type:a206f89c320da679`]},{name:`@update:active-datum`,eventName:`update:activeDatum`,type:`(value: ID | null) => unknown`,description:`활성 데이터 항목이 바뀌면 새 식별자를 전달합니다.`},{name:`@update:cursor`,eventName:`update:cursor`,type:`(value: ID | null) => unknown`,description:`키보드 탐색 커서가 이동하면 새 항목의 식별자를 전달합니다.`},{name:`@update:view`,eventName:`update:view`,type:`(value: ChartViewState<ID> | null) => unknown`,description:`이동이나 확대 후 차트의 새 표시 범위를 전달합니다.`,relatedTypes:[`type:fd29b2e7bf9b487c`]},{name:`@command`,eventName:`command`,type:`(command: ChartCommand<ID>) => unknown`,description:`차트 상호작용에서 발생한 명령과 해당 데이터를 전달합니다.`,relatedTypes:[`type:3fa74029e5f5d2b0`]},{name:`styles`,type:`ChartStyles | undefined`,description:"차트가 그리는 요소와 축, 보조선, 범례, 툴팁의 외형을 설정합니다. 팔레트는 계열이나 원형 조각 순서로 반복합니다. 테마 기본값에 요소별 옵션을 적용하고 `bySeries`와 `byId`가 지정한 속성을 차례로 덮어씁니다. 계열은 데이터 필드나 선언한 레이어 ID, 항목은 행이나 마크의 ID로 찾습니다. 차트 prop이나 `createChartData`에 전달할 수 있습니다.",relatedTypes:[`chart-styles`],guideNote:{guide:`chart`,name:`Root styles`,example:`chart-mark-styles`}},{name:`series`,type:`ChartSeries | undefined`,description:`차트에서 그릴 데이터 계열의 선언을 전달합니다.`,relatedTypes:[`type:498b9a3b1c23c28f`]},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`기본 Canvas 테마에서 마크의 등장과 퇴장 기준, 데이터 갱신 애니메이션을 설정합니다.`,typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`grid`,type:`ChartGrid | undefined`,description:`플롯에 표시할 격자선 설정을 전달합니다.`,relatedTypes:[`type:a71c37345bed2a99`]},{name:`format-tick`,type:`ChartTickFormatter | undefined`,description:`축 눈금 값의 표시 문자열을 반환하는 함수를 지정합니다.`,relatedTypes:[`type:1684157262b37af5`]},{name:`tooltip`,type:`boolean | "shared" | undefined`,description:`차트의 기본 데이터 툴팁을 켜거나 여러 계열 값을 함께 표시하도록 지정합니다.`},{name:`tooltip-group`,type:`ChartTooltipGroup | undefined`,description:`툴팁에서 함께 표시할 데이터 계열의 묶음 정보를 전달합니다.`,relatedTypes:[`chart-tooltip-group`]},{name:`#default`,type:`(scope: ChartRootSlotProps<ID>) => VNodeChild`,relatedTypes:[`type:79fcb6a93a062908`],description:`같은 컨트롤러로 차트를 그리며 공통 툴팁과 스타일을 적용합니다.`},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<ID>) => VNodeChild`,relatedTypes:[`chart-tooltip-datum`],description:`활성 데이터 항목의 값을 받아 툴팁 콘텐츠를 렌더링합니다.`}],methods:[{name:`getCanvas`,type:`() => HTMLCanvasElement | null`,description:`현재 차트의 렌더링 캔버스를 반환합니다.`},{name:`getDeclarationDiagnostics`,type:`() => ChartDeclarationDiagnostics`,relatedTypes:[`type:883a2a8281e18e68`],description:`등록한 축과 계열 선언의 진단 결과를 반환합니다.`},{name:`refresh`,type:`() => void`,description:`현재 선언과 데이터로 차트를 다시 계산합니다.`}]},"chart-axis-view":{members:[{name:`axis`,type:`StableID | undefined`,description:`이 보기 또는 탐색 조작을 적용할 축의 식별자를 지정합니다.`,relatedTypes:[`type:a807f85bc3d02e54`]},{name:`initial`,type:`ChartAxisViewWindow | undefined`,description:`해당 축에서 처음 표시할 구간을 지정합니다.`,relatedTypes:[`type:ef431d941f8f012c`]},{name:`trailing`,type:`ChartTrailingViewWindow | undefined`,description:`축 끝에서부터 표시할 범위를 지정합니다. 시간축은 { kind: 'duration', milliseconds }로, 범주형 축은 { kind: 'categories', count }로 설정합니다. initial과 함께 지정할 수 없으며, follow-end를 사용하면 최신 구간을 보는 동안 요청한 범위를 유지합니다.`,relatedTypes:[`type:9306c93c85d1a25b`]},{name:`minimum-span`,type:`number | undefined`,description:`확대할 때 축에서 최소한으로 유지할 구간의 폭을 지정합니다.`},{name:`maximum-span`,type:`number | undefined`,description:`축소할 때 허용할 구간의 최대 폭을 지정합니다.`},{name:`update`,type:`ChartAxisViewUpdateMode | undefined`,description:`축의 데이터 범위가 바뀔 때 현재 표시 구간을 갱신하는 방식을 지정합니다.`,relatedTypes:[`type:f9294368f8c6d3cd`]}],methods:[]},"chart-band":{members:[{name:`get-lower`,type:`ChartAccessor<Datum, number | null> | undefined`,description:`데이터 항목에서 범위의 하한을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`get-upper`,type:`ChartAccessor<Datum, number | null> | undefined`,description:`데이터 항목에서 범위의 상한을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`data`,type:`readonly Datum[]`,required:!0,description:`이 계열에서 그릴 데이터 항목을 전달합니다.`},{name:`get-id`,type:`ChartAccessor<Datum, ID> | undefined`,description:`계열의 데이터 항목마다 안정적인 식별자를 반환하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`x-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 가로축의 식별자를 지정합니다.`},{name:`y-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 세로축의 식별자를 지정합니다.`},{name:`get-x`,type:`ChartAccessor<Datum, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 가로축 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]}],methods:[]},"chart-bar":{members:[{name:`orientation`,type:`"horizontal" | "vertical" | undefined`,description:`항목이나 조작 영역의 가로 또는 세로 방향을 지정합니다.`},{name:`placement`,type:`ChartBarPlacement | undefined`,description:`grouped로 막대를 나란히 배치하거나 stack에 같은 ID를 지정해 쌓습니다. 양수와 음수는 0에서 서로 반대쪽으로 쌓입니다.`,relatedTypes:[`type:a2215b0bce1ae86b`],guideNote:{guide:`chart`,name:`Bar placement`}},{name:`x-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 가로축의 식별자를 지정합니다.`},{name:`y-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 세로축의 식별자를 지정합니다.`},{name:`get-x`,type:`ChartAccessor<Datum, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 가로축 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]},{name:`get-y`,type:`ChartAccessor<Datum, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 세로축 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]},{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`data`,type:`readonly Datum[]`,required:!0,description:`이 계열에서 그릴 데이터 항목을 전달합니다.`},{name:`get-id`,type:`ChartAccessor<Datum, ID> | undefined`,description:`계열의 데이터 항목마다 안정적인 식별자를 반환하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`}],methods:[]},"chart-box-plot":{members:[{name:`get-summary`,type:`ChartAccessor<Datum, ChartBoxSummary> | undefined`,description:`데이터 항목에서 최솟값, 사분위수, 중앙값, 최댓값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:c14f267a30034ec8`]},{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`data`,type:`readonly Datum[]`,required:!0,description:`이 계열에서 그릴 데이터 항목을 전달합니다.`},{name:`get-id`,type:`ChartAccessor<Datum, ID> | undefined`,description:`계열의 데이터 항목마다 안정적인 식별자를 반환하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`x-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 가로축의 식별자를 지정합니다.`},{name:`y-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 세로축의 식별자를 지정합니다.`},{name:`get-x`,type:`ChartAccessor<Datum, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 가로축 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]}],methods:[]},"chart-candlestick":{members:[{name:`get-open`,type:`ChartAccessor<Datum, number> | undefined`,description:`데이터 항목에서 시가를 읽어 오는 함수를 지정합니다. 생략하면 open 필드를 읽습니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`get-high`,type:`ChartAccessor<Datum, number> | undefined`,description:`데이터 항목에서 고가를 읽어 오는 함수를 지정합니다. 생략하면 high 필드를 읽습니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`get-low`,type:`ChartAccessor<Datum, number> | undefined`,description:`데이터 항목에서 저가를 읽어 오는 함수를 지정합니다. 생략하면 low 필드를 읽습니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`get-close`,type:`ChartAccessor<Datum, number> | undefined`,description:`데이터 항목에서 종가를 읽어 오는 함수를 지정합니다. 생략하면 close 필드를 읽습니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`body`,type:`| { readonly ratio?: number | undefined; readonly maximum?: number | undefined }
  | undefined`,description:`몸통 너비를 이웃 캔들과의 간격에 대한 비율(ratio, 기본 0.64)과 최대 픽셀(maximum, 기본 14)로 정합니다.`,guideNote:{guide:`chart`,name:`Candlestick body`}},{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`data`,type:`readonly Datum[]`,required:!0,description:`이 계열에서 그릴 데이터 항목을 전달합니다.`},{name:`get-id`,type:`ChartAccessor<Datum, ID> | undefined`,description:`계열의 데이터 항목마다 안정적인 식별자를 반환하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`x-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 가로축의 식별자를 지정합니다.`},{name:`y-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 세로축의 식별자를 지정합니다.`},{name:`get-x`,type:`ChartAccessor<Datum, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 가로축 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]}],methods:[]},"chart-cartesian":{members:[],methods:[]},"chart-center":{members:[{name:`value`,type:`string | number`,required:!0,description:`도넛 중앙에 표시할 값을 지정합니다.`},{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`}],methods:[]},"chart-data":{declaration:`export type ChartData<
  Kind extends ChartDataKind,
  Row extends object = object
> = ChartDataKinds<Row>[Kind] & StyleOptions<Kind, SeriesKey<Kind, Row>>`,type:`ChartData<Kind, Row>`,relatedTypes:[`chart-data-kind`,`type:7108c4dba4f5f390`,`type:fb742623fe4d1f35`,`type:1592ea811932b1d8`]},"chart-data-kind":{declaration:`export type ChartDataKind = keyof ChartDataKinds<object>`,type:`keyof ChartDataKinds<object>`,relatedTypes:[`type:7108c4dba4f5f390`]},"chart-external-view-controls":{members:[],methods:[]},"chart-heatmap":{members:[{name:`get-value`,type:`ChartAccessor<Datum, number> | undefined`,description:`데이터 항목에서 축이나 계열이 사용할 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`value-field`,type:`string | undefined`,description:`축이나 계열이 값으로 읽을 데이터 필드의 이름을 지정합니다.`},{name:`projection`,type:`| 'raw'
  | { readonly kind: 'aggregate'; readonly reduction: ChartHeatmapReduction }
  | undefined`,description:`데이터를 그대로 그리거나 같은 위치의 항목을 집계해 그리는 방식을 지정합니다.`,relatedTypes:[`type:b1c842bd7ea8ea6b`]},{name:`x-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 가로축의 식별자를 지정합니다.`},{name:`y-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 세로축의 식별자를 지정합니다.`},{name:`get-x`,type:`ChartAccessor<Datum, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 가로축 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]},{name:`get-y`,type:`ChartAccessor<Datum, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 세로축 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]},{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`data`,type:`readonly Datum[]`,required:!0,description:`이 계열에서 그릴 데이터 항목을 전달합니다.`},{name:`get-id`,type:`ChartAccessor<Datum, ID> | undefined`,description:`계열의 데이터 항목마다 안정적인 식별자를 반환하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`}],methods:[]},"chart-interval":{members:[{name:`get-start`,type:`ChartAccessor<Datum, ChartTemporalValue> | undefined`,description:`막대가 나타낼 시간 구간의 시작을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:55b40c60639a99ed`]},{name:`get-end`,type:`ChartAccessor<Datum, ChartTemporalValue> | undefined`,description:`막대가 나타낼 시간 구간의 끝을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:55b40c60639a99ed`]},{name:`get-lane`,type:`ChartAccessor<Datum, ChartCategory> | undefined`,description:`시간 구간을 배치할 세로축의 범주를 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:e19de866b2058d95`]},{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`data`,type:`readonly Datum[]`,required:!0,description:`이 계열에서 그릴 데이터 항목을 전달합니다.`},{name:`get-id`,type:`ChartAccessor<Datum, ID> | undefined`,description:`계열의 데이터 항목마다 안정적인 식별자를 반환하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`x-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 가로축의 식별자를 지정합니다.`},{name:`y-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 세로축의 식별자를 지정합니다.`}],methods:[]},"chart-legend":{members:[{name:`items`,type:`| readonly {
      id?: ChartID | undefined
      label: string
      value?: string | number | undefined
      colorIndex?: number | undefined
      color?: string | undefined
      series?: ChartID | undefined
      mark?: keyof ChartMarkStyles | undefined
    }[]
  | undefined`,description:"표시할 계열이나 구간의 이름과 값을 전달합니다. `series`에 레이어 ID를, `mark`에 `bar`, `line`, `point`처럼 요소 종류를 주면 차트의 계열 색을 사용합니다. 조각처럼 개별 색을 읽는 항목은 `id`와 `mark`를 지정합니다. `colorIndex`는 팔레트 위치를 바꾸고 `color`는 범례 색을 직접 지정합니다.",relatedTypes:[`type:696b3a94bf60f220`,`type:5d168420a4b498ad`],guideNote:{guide:`chart`,name:`ChartLegend items`},typeSummary:`readonly { id?, label, value?, colorIndex?, color?, series?, mark? }[] | undefined`},{name:`align`,type:`"start" | "center" | undefined`,description:`범례 항목을 시작 쪽 또는 가운데에 정렬합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`}],methods:[]},"chart-line":{members:[{name:`get-y`,type:`ChartAccessor<Datum, ChartAxisInputValue | null> | undefined`,description:`데이터 항목에서 세로축 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]},{name:`missing`,type:`"break" | undefined`,description:`break를 지정하면 Y값이 null인 위치에서 선을 끊습니다.`,guideNote:{guide:`chart`,name:`Line missing`}},{name:`interpolation`,type:`"linear" | "step-after" | undefined`,description:`step-after는 다음 X 위치에 도달할 때까지 이전 값을 유지합니다.`,guideNote:{guide:`chart`,name:`Line interpolation`,example:`line-chart#chart-cumulative`}},{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`data`,type:`readonly Datum[]`,required:!0,description:`이 계열에서 그릴 데이터 항목을 전달합니다.`},{name:`get-id`,type:`ChartAccessor<Datum, ID> | undefined`,description:`계열의 데이터 항목마다 안정적인 식별자를 반환하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`x-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 가로축의 식별자를 지정합니다.`},{name:`y-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 세로축의 식별자를 지정합니다.`},{name:`get-x`,type:`ChartAccessor<Datum, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 가로축 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]}],methods:[]},"chart-navigation":{members:[{name:`axes`,type:`readonly StableID[] | undefined`,description:`이동이나 확대를 적용할 축의 식별자 목록을 지정합니다.`,relatedTypes:[`type:a807f85bc3d02e54`]},{name:`drag`,type:`DOMChartDragMode | undefined`,description:`포인터를 끌 때 차트 보기가 이동하거나 범위를 선택하는 방식을 지정합니다.`,relatedTypes:[`type:9bf168f7fe5cc691`]},{name:`wheel`,type:`DOMChartWheelMode | undefined`,description:`휠 입력에서 사용할 차트 탐색 방식을 지정합니다.`,relatedTypes:[`type:5137943383604b23`]},{name:`wheel-modifier`,type:`DOMChartWheelModifier | undefined`,description:`휠 탐색을 활성화할 보조 키를 지정합니다.`,relatedTypes:[`type:fb868504b712ebf3`]},{name:`pinch`,type:`boolean | undefined`,description:`두 손가락 핀치로 확대하고 축소하는 동작을 켭니다.`},{name:`keyboard`,type:`boolean | undefined`,description:`키보드로 차트의 표시 범위를 조작할 수 있게 합니다.`}],methods:[],description:`ChartAxisView로 설정한 축에서 드래그 이동, 휠과 핀치 확대와 축소, 키보드 탐색을 연결합니다.`},"chart-pan-control":{members:[{name:`axis`,type:`StableID | undefined`,description:`이 보기 또는 탐색 조작을 적용할 축의 식별자를 지정합니다.`,relatedTypes:[`type:a807f85bc3d02e54`]},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`step`,type:`number | undefined`,description:`이동 버튼을 한 번 실행할 때 축에서 움직일 간격을 지정합니다.`},{name:`direction`,type:`"backward" | "forward"`,required:!0,description:`축에서 이동하거나 확대할 방향을 지정합니다.`}],methods:[]},"chart-pie":{members:[{name:`inner-radius`,type:`number | undefined`,description:`중심부터 빈 영역까지의 비율입니다. 0보다 크면 가운데가 뚫린 고리로 표시합니다.`,guideNote:{guide:`chart`,name:`Pie inner-radius`,example:`pie-chart#chart-donut`,default:`0`}},{name:`outer-radius`,type:`number | undefined`,description:`사용 가능한 반지름에 대한 바깥쪽 반지름의 비율입니다. 안쪽 반지름보다 커야 하고 최대값은 1입니다.`,guideNote:{guide:`chart`,name:`Pie outer-radius`,example:`pie-chart#chart-donut`,default:`1`}},{name:`get-value`,type:`ChartAccessor<Datum, number> | undefined`,description:`데이터 항목에서 축이나 계열이 사용할 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`value-field`,type:`string | undefined`,description:`축이나 계열이 값으로 읽을 데이터 필드의 이름을 지정합니다.`},{name:`get-label`,type:`ChartAccessor<Datum, string> | undefined`,description:`데이터 항목의 표시 이름을 반환하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`label-field`,type:`string | undefined`,description:`데이터 항목의 표시 이름으로 사용할 필드를 지정합니다.`},{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`data`,type:`readonly Datum[]`,required:!0,description:`이 계열에서 그릴 데이터 항목을 전달합니다.`},{name:`get-id`,type:`ChartAccessor<Datum, ID> | undefined`,description:`계열의 데이터 항목마다 안정적인 식별자를 반환하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`}],methods:[]},"chart-plot":{members:[{name:`#default`,type:`(props: {}) => any`,description:`차트가 그려지는 시각화 영역입니다.`},{name:`#controls`,type:`(props: {}) => any`,description:`플롯 안쪽에 보조 컨트롤을 배치합니다. 마우스 사용자는 호버할 때, 키보드 사용자는 포커스할 때 접근할 수 있습니다.`,guideNote:{guide:`chart`,name:`ChartPlot #controls`}}],methods:[]},"chart-radial":{members:[],methods:[]},"chart-renderer":{members:[],methods:[]},"chart-reset-view":{members:[{name:`axis`,type:`StableID | undefined`,description:`이 보기 또는 탐색 조작을 적용할 축의 식별자를 지정합니다.`,relatedTypes:[`type:a807f85bc3d02e54`]},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`to`,type:`"initial" | "latest" | undefined`,description:`보기를 초기 범위 또는 최신 데이터 범위로 되돌릴지 지정합니다.`}],methods:[]},"chart-scale-legend":{members:[{name:`minimum`,type:`number`,required:!0,description:`색상 범례에서 가장 작은 값으로 표시할 수를 지정합니다.`},{name:`maximum`,type:`number`,required:!0,description:`색상 범례에서 가장 큰 값으로 표시할 수를 지정합니다.`},{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`series`,type:`string | number | undefined`,description:`차트에서 그릴 데이터 계열의 선언을 전달합니다.`}],methods:[]},"chart-scatter":{members:[{name:`projection`,type:`"density" | "raw" | undefined`,description:`데이터를 그대로 그리거나 같은 위치의 항목을 집계해 그리는 방식을 지정합니다.`},{name:`size`,type:`ChartScatterSize<Datum> | undefined`,description:`getValue의 값을 원의 넓이로 표현합니다. maximumRadius로 최대 반지름을 지정합니다.`,relatedTypes:[`type:135347cd3d8b548d`],guideNote:{guide:`chart`,name:`Scatter size`,example:`scatter-chart#chart-bubble`}},{name:`x-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 가로축의 식별자를 지정합니다.`},{name:`y-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 세로축의 식별자를 지정합니다.`},{name:`get-x`,type:`ChartAccessor<Datum, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 가로축 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]},{name:`get-y`,type:`ChartAccessor<Datum, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 세로축 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]},{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`data`,type:`readonly Datum[]`,required:!0,description:`이 계열에서 그릴 데이터 항목을 전달합니다.`},{name:`get-id`,type:`ChartAccessor<Datum, ID> | undefined`,description:`계열의 데이터 항목마다 안정적인 식별자를 반환하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`}],methods:[]},"chart-styles":{declaration:`export type ChartStyles<
  Kind extends MarkStyleKind = MarkStyleKind,
  SeriesID extends ChartID = ChartID
> = Pick<ChartMarkStyles, Kind> & {
  readonly palette?: readonly string[]
  /** Styles for a series field or declared layer ID. */
  readonly bySeries?: ReadonlyMap<SeriesID, Pick<ChartMarkStyles, Kind>>
  /** Styles for a row ID in a data-first chart or a datum ID in a composed chart. */
  readonly byId?: ReadonlyMap<ChartID, ChartDatumStyles<Kind>>
  readonly axis?: ChartTextStyle
  readonly grid?: ChartLineStyle
  readonly legend?: ChartTextStyle & {
    readonly swatchRadius?: number
  }
  readonly tooltip?: ChartTextStyle & {
    readonly background?: string
    readonly borderColor?: string
    readonly cornerRadius?: number
  }
  readonly rise?: string
  readonly fall?: string
  readonly total?: string
  readonly scale?: Readonly<{
    low?: string
    mid?: string
    high?: string
  }>
}`,type:`ChartStyles<Kind, SeriesID>`,relatedTypes:[`type:2da9cdb8117b1758`,`type:696b3a94bf60f220`,`type:5d168420a4b498ad`,`type:312c64abed21a1ce`,`type:a35375ca577e1dc1`,`type:b9e9db142ee7ff2f`],typeSummary:`Pick<ChartMarkStyles, Kind> & { palette?, bySeries?, byId?, axis?, grid?, legend?, tooltip?, rise?, … }`},"chart-tooltip-datum":{declaration:`export interface ChartTooltipDatum<ID extends ChartTooltipID = ChartTooltipID> {
  readonly id: ID | null
  readonly aggregate?: ChartAggregateRepresentative | undefined
  readonly info?: ChartDatumInfo<ID>
  readonly label: string
  readonly series: string
  readonly colorIndex?: number | undefined
  readonly colorMark?: ID | undefined
  readonly colorSeries?: ID | undefined
  readonly markKind?: keyof ChartMarkStyles
  readonly x: AxisValue
  readonly y: AxisValue
  readonly value: AxisValue
  readonly title: string
  readonly description: string | null
  readonly items?: readonly ChartTooltipItem[]
}`,type:`ChartTooltipDatum<ID>`,relatedTypes:[`type:88dc0225f077c047`,`type:ac84f4016ce89832`,`type:94a926cb89670469`,`type:5d168420a4b498ad`,`type:55de7f882244c489`,`type:84741c1d72f61e1e`],typeSummary:`{ id, aggregate?, info?, label, series, colorIndex?, colorMark?, colorSeries?, … }`},"chart-tooltip-group":{declaration:`export type ChartTooltipGroup = (
  value: NonNullable<AxisValue>
) => NonNullable<AxisValue>`,type:`ChartTooltipGroup`,relatedTypes:[`type:55de7f882244c489`]},"chart-view-controls":{members:[{name:`axis`,type:`StableID | undefined`,description:`이 보기 또는 탐색 조작을 적용할 축의 식별자를 지정합니다.`,relatedTypes:[`type:a807f85bc3d02e54`]}],methods:[]},"chart-view-toolbar":{members:[{name:`axes`,type:`readonly {
  id: string | number
  label: string
  orientation?: 'x' | 'y' | undefined
}[]`,required:!0,description:`이동이나 확대를 적용할 축의 식별자 목록을 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`labels`,type:`Partial<Record<ViewAction, string>> | undefined`,description:`각 차트 탐색 동작의 접근성 이름을 지정합니다.`,relatedTypes:[`type:668ff565f19decb6`]}],methods:[]},"chart-waterfall":{members:[{name:`opening-value`,type:`number`,required:!0,description:`첫 번째 증감 항목을 적용하기 전의 시작값을 지정합니다.`},{name:`get-category`,type:`ChartAccessor<Datum, ChartCategory> | undefined`,description:`워터폴 막대를 배치할 가로축의 범주를 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:e19de866b2058d95`]},{name:`get-role`,type:`ChartAccessor<Datum, ChartWaterfallRole> | undefined`,description:`워터폴의 각 항목을 증감 또는 합계로 해석하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:135811e35612a198`]},{name:`get-delta`,type:`ChartAccessor<Datum, number> | undefined`,description:`증감 항목이 누적값에 더하거나 뺄 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`data`,type:`readonly Datum[]`,required:!0,description:`이 계열에서 그릴 데이터 항목을 전달합니다.`},{name:`get-id`,type:`ChartAccessor<Datum, ID> | undefined`,description:`계열의 데이터 항목마다 안정적인 식별자를 반환하는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`]},{name:`x-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 가로축의 식별자를 지정합니다.`},{name:`y-axis`,type:`ID`,required:!0,description:`계열이 값을 투영할 세로축의 식별자를 지정합니다.`}],methods:[]},"chart-x-axis":{members:[{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`scale`,type:`ChartScaleKind | undefined`,description:`데이터 값을 축 위치로 변환하는 스케일 종류를 지정합니다.`,relatedTypes:[`type:e186a7a62b1af0b8`]},{name:`domain`,type:`ChartAxisDomainInput | undefined`,description:`축에 표시할 데이터 값의 범위를 지정합니다.`,relatedTypes:[`type:aacfeb2d93dfdda7`]},{name:`field`,type:`string | undefined`,description:`가로축의 값을 읽을 데이터 키입니다. domain과 ticks로 표시 범위와 눈금 밀도를 조절합니다.`,guideNote:{guide:`chart`,name:`XAxis field`}},{name:`get-value`,type:`ChartAccessor<any, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 축이나 계열이 사용할 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]},{name:`ticks`,type:`number | undefined`,description:`축에 표시할 눈금의 개수를 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`unit`,type:`string | undefined`,description:`축의 값에 적용할 표시 단위를 지정합니다.`}],methods:[]},"chart-y-axis":{members:[{name:`side`,type:`ChartAxisSide | undefined`,description:`right를 지정하면 보조 Y축을 오른쪽에 표시합니다.`,relatedTypes:[`type:28f89ca6b542ddd9`],guideNote:{guide:`chart`,name:`YAxis side`,example:`combo-chart#chart-pareto`}},{name:`id`,type:`ID`,required:!0,description:`축이나 계열을 차트에서 구별하는 식별자를 지정합니다.`},{name:`scale`,type:`ChartScaleKind | undefined`,description:`데이터 값을 축 위치로 변환하는 스케일 종류를 지정합니다.`,relatedTypes:[`type:e186a7a62b1af0b8`]},{name:`domain`,type:`ChartAxisDomainInput | undefined`,description:`축에 표시할 데이터 값의 범위를 지정합니다.`,relatedTypes:[`type:aacfeb2d93dfdda7`]},{name:`field`,type:`string | undefined`,description:`세로축의 값을 읽을 데이터 키입니다. domain과 ticks로 표시 범위와 눈금 밀도를 조절합니다.`,guideNote:{guide:`chart`,name:`YAxis field`}},{name:`get-value`,type:`ChartAccessor<any, ChartAxisInputValue> | undefined`,description:`데이터 항목에서 축이나 계열이 사용할 값을 읽어 오는 함수를 지정합니다.`,relatedTypes:[`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]},{name:`ticks`,type:`number | undefined`,description:`축에 표시할 눈금의 개수를 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`unit`,type:`string | undefined`,description:`축의 값에 적용할 표시 단위를 지정합니다.`}],methods:[]},"chart-zoom-control":{members:[{name:`axis`,type:`StableID | undefined`,description:`이 보기 또는 탐색 조작을 적용할 축의 식별자를 지정합니다.`,relatedTypes:[`type:a807f85bc3d02e54`]},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`factor`,type:`number | undefined`,description:`확대 또는 축소 한 번에 적용할 배율을 지정합니다.`},{name:`direction`,type:`"in" | "out"`,required:!0,description:`축에서 이동하거나 확대할 방향을 지정합니다.`}],methods:[]},checkbox:{members:[{name:`label`,type:`string | undefined`,description:`체크박스의 표시 문구와 접근성 이름을 지정합니다.`,guideNote:{guide:`checkbox`,name:`label`,example:`usage`}},{name:`icon`,type:`Component | undefined`,description:`체크 표시와 라벨 사이에 아이콘을 표시합니다.`,guideNote:{guide:`checkbox`,name:`icon`,example:`checkbox-icon`}},{name:`description`,type:`string | undefined`,description:`라벨 아래에 선택 조건이나 보충 설명을 표시합니다.`,guideNote:{guide:`checkbox`,name:`description`,example:`checkbox-example`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`model-value`,type:`CheckboxValue | undefined`,description:"선택은 `true`, 해제는 `false`, 일부 선택은 `indeterminate`로 표현합니다.",relatedTypes:[`type:1de0a6a3fdc4e768`],guideNote:{guide:`checkbox`,name:`v-model`,example:`checkbox-select-all`}},{name:`default-value`,type:`CheckboxValue | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`,relatedTypes:[`type:1de0a6a3fdc4e768`]},{name:`disabled`,type:`boolean | undefined`,description:`체크 동작과 <kbd>Tab</kbd> 진입을 막습니다.`,guideNote:{guide:`checkbox`,name:`disabled`,example:`checkbox-example`,default:`false`}},{name:`readonly`,type:`boolean | undefined`,description:`포커스를 유지하며 클릭과 <kbd>Space</kbd>를 통한 값 변경을 막습니다.`,guideNote:{guide:`checkbox`,name:`readonly`,example:`checkbox-example`,default:`false`}},{name:`value`,type:`string | undefined`,description:`체크한 상태로 폼을 제출할 때 전달할 값입니다.`,guideNote:{guide:`checkbox`,name:`value`,example:`checkbox-form`}},{name:`name`,type:`string | undefined`,description:`폼을 제출할 때 체크박스 값에 사용할 필드 이름입니다.`,guideNote:{guide:`checkbox`,name:`name`,example:`checkbox-form`}},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: CheckboxValue) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`type:1de0a6a3fdc4e768`]},{name:`#label`,type:`(state: CheckboxSlotProps) => unknown`,relatedTypes:[`type:b63eca11cdbf0b3e`],description:`기본 레이블을 대신할 이름이나 콘텐츠를 렌더링합니다.`},{name:`#indicator`,type:`(state: CheckboxSlotProps) => unknown`,relatedTypes:[`type:b63eca11cdbf0b3e`],description:`선택되거나 일부 선택됐을 때 기본 체크 표시를 교체합니다.`,guideNote:{guide:`checkbox`,name:`#indicator`,example:`checkbox-indicator`}}],methods:[]},"checkbox-group":{members:[{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`checkbox-group`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`readonly string[] | undefined`,description:`선택한 값을 배열로 연결합니다.`,guideNote:{guide:`checkbox-group`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`checkbox-group`,name:`readonly`}},{name:`default-value`,type:`readonly string[] | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: readonly string[]) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`items`,type:`readonly string[] | undefined`,description:`선택 그룹에 포함할 항목의 식별자 목록을 지정합니다.`},{name:`options`,type:`readonly Option[] | undefined`,description:`value, label, 선택 사항인 icon과 disabled로 체크박스를 구성합니다.`,relatedTypes:[`type:6caadd0d9325ec8d`],guideNote:{guide:`checkbox-group`,name:`options`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`}],methods:[]},"checkbox-tree":{members:[{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`checkbox-tree`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`readonly string[] | undefined`,description:`선택된 항목의 id 배열을 연결합니다.`,guideNote:{guide:`checkbox-tree`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`checkbox-tree`,name:`readonly`}},{name:`default-value`,type:`readonly string[] | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: readonly string[]) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`nodes`,type:`readonly TreeNodeInput<string>[] & readonly LabeledTreeNode[]`,required:!0,description:`id, parentID, 선택 사항인 label과 icon으로 트리 항목을 구성합니다. icon은 체크 표시와 항목 이름 사이에 나타납니다.`,relatedTypes:[`type:f8984eddfd8db417`,`type:c0314f11c4613438`],guideNote:{guide:`checkbox-tree`,name:`nodes`}},{name:`default-highlighted-value`,type:`string | null | undefined`,description:`강조 항목을 외부에서 제어하지 않을 때 처음 강조할 값을 지정합니다.`},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`@update:expanded-values`,eventName:`update:expandedValues`,type:`(value: readonly string[]) => any`,description:`펼침 상태가 바뀌면 펼쳐진 항목의 식별자 목록을 전달합니다.`},{name:`@update:highlighted-value`,eventName:`update:highlightedValue`,type:`(value: string | null) => any`,description:`강조된 항목의 값이 바뀌면 새 값을 전달합니다.`},{name:`expanded-values`,type:`readonly string[] | undefined`,description:`펼쳐진 하위 항목의 식별자 목록을 연결합니다.`},{name:`default-expanded-values`,type:`readonly string[] | undefined`,description:`처음 펼쳐 놓을 상위 항목의 id입니다.`,guideNote:{guide:`checkbox-tree`,name:`default-expanded-values`}},{name:`highlighted-value`,type:`string | null | undefined`,description:`키보드 탐색이나 포인터로 강조한 항목의 값을 연결합니다.`},{name:`disabled-propagation`,type:`"self" | "subtree" | undefined`,description:`부모 노드의 비활성 상태를 자식에게 전파할지 지정합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`#item`,type:`(state: { id: string; label: string }) => VNodeChild`,description:`노드의 id와 label을 받아 기본 체크 표시 옆에 표시할 내용을 지정합니다.`,guideNote:{guide:`checkbox-tree`,name:`#item`}}],methods:[{name:`focus`,type:`(options?: FocusOptions | undefined) => void`,description:`노출된 컨트롤에 프로그래밍 방식으로 포커스를 옮깁니다.`}]},"checkbox-value":{declaration:`export type CheckboxValue = SectileCheckboxValue`,type:`CheckboxValue`,relatedTypes:[`type:1de0a6a3fdc4e768`]},"color-picker":{members:[{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`color-picker`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`string | undefined`,description:`선택된 색상 문자열을 연결합니다.`,guideNote:{guide:`color-picker`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`color-picker`,name:`readonly`}},{name:`default-value`,type:`string | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`draft`,type:`string | null | undefined`,description:`편집 중인 문자열을 외부 상태와 연결합니다.`},{name:`default-draft`,type:`string | null | undefined`,description:`편집 문자열을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`format`,type:`ColorFormat | undefined`,description:`색상 값을 표시하거나 편집할 색상 형식을 지정합니다.`,relatedTypes:[`type:7491ad7b26a4e7c1`]},{name:`default-format`,type:`ColorFormat | undefined`,description:`색상 형식을 외부에서 제어하지 않을 때 사용할 초기 형식입니다.`,relatedTypes:[`type:7491ad7b26a4e7c1`]},{name:`allow-alpha`,type:`boolean | undefined`,description:`투명도 채널을 사용할지 지정합니다.`,guideNote:{guide:`color-picker`,name:`allow-alpha`}},{name:`channel-step`,type:`number | undefined`,description:`색상 채널을 한 번 조작할 때 적용할 변경 폭입니다.`},{name:`alpha-step`,type:`number | undefined`,description:`알파 채널을 한 번 조작할 때 적용할 투명도 변경 폭입니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`@update:draft`,eventName:`update:draft`,type:`(_value: string | null) => any`,description:`편집 중인 문자열이 바뀌면 새 값을 전달합니다.`},{name:`@update:format`,eventName:`update:format`,type:`(_value: ColorFormat) => any`,description:`색상 형식이 바뀌면 새 형식을 전달합니다.`,relatedTypes:[`type:7491ad7b26a4e7c1`]},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`#default`,type:`(props: ColorPickerRootSlotProps) => VNodeChild`,relatedTypes:[`type:5090f2c9fbd7b0e4`],description:`text 등 현재 색상 상태를 읽습니다.`,guideNote:{guide:`color-picker`,name:`#default`}}],methods:[]},"color-picker-alpha-slider":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: ColorPickerRootSlotProps) => VNodeChild`,relatedTypes:[`type:5090f2c9fbd7b0e4`],description:`현재 색상의 투명도를 조절합니다.`}],methods:[]},"color-picker-coordinate-input":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`format`,type:`ColorModel`,required:!0,description:`색상 값을 표시하거나 편집할 색상 형식을 지정합니다.`,relatedTypes:[`type:af0882faa9869802`]},{name:`coordinate`,type:`ColorCoordinate`,required:!0,description:`색상 모델에서 이 입력이 편집할 좌표를 지정합니다.`,relatedTypes:[`type:08451f382533dc70`]},{name:`#default`,type:`(props: ColorPickerRootSlotProps) => VNodeChild`,relatedTypes:[`type:5090f2c9fbd7b0e4`],description:`색상 좌표의 값을 숫자로 입력합니다.`}],methods:[]},"color-picker-format-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`format`,type:`ColorFormat`,required:!0,description:`색상 값을 표시하거나 편집할 색상 형식을 지정합니다.`,relatedTypes:[`type:7491ad7b26a4e7c1`]},{name:`#default`,type:`(props: ColorPickerRootSlotProps) => VNodeChild`,relatedTypes:[`type:5090f2c9fbd7b0e4`],description:`색상 값을 표시하고 편집하는 서식을 바꿉니다.`}],methods:[]},"color-picker-native-input":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: ColorPickerRootSlotProps) => VNodeChild`,relatedTypes:[`type:5090f2c9fbd7b0e4`],description:`브라우저의 기본 색상 선택 입력을 연결합니다.`}],methods:[]},"color-picker-swatch":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: ColorPickerRootSlotProps) => VNodeChild`,relatedTypes:[`type:5090f2c9fbd7b0e4`],description:`현재 색상을 색상 견본으로 표시합니다.`}],methods:[]},"color-picker-text-input":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: ColorPickerRootSlotProps) => VNodeChild`,relatedTypes:[`type:5090f2c9fbd7b0e4`],description:`색상 값을 텍스트로 입력하고 편집합니다.`}],methods:[]},"color-picker-value-text":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: ColorPickerRootSlotProps) => VNodeChild`,relatedTypes:[`type:5090f2c9fbd7b0e4`],description:`현재 값의 텍스트 표현을 표시합니다.`}],methods:[]},combobox:{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`id`,type:`string | undefined`,description:`컴포넌트 요소를 외부에서 참조할 때 사용할 id를 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`combobox`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`입력과 결과 목록에 전달할 접근성 이름입니다.`,guideNote:{guide:`combobox`,name:`label`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`string | null | undefined`,description:"선택한 항목의 `id`입니다. 선택이 비어 있으면 `null`입니다.",guideNote:{guide:`combobox`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`combobox`,name:`readonly`}},{name:`default-value`,type:`string | null | undefined`,description:`외부에서 선택값을 제어하지 않을 때 지정할 초기 항목 id입니다.`,guideNote:{guide:`combobox`,name:`default-value`}},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string | null) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`anchor`,type:`ComboboxAnchor | undefined`,description:`팝업의 배치 기준이 되는 요소를 연결합니다.`,relatedTypes:[`type:993102db31c7bf9c`]},{name:`shift`,type:`boolean | undefined`,description:`팝업을 열린 방향에 수직인 축에서 이동해 경계 안에 맞춥니다. 이 옵션은 avoid-collisions의 이동 설정을 덮어씁니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`items`,type:`readonly ComboboxItemOption[]`,required:!0,description:`검색할 항목마다 고유한 id와 label을 전달합니다. icon은 검색 결과의 항목 이름 앞에 표시합니다.`,relatedTypes:[`type:63d7fac6797218a4`],guideNote:{guide:`combobox`,name:`items`}},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`@highlight`,eventName:`highlight`,type:`(_value: string | null) => any`,description:"키보드나 포인터로 강조한 항목의 값을 전달합니다. 강조가 해제되면 `null`을 받습니다."},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`open`,type:`boolean | undefined`,description:`목록의 열린 상태를 외부에서 관리합니다.`,guideNote:{guide:`combobox`,name:`v-model:open`}},{name:`empty-label`,type:`string | undefined`,description:`검색에 일치하는 항목이 없을 때 표시할 문구입니다.`,guideNote:{guide:`combobox`,name:`empty-label`}},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`지정한 방향에 공간이 부족하면 반대쪽도 검토합니다. 이 옵션은 avoid-collisions의 뒤집기 설정을 덮어씁니다.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(_reason: PopupCloseReason) => any`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(_value: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`placeholder`,type:`string | undefined`,description:`검색어와 선택값이 비어 있을 때 입력에 표시합니다.`,guideNote:{guide:`combobox`,name:`placeholder`,example:`basic-example`,default:`검색 또는 선택`}},{name:`matches`,type:`ComboboxMatches | undefined`,description:"기본값은 이름에서 대소문자를 구분하지 않고 부분 일치와 한글 초성을 검색합니다. 함수를 넘겨 검색 규칙을 바꿀 수 있습니다. 원격 검색처럼 `items`에 결과를 전달할 때는 `false`를 지정합니다. 기본 입력창의 텍스트가 선택한 이름과 같으면 빈 검색어를 사용합니다.",relatedTypes:[`type:b058061b9decbd98`],guideNote:{guide:`combobox`,name:`matches`,default:`true`}},{name:`presentation`,type:`ComboboxPresentation | undefined`,description:`입력과 선택 목록의 표시 방식을 지정합니다.`,relatedTypes:[`type:dcc33f01171cf018`]},{name:`rendered-items`,type:`readonly string[] | undefined`,description:`현재 DOM에 렌더링된 옵션의 식별자 목록을 연결합니다.`},{name:`input-value`,type:`string | undefined`,description:`입력창의 텍스트를 외부 상태에 연결합니다.`,guideNote:{guide:`combobox`,name:`v-model:input-value`}},{name:`default-input-value`,type:`string | undefined`,description:`입력창의 초기 텍스트입니다.`,guideNote:{guide:`combobox`,name:`default-input-value`}},{name:`item-id`,type:`((id: string) => string) | undefined`,description:`옵션의 값에서 DOM id를 생성하는 함수를 지정합니다.`},{name:`@accept`,eventName:`accept`,type:`(_value: string) => any`,description:`사용자가 옵션을 수락하면 그 옵션의 id를 전달합니다.`},{name:`@update:input-value`,eventName:`update:inputValue`,type:`(_value: string) => any`,description:`입력 중인 문자열이 바뀌면 새 값을 전달합니다.`},{name:`eligible`,type:`((id: string) => boolean) | undefined`,description:`이동하거나 선택할 수 있는 후보를 제한하는 조건을 지정합니다.`},{name:`boundary`,type:`"wrap" | "stop" | undefined`,description:`키보드로 이동하다 가장자리에 도달했을 때 멈추거나 순환하는 방식을 지정합니다.`},{name:`clearable`,type:`boolean | undefined`,description:`현재 값을 지우는 조작을 제공합니다.`},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`},{name:`#editor`,type:`(state: { size: 'lg' | 'md' | 'sm' }) => VNodeChild`,description:`기본 입력 대신 사용할 입력 요소입니다. 편집값과 열림 상태는 v-model로 연결합니다.`,guideNote:{guide:`combobox`,name:`#editor`,example:`combobox-editor`}}],methods:[]},"combo-chart":{members:[{name:`label`,type:`string`,required:!0,description:`보조 기술에 전달하는 차트 이름입니다.`,guideNote:{guide:`combo-chart`,name:`label`}},{name:`grid`,type:`ChartGrid | undefined`,description:`표시할 보조선 방향입니다.`,relatedTypes:[`type:a71c37345bed2a99`],guideNote:{guide:`combo-chart`,name:`grid`}},{name:`data`,type:`readonly Datum[]`,required:!0,description:`공통 X값과 각 계열의 값을 하나의 행에 담은 배열입니다. 공통 X값의 기본 필드는 x입니다.`,guideNote:{guide:`combo-chart`,name:`data`}},{name:`get-id`,type:`((row: NoInfer<Datum>) => string | number) | undefined`,description:`행의 고유 키를 반환합니다. 생략하면 행의 id 또는 배열 인덱스를 사용합니다.`,guideNote:{guide:`combo-chart`,name:`get-id`}},{name:`styles`,type:`| ChartStyles<'line' | 'bar' | 'area' | 'point', ChartValueField<NoInfer<Datum>>>
  | undefined`,description:"차트가 그리는 요소와 축, 보조선, 범례, 툴팁의 외형을 설정합니다. 팔레트는 계열이나 원형 조각 순서로 반복합니다. 테마 기본값에 요소별 옵션을 적용하고 `bySeries`와 `byId`가 지정한 속성을 차례로 덮어씁니다. 계열은 데이터 필드나 선언한 레이어 ID, 항목은 행이나 마크의 ID로 찾습니다. 차트 prop이나 `createChartData`에 전달할 수 있습니다.",relatedTypes:[`chart-styles`,`type:2fca2342d5b27c23`],guideNote:{guide:`combo-chart`,name:`styles`,example:`chart#chart-mark-styles`}},{name:`legend`,type:`boolean | undefined`,description:`차트의 색과 대응하는 범례를 표시합니다.`,guideNote:{guide:`combo-chart`,name:`legend`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`플롯의 등장, 퇴장과 데이터 갱신에 Chart와 같은 애니메이션 설정을 사용합니다.`,guideNote:{guide:`combo-chart`,name:`animate`,example:`combo-chart-timeline`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`format-tick`,type:`ChartTickFormatter | undefined`,description:`축 눈금 텍스트를 바꿉니다.`,relatedTypes:[`type:1684157262b37af5`],guideNote:{guide:`combo-chart`,name:`format-tick`}},{name:`tooltip`,type:`boolean | "shared" | undefined`,description:"여러 계열의 기본값은 `shared`, 한 계열의 기본값은 `true`입니다. `false`는 툴팁을 숨깁니다.",guideNote:{guide:`combo-chart`,name:`tooltip`,example:`chart#chart-tooltip`}},{name:`tooltip-group`,type:`ChartTooltipGroup | undefined`,description:`공유 툴팁에서 축 값을 묶을 그룹을 지정합니다.`,relatedTypes:[`chart-tooltip-group`],guideNote:{guide:`combo-chart`,name:`tooltip-group`}},{name:`x`,type:`ChartFieldAxis<NoInfer<Datum>, ChartAxisInputValue> | undefined`,description:`필드, 스케일, 범위, 눈금과 단위 등 축의 표시 방식을 지정합니다.`,relatedTypes:[`type:e875ae18a7d1004c`,`type:8a03c1b571005ba3`],guideNote:{guide:`combo-chart`,name:`x`}},{name:`y`,type:`ChartAxisSettings | undefined`,description:`축의 범위, 눈금 수, 라벨과 단위를 설정합니다.`,relatedTypes:[`type:728df5910b66c718`],guideNote:{guide:`combo-chart`,name:`y`}},{name:`secondary-y`,type:`ChartAxisSettings | undefined`,description:`axis를 secondary로 지정한 계열의 오른쪽 Y축입니다.`,relatedTypes:[`type:728df5910b66c718`],guideNote:{guide:`combo-chart`,name:`secondary-y`,example:`chart-pareto`}},{name:`series`,type:`readonly (ChartFieldSeries<NoInfer<Datum>> & {
  kind: 'line' | 'bar' | 'scatter'
  axis?: 'primary' | 'secondary' | undefined
  interpolation?: 'linear' | 'step-after' | undefined
})[]`,required:!0,description:`필드와 계열 이름, 막대(bar), 선(line), 점(scatter) 중 그릴 형태와 값을 표시할 Y축을 지정합니다.`,relatedTypes:[`type:41ea32f0ad4dfa6f`],guideNote:{guide:`combo-chart`,name:`series`},typeSummary:`readonly (ChartFieldSeries<Datum> & { kind: 'line' | 'bar' | 'scatter', axis?, interpolation? })[]`},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<StableID>) => unknown`,relatedTypes:[`chart-tooltip-datum`,`type:a807f85bc3d02e54`],description:'가리키거나 포커스한 마크의 제목, 값과 계열을 받아 기본 툴팁 내용을 바꿉니다. `:tooltip="false"`이면 슬롯도 표시하지 않습니다.',guideNote:{guide:`combo-chart`,name:`#tooltip`,example:`chart#chart-tooltip`}}],methods:[]},"command-palette":{members:[{name:`groups`,type:`readonly CommandPaletteGroup<Item>[]`,required:!0,description:"그룹마다 고유한 `id`와 표시할 `label`을 지정합니다. 로컬 명령은 `items`로, 원격 결과는 `source`로 전달합니다.",relatedTypes:[`command-palette-group`],guideNote:{guide:`command-palette`,name:`groups`,example:`basic-example`}},{name:`active`,type:`boolean | undefined`,description:"원격 조회를 켜거나 끕니다. `false`면 진행 중인 요청을 취소하며 로컬 명령의 필터는 계속 적용됩니다. 다이얼로그에서는 열린 동안 조회합니다.",guideNote:{guide:`command-palette`,name:`active`,default:`true`}},{name:`label`,type:`string | undefined`,description:`검색 입력과 결과 목록을 보조 기술에 알려 줄 이름입니다.`,guideNote:{guide:`command-palette`,name:`label`,example:`basic-example`,default:`"명령 검색"`}},{name:`placeholder`,type:`string | undefined`,description:`검색 입력이 비어 있을 때 표시하는 안내 문구입니다.`,guideNote:{guide:`command-palette`,name:`placeholder`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`검색 입력과 결과 목록의 크기를 지정합니다.`,guideNote:{guide:`command-palette`,name:`size`,default:`lg`}},{name:`clearable`,type:`boolean | undefined`,description:`검색어가 있을 때 지우기 버튼을 표시합니다.`,guideNote:{guide:`command-palette`,name:`clearable`,default:`true`}},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`,guideNote:{guide:`command-palette`,name:`clear-label`}},{name:`mode`,type:`"inline" | "dialog" | undefined`,description:"`dialog`를 지정하면 단축키나 열기 버튼으로 검색을 시작하고, 검색 입력에 포커스를 둡니다.",guideNote:{guide:`command-palette`,name:`mode`,example:`command-palette-dialog`,default:`inline`}},{name:`title`,type:`string | undefined`,description:`다이얼로그의 접근성 이름을 지정합니다. 생략하면 label을 사용합니다.`,guideNote:{guide:`command-palette`,name:`title`}},{name:`open`,type:`boolean | undefined`,description:`다이얼로그의 열림 상태를 외부에서 읽고 변경합니다.`,guideNote:{guide:`command-palette`,name:`v-model:open`}},{name:`default-open`,type:`boolean | undefined`,description:`외부에서 열림 상태를 제어하지 않을 때 처음부터 다이얼로그를 열지 지정합니다.`,guideNote:{guide:`command-palette`,name:`default-open`}},{name:`shortcut`,type:`string | false | undefined`,description:"다이얼로그를 여는 단축키입니다. `false`를 지정하면 단축키 없이 열기 버튼이나 v-model:open으로 엽니다.",guideNote:{guide:`command-palette`,name:`shortcut`,example:`command-palette-dialog`,default:`Mod+K`}},{name:`shortcut-target`,type:`HTMLElement | null | undefined`,description:`지정한 요소와 하위 요소에 포커스가 있을 때만 다이얼로그 단축키를 받습니다. 생략하면 문서 전체에서 받습니다.`,guideNote:{guide:`command-palette`,name:`shortcut-target`,example:`command-palette-dialog`}},{name:`model-value`,type:`string | undefined`,description:"검색 입력의 문자열을 연결합니다. 선택한 항목은 `@select` 이벤트로 받습니다.",guideNote:{guide:`command-palette`,name:`v-model`,example:`basic-example`,default:`""`}},{name:`@select`,eventName:`select`,type:`(item: Item) => any`,description:`클릭하거나 <kbd>Enter</kbd>를 누르면 선택한 항목 전체가 전달됩니다. 다이얼로그는 선택 후 닫힙니다.`,guideNote:{guide:`command-palette`,name:`@select`,example:`basic-example`}},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: string) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`@update:open`,eventName:`update:open`,type:`(open: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`#trigger`,type:`(scope: { open: boolean }) => unknown`,description:`다이얼로그를 열고 닫은 뒤 포커스를 돌려받을 버튼을 배치합니다.`,guideNote:{guide:`command-palette`,name:`#trigger`,example:`command-palette-dialog`}},{name:`#item`,type:`(scope: { item: Item; highlighted: boolean }) => unknown`,description:"`item`과 현재 탐색 위치를 나타내는 `highlighted`를 받아 행 안의 내용을 구성합니다. 결과 행의 선택 동작은 CommandPalette가 처리합니다.",guideNote:{guide:`command-palette`,name:`#item`,example:`command-palette-custom-items`}},{name:`#option`,type:`(scope: {
  item: Item
  bindings: HTMLAttributes
  select(): void
}) => unknown`,description:"결과 자체를 링크로 렌더링할 때 사용합니다. 결과 요소 하나에 `bindings`를 연결하면 방향키 탐색과 강조 상태가 유지됩니다. 클릭으로 `@select`를 보내려면 슬롯의 `select()`를 호출합니다.",guideNote:{guide:`command-palette`,name:`#option`}},{name:`#footer`,type:`(scope: {
  selected: Item | undefined
  select(): void
  close?: (() => void) | undefined
}) => unknown`,description:"검색 결과 아래에 `selected` 항목에 대한 조작을 배치합니다. `select()`는 현재 항목을 선택하고, 다이얼로그에서 받은 `close()`는 검색창을 닫습니다.",guideNote:{guide:`command-palette`,name:`#footer`}}],methods:[]},"command-palette-expose":{declaration:`export interface CommandPaletteExpose {
  readonly inputElement: HTMLInputElement | undefined
}`,type:`CommandPaletteExpose`,relatedTypes:[]},"command-palette-group":{declaration:`export type CommandPaletteGroup<Item extends CommandPaletteItem> = {
  readonly id: string
  readonly label: string
} & (
  | {
      readonly items: readonly Item[]
      readonly filter?: (query: string, items: readonly Item[]) => readonly Item[]
      readonly source?: never
    }
  | {
      readonly source: DataSource<string, readonly Item[]>
      readonly initial?: DataValue<string, readonly Item[]>
      readonly items?: never
    }
)`,type:`CommandPaletteGroup<Item>`,relatedTypes:[`command-palette-item`,`data-source`,`data-value`],typeSummary:`{ id, label } & ({ items, filter?(), source? } | { source, initial?, items? })`},"command-palette-item":{declaration:`export interface CommandPaletteItem {
  readonly id: string
  readonly label: string
  readonly description?: string
  readonly detail?: string
  readonly icon?: Component
  readonly href?: string
}`,type:`CommandPaletteItem`,relatedTypes:[]},"command-palette-options":{declaration:`export interface CommandPaletteOptions<Item extends CommandPaletteItem> {
  readonly groups: MaybeRefOrGetter<readonly CommandPaletteGroup<Item>[]>
  readonly query: MaybeRefOrGetter<string>
  readonly active?: MaybeRefOrGetter<boolean>
}`,type:`CommandPaletteOptions<Item>`,relatedTypes:[`command-palette-item`,`command-palette-group`]},"command-palette-result":{declaration:`export type CommandPaletteResult<Item extends CommandPaletteItem> = {
  id: string
  label: string
  items: readonly Item[]
} & (
  | {
      status: 'ready'
      retry?: undefined
    }
  | {
      status: DataSnapshot<string, readonly Item[]>['status']
      retry: DataController<string, readonly Item[]>['retry'] | undefined
    }
)`,type:`CommandPaletteResult<Item>`,relatedTypes:[`command-palette-item`,`data-snapshot`,`data-controller`],typeSummary:`{ id, label, items } & ({ status: 'ready', retry? } | { status, retry })`},"component-handlers":{declaration:`export type ComponentHandlers<Source extends ComponentSource> =
  keyof Listeners<Source> extends never ? EmptyHandlers : Listeners<Source>`,type:`ComponentHandlers<Source>`,description:`Vue 컴포넌트 또는 등록된 컴포넌트 이름에서 이벤트 핸들러 타입을 가져옵니다.`,relatedTypes:[`type:29f71ecfca6fb352`,`type:9c2e506eae776d89`,`type:14fd7e7bb73e98f5`]},"confirm-action-options":{declaration:`export interface ConfirmActionOptions<Input> {
  /** Builds the title, description, and optional focus return target for this input. */
  createRequest: (input: Input) => ConfirmOptions
  /** Performs the work after confirmation. The action waits for asynchronous work. */
  execute: (input: Input) => unknown
}`,type:`ConfirmActionOptions<Input>`,relatedTypes:[`confirm-options`]},"confirm-options":{declaration:`export interface ConfirmOptions {
  title: string
  description: string
  trigger?: HTMLElement | null
}`,type:`ConfirmOptions`,relatedTypes:[]},"confirm-provider":{members:[{name:`#default`,type:`(state: {
  confirm(request: ConfirmOptions): Promise<boolean>
}) => unknown`,relatedTypes:[`confirm-options`],description:"confirm({ title, description, trigger })로 요청합니다. 확인은 `true`, 취소하거나 다른 요청이 열려 있으면 `false`를 반환합니다.",guideNote:{guide:`confirm-provider`,name:`#default`}},{name:`#dialog`,type:`(state: {
  open: boolean
  request: Readonly<ConfirmOptions>
  accept(): void
  cancel(): void
}) => unknown`,relatedTypes:[`confirm-options`],description:`request의 트리거를 restore-focus-target에 연결합니다. 창을 닫을 때는 cancel을 호출합니다.`,guideNote:{guide:`confirm-provider`,name:`#dialog`}}],methods:[]},"context-menu":{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:"메뉴의 접근성 이름입니다. `#trigger` 슬롯으로 기존 요소를 트리거에 연결할 때 지정합니다.",guideNote:{guide:`context-menu`,name:`label`}},{name:`shift`,type:`boolean | undefined`,description:`팝업을 열린 방향에 수직인 축에서 이동해 경계 안에 맞춥니다. 이 옵션은 avoid-collisions의 이동 설정을 덮어씁니다.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`"start" | "end" | "center" | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`},{name:`default-highlighted-value`,type:`string | null | undefined`,description:`강조 항목을 외부에서 제어하지 않을 때 처음 강조할 값을 지정합니다.`},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`@invoke`,eventName:`invoke`,type:`(_value: string) => any`,description:`사용자가 실행한 명령의 id를 받습니다.`,guideNote:{guide:`context-menu`,name:`@invoke`}},{name:`open`,type:`boolean | undefined`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`지정한 방향에 공간이 부족하면 반대쪽도 검토합니다. 이 옵션은 avoid-collisions의 뒤집기 설정을 덮어씁니다.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`text-value`,type:`((id: string) => string) | undefined`,description:`텍스트 기반 항목 탐색과 필터링에 사용할 값을 지정합니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(_reason: PopupCloseReason) => any`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@update:open`,eventName:`update:open`,type:`(_value: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`opening`,type:`ContextMenuOpenOptions | null | undefined`,description:"`open`을 외부에서 제어할 때 사용합니다. `open`을 `true`로 바꾸는 갱신에서 배치 기준과 포커스를 돌려줄 요소를 함께 전달합니다. `null`을 전달하면 트리거를 기준으로 엽니다.",relatedTypes:[`context-menu-open-options`],guideNote:{guide:`context-menu`,name:`opening`}},{name:`is-item-disabled`,type:`((id: string) => boolean) | undefined`,description:"콜백이 `true`를 반환한 항목을 비활성화합니다."},{name:`items`,type:`readonly Command[]`,required:!0,description:`우클릭 메뉴에 표시할 명령을 지정합니다. 항목에 icon을 넣으면 명령 이름 앞에 표시합니다.`,relatedTypes:[`type:afcc8f2979f90388`],guideNote:{guide:`context-menu`,name:`items`}},{name:`trigger-label`,type:`string | undefined`,description:`팝업을 여는 트리거의 접근성 이름을 지정합니다.`},{name:`actions`,type:`Readonly<Record<string, ActionBinding>> | undefined`,description:`명령을 식별자별로 매핑해 각 항목에서 실행할 동작을 지정합니다.`,relatedTypes:[`action-binding`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`#default`,type:`(props: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trigger`,type:`(state: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`팝업을 열거나 실행할 트리거를 직접 구성합니다.`}],methods:[{name:`openAt`,type:`(opening: ContextMenuOpenOptions) => boolean`,relatedTypes:[`context-menu-open-options`],description:"메뉴가 자체적으로 열림 상태를 관리할 때 지정한 화면 위치에 엽니다. 메뉴를 열면 `true`를 반환합니다.",guideNote:{guide:`context-menu`,name:`openAt`}}]},"context-menu-content":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`트리거 또는 현재 값에 연결된 콘텐츠를 담습니다.`}],methods:[]},"context-menu-open-options":{declaration:`export interface ContextMenuOpenOptions {
  /** Viewport CSS pixels. A zero-size rectangle is a point. */
  readonly anchorRect?: PositionRect
  readonly restoreFocusTarget?: HTMLElement
}`,type:`ContextMenuOpenOptions`,relatedTypes:[`type:fde8ba2209bb9f2f`]},"context-menu-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: MenuRootSlotProps) => VNodeChild`,relatedTypes:[`type:18f3cee75095dc2b`],description:`컨트롤을 실행하거나 콘텐츠를 여는 버튼입니다.`}],methods:[]},"control-size":{declaration:`export type ControlSize = (typeof sizes)[number]`,type:`"lg" | "md" | "sm"`,relatedTypes:[]},"coordinate-axes":{members:[{name:`size`,type:`{ x: number; y: number; z: number } | undefined`,description:`모델 단위로 지정하는 X, Y, Z축의 길이입니다.`,guideNote:{guide:`coordinate-axes`,name:`size`,example:`coordinate-axes-example`,default:`{ x: 100, y: 100, z: 100 }`}},{name:`azimuth`,type:`number | undefined`,description:`XY 평면에서 양의 Y 방향을 기준으로 양의 X 방향으로 잰 시점의 각도입니다.`,guideNote:{guide:`coordinate-axes`,name:`azimuth`,example:`coordinate-axes-example`,default:`35`}},{name:`elevation`,type:`number | undefined`,description:`XY 평면 위 시점의 각도입니다. −90°에서 90° 사이로 제한됩니다.`,guideNote:{guide:`coordinate-axes`,name:`elevation`,example:`coordinate-axes-example`,default:`25`}},{name:`projection`,type:`"orthographic" | "perspective" | undefined`,description:`직교 투영과 원근 투영 중 하나를 선택합니다.`,guideNote:{guide:`coordinate-axes`,name:`projection`,example:`coordinate-axes-example`,default:`orthographic`}},{name:`step`,type:`number | undefined`,description:`눈금 사이의 간격입니다. 생략하면 표시 공간에 맞춰 정합니다.`,guideNote:{guide:`coordinate-axes`,name:`step`,example:`coordinate-axes-example`}},{name:`major-every`,type:`number | undefined`,description:`몇 번째 눈금마다 긴 선과 라벨을 표시할지 정합니다.`,guideNote:{guide:`coordinate-axes`,name:`major-every`,example:`coordinate-axes-example`,default:`5`}},{name:`unit`,type:`string | undefined`,description:`눈금의 단위를 한 곳에 표시합니다.`,guideNote:{guide:`coordinate-axes`,name:`unit`,example:`coordinate-axes-example`}},{name:`label`,type:`string | undefined`,description:`눈금 그래픽의 접근성 이름입니다.`,guideNote:{guide:`coordinate-axes`,name:`label`,example:`coordinate-axes-example`}},{name:`format-label`,type:`((value: number) => string) | undefined`,description:`큰 눈금의 값을 받아 표시할 문자열을 반환합니다.`,guideNote:{guide:`coordinate-axes`,name:`format-label`,example:`coordinate-axes-example`}}],methods:[]},"copy-to-clipboard":{members:[{name:`value`,type:`string | (() => string | null | undefined)`,required:!0,description:`복사할 텍스트입니다. 함수를 전달하면 복사를 실행할 때 값을 읽습니다.`,guideNote:{guide:`copy-to-clipboard`,name:`value`}},{name:`copied-duration`,type:`number | undefined`,description:`복사 성공 상태를 유지하는 시간입니다. 단위는 밀리초입니다.`,guideNote:{guide:`copy-to-clipboard`,name:`copied-duration`,default:`1500`}},{name:`write-text`,type:`((text: string) => void | Promise<void>) | undefined`,description:`텍스트를 쓰는 함수입니다. 생략하면 브라우저 클립보드를 사용합니다. 함수가 오류를 던지거나 반환한 Promise가 거부되면 실패 상태를 표시합니다.`,guideNote:{guide:`copy-to-clipboard`,name:`write-text`}},{name:`@status-change`,eventName:`statusChange`,type:`(change: CopyToClipboardStatusChange) => any`,description:"복사 시작, 성공, 실패와 피드백 초기화로 상태가 바뀌면 이전 상태, 현재 상태와 사유를 받습니다. 실패하면 `detail.error`도 받습니다.",relatedTypes:[`copy-to-clipboard-status-change`]},{name:`#default`,type:`(state: {
  copy(): Promise<boolean>
  status: 'failed' | 'idle' | 'pending' | 'copied'
  pending: boolean
  copied: boolean
  error: unknown
  action: ActionBinding
}) => unknown`,relatedTypes:[`action-binding`],description:"copy()는 성공 시 `true`를 반환합니다. 상태와 오류를 role=status 같은 피드백에 연결합니다.",guideNote:{guide:`copy-to-clipboard`,name:`#default`},typeSummary:`(state: { copy(), status: 'failed' | 'idle' | 'pending' | 'copied', pending, copied, error, action }) => unknown`}],methods:[]},"copy-to-clipboard-status-change":{declaration:`export interface CopyToClipboardStatusChange extends StateChange<
  'idle' | 'pending' | 'copied' | 'failed',
  'copy' | 'copied' | 'failed' | 'expired' | 'value-change'
> {
  readonly detail?: {
    readonly error: unknown
  }
}`,type:`CopyToClipboardStatusChange`,relatedTypes:[`state-change`]},"create-chart-components":{signature:{code:`declare function createChartComponents<ID extends string | number>(
  controller: ChartController<ID>
): Readonly<Pick<ChartComponents<ID>, 'Provider'> & { Root: UIChartComponent }>`},relatedTypes:[`type:8ad467965968004b`,`type:2639aa1f57ef700a`,`type:2ace8acb274ac5fe`]},"create-chart-data":{signature:{code:`declare function createChartData<
  const Kind extends CartesianSeriesKind,
  const Row extends object,
  const Series extends ChartDataKinds<Row>[Kind]['series']
>(
  _kind: Kind,
  data: Omit<ChartDataKinds<Row>[Kind], 'data' | 'series'> & {
    readonly data: readonly Row[]
    readonly series: Series
  } & StyleOptions<Kind, Series[number]['field']>
): ChartData<Kind, Row>

declare function createChartData<
  const Kind extends Exclude<ChartDataKind, StructuredKind | CartesianSeriesKind>,
  const Row extends object
>(
  _kind: Kind,
  data: {
    readonly data: readonly Row[]
  } & ChartData<Kind, Row>
): ChartData<Kind, Row>

declare function createChartData<const Kind extends ScalarDataKind>(
  _kind: Kind,
  data: ChartData<Kind>
): ChartData<Kind>

declare function createChartData<const Nodes extends readonly ChartHierarchyNode[]>(
  _kind: 'hierarchy',
  data: {
    readonly data: Nodes & readonly ChartHierarchyNode<Nodes[number]['id']>[]
  } & StyleOptions<'hierarchy'>
): {
  readonly data: Nodes
} & StyleOptions<'hierarchy'>

declare function createChartData<
  const Stages extends readonly ChartFlowStage[],
  const Links extends readonly ChartFlowLink[]
>(
  _kind: 'sankey',
  data: {
    readonly data: {
      readonly stages: Stages
      readonly links: Links & readonly FlowLinkTo<NodeID<Stages>>[]
    }
  } & StyleOptions<'sankey'>
): {
  readonly data: {
    readonly stages: Stages
    readonly links: Links
  }
} & StyleOptions<'sankey'>

declare function createChartData<
  const Spokes extends readonly ChartRadarSpoke[],
  const Series extends readonly ChartRadarSeries[]
>(
  _kind: 'radar',
  data: {
    readonly data: {
      readonly spokes: Spokes
      readonly domain: ChartRadarDefinition['domain']
      readonly series: Series & readonly ScoresFor<Spokes[number]['id']>[]
    }
  } & StyleOptions<'radar', Series[number]['id']>
): {
  readonly data: {
    readonly spokes: Spokes
    readonly domain: ChartRadarDefinition['domain']
    readonly series: Series
  }
} & StyleOptions<'radar', Series[number]['id']>`},description:`차트 종류와 데이터 연결을 선언합니다. 행 타입을 추론해 필요한 필드와 값 타입을 검사합니다. 반환값을 v-bind로 차트에 전달합니다.`,relatedTypes:[`type:461f69085cc8dcae`,`type:7108c4dba4f5f390`,`type:fb742623fe4d1f35`,`chart-data`,`chart-data-kind`,`type:391d8e75fb655ae9`,`type:568b3dc1729ec34f`,`type:1d85bbe2b1f391cd`,`type:316f29040085f3c0`,`type:c6b469f1908190ca`,`type:93e1b6a804401cf9`,`type:9b7bb2b1f09b25f5`,`type:5b6bf90b7816e9cf`,`type:d74ceff2418e7ad8`,`type:a86b5000e330dfd4`,`type:2fbaa7e235772fc8`]},"create-chart-flow-controller":{signature:{code:`declare function createChartFlowController<ID extends StableID>(
  options: ChartFlowOptions<ID>
): ChartFlowController<ID>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:2b624fc30d91a7e3`,`type:4426fe54004ddc30`]},"create-chart-hierarchy-controller":{signature:{code:`declare function createChartHierarchyController<ID extends StableID>(
  options: ChartHierarchyOptions<ID>
): ChartHierarchyController<ID>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:333b23f29b8da8c1`,`type:5b79c6d21ab90b27`]},"create-chart-radar-controller":{signature:{code:`declare function createChartRadarController<ID extends StableID>(
  options: ChartRadarOptions<ID>
): ChartRadarController<ID>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:8571d93ed758ec13`,`type:bbc94d02e31d0250`]},"create-confirm-action":{signature:{code:`declare function createConfirmAction<Input>({
  createRequest,
  execute
}: ConfirmActionOptions<Input>): (
  confirm: (options: ConfirmOptions) => Promise<boolean>,
  input: Input
) => Promise<boolean>`},relatedTypes:[`confirm-action-options`,`confirm-options`]},"create-data-grid-components":{signature:{code:`declare function createDataGridComponents<
  Leaf extends object,
  Group extends object
>(controller: DataGridController<Leaf, Group>): DataGridComponents<Leaf, Group>`},relatedTypes:[`type:a36841e70fc88517`,`type:8222ad05a2107d56`]},"create-data-table-components":{signature:{code:`declare function createDataTableComponents<
  Leaf extends object,
  Group extends object
>(controller: DataTableController<Leaf, Group>): DataTableComponents<Leaf, Group>`},relatedTypes:[`type:b779e2fe4aa67e12`,`type:08b28c74837a3205`]},"create-data-tree-grid-components":{signature:{code:`declare function createDataTreeGridComponents<
  Leaf extends object,
  Group extends object
>(
  controller: DataTreeGridController<Leaf, Group>
): DataTreeGridComponents<Leaf, Group>`},relatedTypes:[`type:2da76d79e71bedad`,`type:6382196b94f2d5cc`]},"create-date-field-format":{signature:{code:`declare function createDateFieldFormat(
  options: DateFieldFormatOptions
): DateFieldFormat`},relatedTypes:[`type:c6de0b38e9e6f230`,`type:8c322257b11c7305`]},"create-date-time-field-format":{signature:{code:`declare function createDateTimeFieldFormat(
  options: DateTimeFieldFormatOptions
): DateTimeFieldFormat`},relatedTypes:[`type:beb7b2e692cc81c8`,`date-time-field-format`]},"create-dense-track-grid-layout":{signature:{code:`declare function createDenseTrackGridLayout<ID extends StableID>({
  rows,
  columns,
  ids,
  ...layout
}: DenseTrackGridLayoutOptions<ID>): import('@sectile/virtual').TrackGridLayoutState<ID>`},relatedTypes:[`type:a807f85bc3d02e54`,`dense-track-grid-layout-options`,`type:78cfe4b362100366`]},"create-dom-action-source":{signature:{code:`declare function createDOMActionSource(targets: DOMActionTargets): ActionSource`},relatedTypes:[`type:5140afde6a5a2a69`,`action-source`]},"create-initial-tabular-view":{signature:{code:`declare function createInitialTabularView<Row extends TabularRow>({
  access,
  schema,
  result
}: InitialTabularViewOptions<Row>): TabularViewResponse<Row>`},description:`이미 준비한 행과 열로 테이블 컨트롤러의 첫 요청에 대한 응답을 만듭니다.`,relatedTypes:[`type:58f5354b9816ee79`,`initial-tabular-view-options`,`type:94d223cf9778b570`]},"create-table-data":{signature:{code:`declare function createTableData<
  const Cells extends WireCells<Cells> = TabularCellRecord,
  const ID extends ColumnID<Cells> = ColumnID<Cells>
>(data: TableData<Cells, ID>): TableData<Cells, ID>`},relatedTypes:[`type:4fc3b9b95f0e1477`,`type:ac9109859120fec9`,`type:a6e2db2f99f378e7`,`table-data`]},"create-tabular-source":{signature:{code:`declare function createTabularSource<Row extends TabularRow>({
  columns,
  headers,
  source
}: TabularSourceOptions<Row>): (
  request: TabularRequest,
  context: { readonly signal: AbortSignal }
) => TabularViewResponse<Row> | Promise<TabularViewResponse<Row>>`},relatedTypes:[`type:58f5354b9816ee79`,`tabular-source-options`,`type:66b05d5b1f74657e`,`type:94d223cf9778b570`]},"create-time-field-format":{signature:{code:`declare function createTimeFieldFormat(
  options: TimeFieldFormatOptions
): TimeFieldFormat`},relatedTypes:[`type:80541d7f03948c14`,`time-field-format`]},"create-tooltip-group":{signature:{code:`declare function createTooltipGroup(options?: {
  readonly skipDelay?: number
}): TooltipGroup`},description:`여러 도움말이 열기 지연과 활성 상태를 공유하는 그룹을 만듭니다.`,relatedTypes:[`type:e2048d8cf6a4e955`]},"create-uniform-extent-index":{signature:{code:`declare function createUniformExtentIndex(
  size: number,
  extent: Extent,
  options?: ExtentIndexOptions
): ExtentIndex`},description:`항목의 공통 크기 또는 추정 크기로 위치 인덱스를 만듭니다. 크기가 다른 항목만 따로 기록합니다.`,relatedTypes:[`type:9aebe6173c84ae94`,`type:be29a9fdcdc20455`,`type:65302c03e9c26494`]},"type:32be3b9f9f657258":{declaration:`interface CountdownStatus {
  readonly nextIn: number | null
  readonly cooldownIn: number
}`,relatedTypes:[]},"type:41ea32f0ad4dfa6f":{declaration:`export interface ChartFieldSeries<Datum> {
  readonly field: ChartValueField<Datum>
  readonly label?: string
}`,relatedTypes:[`type:2fca2342d5b27c23`]},"type:2fca2342d5b27c23":{declaration:`export type ChartValueField<Datum> = FieldOf<Datum, number | null | undefined>`,relatedTypes:[`type:a698a9dfbece4ed5`]},"type:a71c37345bed2a99":{declaration:`export type ChartGrid = 'auto' | 'x' | 'y' | 'both' | 'none'`,relatedTypes:[]},"type:1684157262b37af5":{declaration:`export type ChartTickFormatter = (
  value: string | number,
  axis: ChartAxisLayout['axis']
) => string | undefined`,relatedTypes:[`type:70db45ddd6e14179`]},"type:00e3edef5a74b92d":{declaration:`export type ChartCategoryField<Datum> = FieldOf<Datum, string | number>`,relatedTypes:[`type:a698a9dfbece4ed5`]},"type:5edfb849ce8b7a0f":{declaration:`export type ChartAxisOptions = Pick<
  ChartAxisProps,
  'domain' | 'ticks' | 'label' | 'unit'
>`,relatedTypes:[`type:fdd0f79e6a32ee81`]},"type:871207b6e1b751a8":{declaration:`export type ChartField<Datum> = FieldOf<Datum, ChartAxisInputValue>`,relatedTypes:[`type:a698a9dfbece4ed5`,`type:8a03c1b571005ba3`]},"type:e186a7a62b1af0b8":{declaration:`export type ChartScaleKind = 'linear' | 'logarithmic' | 'temporal' | 'categorical'`,relatedTypes:[]},"type:696b3a94bf60f220":{declaration:`export type ChartID = number | string`,relatedTypes:[]},"type:e875ae18a7d1004c":{declaration:`export type ChartFieldAxis<Datum, Value> = ChartAxisSettings & {
  readonly field?: FieldOf<Datum, Value>
}`,relatedTypes:[`type:728df5910b66c718`,`type:a698a9dfbece4ed5`]},"type:8a03c1b571005ba3":{declaration:`export type ChartAxisInputValue = number | string | Date`,relatedTypes:[]},"type:728df5910b66c718":{declaration:`export type ChartAxisSettings = ChartAxisOptions & {
  readonly scale?: NonNullable<ChartAxisProps['scale']>
}`,relatedTypes:[`type:5edfb849ce8b7a0f`,`type:fdd0f79e6a32ee81`]},"type:c14f267a30034ec8":{declaration:`export type ChartBoxSummary = readonly [
  lowerWhisker: number,
  q1: number,
  median: number,
  q3: number,
  upperWhisker: number
]`,relatedTypes:[]},"type:b1c842bd7ea8ea6b":{declaration:`export type ChartHeatmapReduction = 'sum' | 'mean' | 'minimum' | 'maximum'`,relatedTypes:[]},"type:1d85bbe2b1f391cd":{declaration:`export interface ChartHierarchyNode<
  ID extends StableID = StableID
> extends TreeNodeInput<ID> {
  readonly weight?: number
  readonly label?: string
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:f8984eddfd8db417`]},"type:55b40c60639a99ed":{declaration:`export type ChartTemporalValue = number | Date`,relatedTypes:[]},"type:a86b5000e330dfd4":{declaration:`export interface ChartRadarDefinition<ID extends StableID = StableID> {
  readonly spokes: readonly ChartRadarSpoke<ID>[]
  readonly domain: ChartNumericDomain
  readonly series: readonly ChartRadarSeries<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:5b6bf90b7816e9cf`,`type:7e8c5d052e72eae7`,`type:d74ceff2418e7ad8`]},"type:82e5973a0f2ef402":{declaration:`export interface ChartFlowDefinition<ID extends StableID = StableID> {
  readonly stages: readonly ChartFlowStage<ID>[]
  readonly links: readonly ChartFlowLink<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:316f29040085f3c0`,`type:c6b469f1908190ca`]},"type:135811e35612a198":{declaration:`export type ChartWaterfallRole = 'change' | 'subtotal' | 'total'`,relatedTypes:[]},"type:aacfeb2d93dfdda7":{declaration:`export type ChartAxisDomainInput =
  | 'auto'
  | ChartNumericDomainInput
  | ChartTemporalDomainInput
  | ChartCategoricalDomainInput`,relatedTypes:[`type:27c0adc17f4ea08e`,`type:e90ab294a0119e1f`,`type:7ed388d0623a1767`]},"type:c0e9a943d3d277d9":{declaration:`export type ChartAccessor<Datum, Value> = (datum: Datum) => Value`,relatedTypes:[]},"type:28f89ca6b542ddd9":{declaration:`export type ChartAxisSide = 'left' | 'right'`,relatedTypes:[]},"type:135347cd3d8b548d":{declaration:`export interface ChartScatterSize<Datum = unknown> {
  readonly getValue: ChartAccessor<Datum, number>
  readonly maximumRadius?: number
  readonly domainMaximum?: number
}`,relatedTypes:[`type:c0e9a943d3d277d9`]},"type:a2215b0bce1ae86b":{declaration:`export type ChartBarPlacement =
  | 'grouped'
  | {
      readonly stack: StableID
    }`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:e19de866b2058d95":{declaration:`export type ChartCategory = string | number`,relatedTypes:[]},"type:ef431d941f8f012c":{declaration:`export type ChartAxisViewWindow =
  ChartContinuousViewWindow | ChartCategoricalViewWindow`,relatedTypes:[`type:c9c4d03612b5d426`,`type:c321a4c1783aa234`]},"type:9306c93c85d1a25b":{declaration:`export type ChartTrailingViewWindow =
  | {
      readonly kind: 'duration'
      readonly milliseconds: number
    }
  | {
      readonly kind: 'categories'
      readonly count: number
    }`,relatedTypes:[]},"type:f9294368f8c6d3cd":{declaration:`export type ChartAxisViewUpdateMode = 'preserve' | 'reset' | 'follow-end'`,relatedTypes:[]},"type:0c751c40a8af20f8":{declaration:`export interface ChartContext<ID extends StableID = StableID> {
  readonly controller: Readonly<ShallowRef<ChartController<ID> | null>>
  readonly snapshot: Readonly<ShallowRef<RevisionSnapshot<ChartState<ID>> | null>>
  dispatch(
    event: ChartEvent<ID>
  ): ChartResult<RevisionSnapshot<ChartState<ID>> | null>
  applyPatch(
    patch: ChartPatch<ID>
  ): ChartResult<RevisionSnapshot<ChartState<ID>> | null>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:8ad467965968004b`,`type:884b64a1fb0a6785`,`type:9e7641985c2136c7`,`type:25c74ff8176a6757`,`type:a4938276f1f90f6a`,`type:83373a4f54e31114`],typeSummary:`{ controller, snapshot, dispatch(), applyPatch() }`},"type:3696597d1c4f8a07":{declaration:`export type ChartSelectorFunction<ID extends StableID, Selected> = (
  state: ChartState<ID> | null
) => Selected`,relatedTypes:[`type:a807f85bc3d02e54`,`type:9e7641985c2136c7`]},"type:5bfc4d4223f6bfd6":{declaration:`export interface ChartSelectorOptions<Selected> {
  readonly equals?: (previous: Selected, next: Selected) => boolean
}`,relatedTypes:[]},"type:af84bb9e6774ac82":{declaration:`export type ChartLayerSelectorFunction<ID extends StableID, Selected> = (
  layer: ResolvedChartLayer<ID> | null
) => Selected`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6875ec22d74d19b3`]},"type:2517dcb81f51fb72":{declaration:`export type ChartAxisSelectorFunction<ID extends StableID, Selected> = (
  axis: ResolvedChartAxis<ID> | null
) => Selected`,relatedTypes:[`type:a807f85bc3d02e54`,`type:2c945f96a2a98ce1`]},"type:c56b5ae7303dbd7c":{declaration:`export interface ChartLimits {
  readonly maxAxes?: number
  readonly maxLayers?: number
  readonly maxDatums?: number
  readonly maxPatchOperations?: number
  readonly maxIDCodeUnits?: number
}`,relatedTypes:[]},"type:a206f89c320da679":{declaration:`export type ChartSelection<ID extends StableID = StableID> =
  | {
      readonly type: 'points'
      readonly ids: readonly ID[]
    }
  | {
      readonly type: 'axis-interval'
      readonly axisID: ID
      readonly start: number
      readonly end: number
    }
  | {
      readonly type: 'domain-region'
      readonly xAxisID: ID
      readonly xStart: number
      readonly xEnd: number
      readonly yAxisID: ID
      readonly yStart: number
      readonly yEnd: number
    }`,relatedTypes:[`type:a807f85bc3d02e54`],typeSummary:`{ type: 'points', ids } | { type: 'axis-interval', axisID, start, end } | { type: 'domain-region', xAxisID, xStart, xEnd, yAxisID, yStart, yEnd }`},"type:fd29b2e7bf9b487c":{declaration:`export interface ChartViewState<ID extends StableID = StableID> {
  readonly revision: number
  readonly axes: readonly ChartAxisView<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:ad23a82826f46c5c`]},"type:83373a4f54e31114":{declaration:`export interface ChartPatch<ID extends StableID = StableID> {
  readonly expectedGeneration?: number
  readonly operations: readonly ChartPatchOperation<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:e0c57d45ec85e239`]},"type:3fa74029e5f5d2b0":{declaration:`export type ChartCommand<ID extends StableID = StableID> =
  | {
      readonly type: 'focus-datum'
      readonly id: ID
    }
  | {
      readonly type: 'announce-datum'
      readonly id: ID
    }
  | {
      readonly type: 'active-change-requested'
      readonly id: ID | null
    }
  | {
      readonly type: 'cursor-change-requested'
      readonly id: ID | null
    }
  | {
      readonly type: 'selection-change-requested'
      readonly selection: ChartSelection<ID>
    }
  | {
      readonly type: 'view-change-requested'
      readonly view: ChartViewState<ID>
      readonly phase: ChartViewPhase
      readonly phases?: readonly {
        readonly axisID: ID
        readonly phase: ChartViewPhase
      }[]
    }
  | {
      readonly type: 'view-phase'
      readonly axisID: ID
      readonly phase: ChartViewPhase
      readonly changed: boolean
    }
  | {
      readonly type: 'render-requested'
      readonly generation: number
    }`,relatedTypes:[`type:a807f85bc3d02e54`,`type:a206f89c320da679`,`type:fd29b2e7bf9b487c`,`type:5e5ae3b57ad4022a`],typeSummary:`{ type: 'focus-datum', id } | { type: 'announce-datum', id } | { type: 'active-change-requested', id } | { type: 'cursor-change-requested', id } | …`},"type:498b9a3b1c23c28f":{declaration:`type ChartSeries = {
  readonly data: readonly unknown[]
  readonly label?: string
  readonly type?: 'line' | 'bar'
  readonly x: Omit<ChartAxisProps, 'id'> & {
    readonly field: string
  }
  readonly y: Omit<ChartAxisProps, 'id'> & {
    readonly field: string
  }
}`,relatedTypes:[`type:fdd0f79e6a32ee81`],typeSummary:`{ data, label?, type?: 'line' | 'bar', x, y }`},"type:79fcb6a93a062908":{declaration:`export interface ChartRootSlotProps<ID extends StableID = StableID> {
  readonly controller: ChartController<ID> | null
  readonly snapshot: RevisionSnapshot<ChartState<ID>> | null
  readonly state: ChartState<ID> | null
  readonly projection: ChartProjection<ID> | null
  readonly definition: ChartDefinitionState<ID> | null
  readonly pointerNavigation: DOMChartPointerNavigation<ID> | null
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:8ad467965968004b`,`type:884b64a1fb0a6785`,`type:9e7641985c2136c7`,`type:15deb31be160b355`,`type:7ff408bc58b1d8da`,`type:f4bc9b15cda81cf7`]},"type:883a2a8281e18e68":{declaration:`export interface ChartDeclarationDiagnostics {
  readonly registeredRecords: number
  readonly publications: number
  readonly readRecords: number
}`,relatedTypes:[]},"type:8ad467965968004b":{declaration:`export interface ChartController<ID extends StableID = StableID> {
  getModel(): ChartModelState<ID>
  getDefinition(): ChartDefinitionState<ID> | null
  getSnapshot(): RevisionSnapshot<ChartState<ID>>
  replaceModel(
    model: ChartModel<ID>,
    expectedRevision?: number
  ): ChartResult<RevisionSnapshot<ChartState<ID>>>
  replaceDefinition<Datum>(
    definition: ChartDefinition<Datum, ID>,
    viewCapabilities?: readonly ChartAxisViewCapability<ID>[],
    expectedRevision?: number
  ): ChartResult<RevisionSnapshot<ChartState<ID>>>
  applyPatch(
    patch: ChartPatch<ID>,
    expectedRevision?: number
  ): ChartResult<RevisionSnapshot<ChartState<ID>>>
  syncControlledValues(
    values: ChartControlledValues<ID>
  ): ChartResult<RevisionSnapshot<ChartState<ID>>>
  dispatch(
    event: ChartEvent<ID>,
    expectedRevision?: number
  ): ChartResult<ChartUpdate<ID>>
  project(input: ChartProjectionInput): ChartResult<ChartProjection<ID>>
  subscribeSnapshots(
    listener: (snapshot: RevisionSnapshot<ChartState<ID>>) => void
  ): () => void
  subscribeCommands(listener: (command: ChartCommand<ID>) => void): () => void
  dispose(): void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:0d6683583047378f`,`type:7ff408bc58b1d8da`,`type:884b64a1fb0a6785`,`type:9e7641985c2136c7`,`type:56b3369198516c78`,`type:a4938276f1f90f6a`,`type:07f700769b001325`,`type:45dd9ca2562492f2`,`type:83373a4f54e31114`,`type:a12b7c09cb3272b7`,`type:25c74ff8176a6757`,`type:f58e0fcc1b9bb481`,`type:a2a7c7225deeb05d`,`type:15deb31be160b355`,`type:3fa74029e5f5d2b0`],typeSummary:`{ getModel(), getDefinition(), getSnapshot(), replaceModel(), replaceDefinition(), applyPatch(), syncControlledValues(), dispatch(), … }`},"type:2639aa1f57ef700a":{declaration:`export interface ChartComponents<ID extends StableID = StableID> {
  readonly Provider: ChartBoundProviderComponent<ID>
  readonly Root: ChartBoundRootComponent<ID>
  readonly Cartesian: typeof ChartCartesian
  readonly Radial: typeof ChartRadial
  readonly XAxis: typeof ChartXAxis
  readonly YAxis: typeof ChartYAxis
  readonly AxisView: typeof ChartAxisView
  readonly Line: typeof ChartLine
  readonly Scatter: typeof ChartScatter
  readonly Band: typeof ChartBand
  readonly BoxPlot: typeof ChartBoxPlot
  readonly Bar: typeof ChartBar
  readonly Bars: typeof ChartBars
  readonly Interval: typeof ChartInterval
  readonly Waterfall: typeof ChartWaterfall
  readonly Heatmap: typeof ChartHeatmap
  readonly Pie: typeof ChartPie
  readonly Donut: typeof ChartDonut
  readonly Navigation: typeof ChartNavigation
  readonly ViewControls: typeof ChartViewControls
  readonly ExternalViewControls: typeof ChartExternalViewControls
  readonly PanControl: typeof ChartPanControl
  readonly ZoomControl: typeof ChartZoomControl
  readonly ResetView: typeof ChartResetView
  readonly Plot: typeof ChartPlot
  readonly Renderer: typeof ChartRenderer
  readonly Canvas: typeof ChartCanvas
  readonly Grid: typeof ChartGrid
  readonly GridLines: typeof ChartGridLines
  readonly Legend: typeof ChartLegend
  readonly AxisTicks: typeof ChartAxisTicks
  readonly Ticks: typeof ChartTicks
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6b4e2644d4442187`,`type:659fa1df14187cd6`],typeSummary:`{ Provider, Root, Cartesian, Radial, XAxis, YAxis, AxisView, Line, … }`},"type:461f69085cc8dcae":{declaration:`type CartesianSeriesKind = 'line' | 'bar' | 'combo'`,relatedTypes:[]},"type:7108c4dba4f5f390":{declaration:`interface ChartDataKinds<Row extends object> {
  line: Rows<Row> &
    Series<NoInfer<Row>> & {
      readonly x: ChartFieldAxis<NoInfer<Row>, ChartAxisInputValue> & {
        readonly field: FieldOf<NoInfer<Row>, ChartAxisInputValue>
      }
    }
  bar: Rows<Row> &
    Series<NoInfer<Row>> & {
      readonly category: ChartCategoryField<NoInfer<Row>>
    }
  combo: Rows<Row> &
    Axis<NoInfer<Row>, 'x', ChartAxisInputValue> & {
      readonly series: readonly (ChartFieldSeries<NoInfer<Row>> & {
        readonly kind: 'bar' | 'line' | 'scatter'
        readonly axis?: 'primary' | 'secondary'
        readonly interpolation?: 'linear' | 'step-after'
      })[]
    }
  heatmap: Rows<Row> &
    Axis<NoInfer<Row>, 'x', ChartID> &
    Axis<NoInfer<Row>, 'y', ChartID> &
    Fields<NoInfer<Row>, 'value', Numeric>
  'calendar-heatmap': Pick<Rows<Row>, 'data'> &
    Fields<NoInfer<Row>, 'date', ChartTemporalValue | string> &
    Fields<NoInfer<Row>, 'value', Numeric>
  pie: Rows<Row> &
    Fields<NoInfer<Row>, 'label', ChartID, 'category'> &
    Fields<NoInfer<Row>, 'value', Numeric>
  scatter: Rows<Row> &
    Axis<NoInfer<Row>, 'x', AxisValue> &
    Axis<NoInfer<Row>, 'y', AxisValue> & {
      readonly size?: {
        readonly field: ChartValueField<NoInfer<Row>>
        readonly maximumRadius: number
        readonly domainMaximum?: number
      }
    }
  candlestick: {
    readonly data: readonly Candle[]
  }
  histogram: {
    readonly data: readonly number[]
  }
  'box-plot': Rows<Row> &
    Fields<NoInfer<Row>, 'category', ChartID> &
    Fields<NoInfer<Row>, 'summary', ChartBoxSummary>
  band: Rows<Row> &
    Axis<NoInfer<Row>, 'x', ChartAxisInputValue> &
    Fields<NoInfer<Row>, 'lower', Numeric> &
    Fields<NoInfer<Row>, 'upper', Numeric>
  interval: Rows<Row> &
    Fields<NoInfer<Row>, 'lane', ChartID> &
    Fields<NoInfer<Row>, 'start', ChartTemporalValue> &
    Fields<NoInfer<Row>, 'end', ChartTemporalValue>
  waterfall: Rows<Row> &
    Fields<NoInfer<Row>, 'category', ChartID> &
    NoInfer<WaterfallDelta<Row>> & {
      readonly role?: FieldOf<NoInfer<Row>, ChartWaterfallRole | undefined>
    }
  hierarchy: {
    readonly data: ChartHierarchyDefinition['nodes']
  }
  sankey: {
    readonly data: ChartFlowDefinition
  }
  radar: {
    readonly data: ChartRadarDefinition
  }
}`,relatedTypes:[`type:08eb6c760ca8959b`,`type:aab9717318b495fd`,`type:e875ae18a7d1004c`,`type:8a03c1b571005ba3`,`type:a698a9dfbece4ed5`,`type:00e3edef5a74b92d`,`type:0a82b802e365ff0e`,`type:41ea32f0ad4dfa6f`,`type:696b3a94bf60f220`,`type:3869ae1ce3282738`,`type:b96978b5be5ab243`,`type:55b40c60639a99ed`,`type:6bd26e8923b436f3`,`type:2fca2342d5b27c23`,`type:908eba84b38164b0`,`type:c14f267a30034ec8`,`type:f898a2834fe42308`,`type:135811e35612a198`,`type:f7796adf0fb14ce6`,`type:82e5973a0f2ef402`,`type:a86b5000e330dfd4`],typeSummary:`{ line, bar, combo, heatmap, 'calendar-heatmap', pie, scatter, candlestick, … }`},"type:316f29040085f3c0":{declaration:`export interface ChartFlowStage<ID extends StableID = StableID> {
  readonly id: ID
  readonly nodes: readonly ChartFlowNode<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:66389c47ea7fee9b`]},"type:c6b469f1908190ca":{declaration:`export interface ChartFlowLink<ID extends StableID = StableID> {
  readonly id: ID
  readonly source: ID
  readonly target: ID
  readonly weight: number
  readonly label?: string
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:5b6bf90b7816e9cf":{declaration:`export interface ChartRadarSpoke<ID extends StableID = StableID> {
  readonly id: ID
  readonly label: string
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:d74ceff2418e7ad8":{declaration:`export interface ChartRadarSeries<ID extends StableID = StableID> {
  readonly id: ID
  readonly label?: string
  readonly fill?: boolean
  readonly values: readonly ChartRadarObservation<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6ce0f4329107505e`]},"type:5d168420a4b498ad":{declaration:`export interface ChartMarkStyles {
  readonly bar?: ChartBarStyle
  readonly line?: ChartLineStyle
  readonly point?: ChartPointStyle
  readonly area?: FillStyle
  readonly cell?: ChartRectangleStyle & {
    readonly padding?: number
  }
  readonly slice?: OutlineStyle
  readonly box?: ChartRectangleStyle
  readonly interval?: ChartBarStyle
  readonly tile?: ChartRectangleStyle
  readonly node?: ChartRectangleStyle
  readonly link?: FillStyle
  readonly candle?: ChartBarStyle & {
    readonly wickStroke?: string
    readonly wickWidth?: number
  }
}`,relatedTypes:[`type:9ac16ba8a5c506e9`,`type:b9e9db142ee7ff2f`,`type:44faeaf0ccef0277`,`type:683519d687fd2c7e`,`type:120caf4984179db7`,`type:5bbc5f5ed6b28a59`],typeSummary:`{ bar?, line?, point?, area?, cell?, slice?, box?, interval?, … }`},"type:312c64abed21a1ce":{declaration:`type ChartDatumStyles<Kind extends MarkStyleKind> = Pick<
  ChartMarkStyles,
  Exclude<Kind, 'line' | 'area'>
>`,relatedTypes:[`type:2da9cdb8117b1758`,`type:5d168420a4b498ad`]},"type:a35375ca577e1dc1":{declaration:`type ChartTextStyle = {
  readonly color?: string
  readonly fontSize?: number
}`,relatedTypes:[]},"type:b9e9db142ee7ff2f":{declaration:`export interface ChartLineStyle {
  readonly stroke?: string
  readonly width?: number
  readonly dash?: readonly number[]
  readonly cap?: CanvasLineCap
  readonly join?: CanvasLineJoin
  readonly opacity?: number
}`,relatedTypes:[]},"type:88dc0225f077c047":{declaration:`export type ChartTooltipID = ChartProjection['identities'][number]`,relatedTypes:[`type:15deb31be160b355`]},"type:ac84f4016ce89832":{declaration:`export interface ChartAggregateRepresentative {
  readonly kind: 'aggregate'
  readonly reduction: ChartAggregateReduction
  readonly count: number
  readonly bounds: ChartAggregateBounds
}`,relatedTypes:[`type:f30365aedf663c3c`,`type:c4c43a9afcab330d`]},"type:94a926cb89670469":{declaration:`export interface ChartDatumInfo<ID extends StableID = StableID> {
  readonly id: ID
  readonly layerID: ID
  readonly kind: ChartLayerKind
  readonly x?: ChartAxisValue
  readonly y?: ChartAxisValue
  readonly value?: number
  readonly start?: number
  readonly end?: number
  readonly role?: ChartWaterfallRole
  readonly delta?: number
  readonly balance?: number
  readonly lower?: number
  readonly upper?: number
  readonly summary?: ChartBoxSummary
  readonly prices?: ChartCandlestickPrices
  readonly size?: number
}`,description:`Original normalized values for a datum in a declarative chart.`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6041f8558e5b194b`,`type:b69c55f7c8b475b1`,`type:135811e35612a198`,`type:c14f267a30034ec8`,`type:3b5cf8d8c5544dc7`],typeSummary:`{ id, layerID, kind, x?, y?, value?, start?, end?, … }`},"type:84741c1d72f61e1e":{declaration:`interface ChartTooltipItem {
  readonly colorIndex: number
  readonly colorMark?: ChartTooltipID | undefined
  readonly colorSeries?: ChartTooltipID | undefined
  readonly markKind?: keyof ChartMarkStyles | undefined
  readonly series: string
  readonly description: string
  readonly value: AxisValue
}`,relatedTypes:[`type:88dc0225f077c047`,`type:5d168420a4b498ad`,`type:55de7f882244c489`]},"type:2b624fc30d91a7e3":{declaration:`export interface ChartFlowOptions<
  ID extends StableID = StableID
> extends ChartFlowDefinition<ID> {
  readonly limits?: ChartLimits
  readonly initialValues?: Omit<ChartControlledValues<ID>, 'view'>
  readonly controlled?: Omit<ChartControlledValues<ID>, 'view'>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:82e5973a0f2ef402`,`type:c56b5ae7303dbd7c`,`type:a12b7c09cb3272b7`]},"type:4426fe54004ddc30":{declaration:`export interface ChartFlowController<ID extends StableID = StableID> {
  readonly controller: ChartController<ID>
  getDatum(id: ID): ChartFlowDatum<ID> | null
  replace(
    definition: ChartFlowDefinition<ID>,
    expectedRevision?: number
  ): ChartResult<RevisionSnapshot<ChartState<ID>>>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:8ad467965968004b`,`type:96cd703b04338677`,`type:82e5973a0f2ef402`,`type:a4938276f1f90f6a`,`type:884b64a1fb0a6785`,`type:9e7641985c2136c7`]},"type:a4938276f1f90f6a":{declaration:`export type ChartResult<T, Code extends ChartErrorCode = ChartErrorCode> = Result<
  T,
  Code
>`,relatedTypes:[`type:647425c9dc49e258`,`type:d92f39c85a24b151`]},"type:333b23f29b8da8c1":{declaration:`export interface ChartHierarchyOptions<
  ID extends StableID = StableID
> extends ChartHierarchyDefinition<ID> {
  readonly limits?: ChartLimits
  readonly initialValues?: Omit<ChartControlledValues<ID>, 'view'>
  readonly controlled?: Omit<ChartControlledValues<ID>, 'view'>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:f7796adf0fb14ce6`,`type:c56b5ae7303dbd7c`,`type:a12b7c09cb3272b7`]},"type:5b79c6d21ab90b27":{declaration:`export interface ChartHierarchyController<ID extends StableID = StableID> {
  readonly controller: ChartController<ID>
  getRoot(): ID | null
  getPath(id: ID): readonly ID[] | null
  getDatum(id: ID): ChartHierarchyDatum<ID> | null
  setRoot(
    id: ID,
    expectedRevision?: number
  ): ChartResult<RevisionSnapshot<ChartState<ID>>>
  replace(
    definition: ChartHierarchyDefinition<ID>,
    expectedRevision?: number
  ): ChartResult<RevisionSnapshot<ChartState<ID>>>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:8ad467965968004b`,`type:386e1e05cc89284e`,`type:a4938276f1f90f6a`,`type:884b64a1fb0a6785`,`type:9e7641985c2136c7`,`type:f7796adf0fb14ce6`],typeSummary:`{ controller, getRoot(), getPath(), getDatum(), setRoot(), replace() }`},"type:8571d93ed758ec13":{declaration:`export interface ChartRadarOptions<
  ID extends StableID = StableID
> extends ChartRadarDefinition<ID> {
  readonly limits?: ChartLimits
  readonly initialValues?: Omit<ChartControlledValues<ID>, 'view'>
  readonly controlled?: Omit<ChartControlledValues<ID>, 'view'>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:a86b5000e330dfd4`,`type:c56b5ae7303dbd7c`,`type:a12b7c09cb3272b7`]},"type:bbc94d02e31d0250":{declaration:`export interface ChartRadarController<ID extends StableID = StableID> {
  readonly controller: ChartController<ID>
  getDatum(id: ID): ChartRadarDatum<ID> | null
  replace(
    definition: ChartRadarDefinition<ID>,
    expectedRevision?: number
  ): ChartResult<RevisionSnapshot<ChartState<ID>>>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:8ad467965968004b`,`type:88bd5c1f0b1c4754`,`type:a86b5000e330dfd4`,`type:a4938276f1f90f6a`,`type:884b64a1fb0a6785`,`type:9e7641985c2136c7`]},"type:d75618fb403694d2":{declaration:`export interface CarouselAutoplayOptions {
  readonly delayMs?: number
  readonly pauseOnHover?: boolean
  readonly pauseOnFocus?: boolean
  readonly stopOnInteraction?: boolean
  readonly scheduler?: CarouselScheduler
}`,relatedTypes:[`type:da74277d83a61c4c`]},"type:fe694ca178bd3221":{declaration:`export interface CarouselRootSlotProps {
  readonly value: string | null
  readonly index: number | null
  readonly count: number
  readonly paused: boolean
  readonly disabled: boolean
}`,relatedTypes:[]},"type:6e8a5f36a598d4b8":{declaration:`export type CollectionWindowDirection = 'before' | 'after'`,relatedTypes:[]},"type:01a51588d8323525":{declaration:`export interface CarouselIndicatorSlotProps extends CarouselRootSlotProps {
  readonly value: string
  readonly active: boolean
}`,relatedTypes:[`type:fe694ca178bd3221`]},"type:7491ad7b26a4e7c1":{declaration:`export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'hsv' | 'cmyk' | 'oklch'`,relatedTypes:[]},"type:5090f2c9fbd7b0e4":{declaration:`export interface ColorPickerRootSlotProps {
  readonly value: ColorValue
  readonly text: string
  readonly cssColor: string
  readonly draft: string | null
  readonly format: ColorFormat
  readonly channel: ColorChannel
  readonly area: ColorAreaValue
  readonly coordinates: readonly ColorCoordinateValue[]
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[`type:539bde34224e440a`,`type:7491ad7b26a4e7c1`,`type:0e42a08369a90bdc`,`type:3ba623b04061939a`,`type:e5b09d611ee4cf91`],typeSummary:`{ value, text, cssColor, draft, format, channel, area, coordinates, … }`},"type:af0882faa9869802":{declaration:`export type ColorModel = Exclude<ColorFormat, 'hex'>`,relatedTypes:[`type:7491ad7b26a4e7c1`]},"type:08451f382533dc70":{declaration:`export type ColorCoordinate =
  | ColorChannel
  | 'hue'
  | 'saturation'
  | 'lightness'
  | 'value'
  | 'cyan'
  | 'magenta'
  | 'yellow'
  | 'black'
  | 'chroma'`,relatedTypes:[`type:0e42a08369a90bdc`]},"type:29f71ecfca6fb352":{declaration:`export type ComponentSource =
  PublicComponentName | RegisteredComponentName | ComponentDefinition`,description:`라이브러리의 공개 이름, Vue 전역 등록 이름, 가져온 컴포넌트를 받을 수 있습니다.`,relatedTypes:[`type:28c1383c1f939cc4`,`type:12a70567345c8547`,`type:07feb3f0c6b18f11`]},"type:dd9bc8434dbc2b53":{declaration:`type CascadeNode = CascadeListRootProps['nodes'][number] & {
  readonly icon?: Component
}`,relatedTypes:[`type:d1f1779adbdcd081`]},"type:3875a3e9565e9a9d":{declaration:`export interface CanvasMessages {
  /** Default label of the horizontal ruler. */
  readonly horizontalRuler: string
  /** Default label of the vertical ruler. */
  readonly verticalRuler: string
  /** Default label of an interactive canvas viewport. */
  readonly workArea: string
  /** Group of the viewport zoom buttons. */
  readonly zoomControls: string
  readonly zoomOut: string
  readonly zoomIn: string
  /** Fits the whole work area into the viewport. */
  readonly fit: string
}`,relatedTypes:[],typeSummary:`{ horizontalRuler, verticalRuler, workArea, zoomControls, zoomOut, zoomIn, fit }`},"type:22164244d483c974":{declaration:`export interface ChartMessages {
  /** Series name of heatmap values without a value label or field name. */
  readonly value: string
  /** Waterfall legend entries. */
  readonly increase: string
  readonly decrease: string
  readonly total: string
  /** Candlestick price names, used in the tooltip and each candle's accessible label. */
  readonly open: string
  readonly high: string
  readonly low: string
  readonly close: string
  /** Candlestick legend entry of a candle that closes above its open. */
  readonly rise: string
  /** Candlestick legend entry of a candle that closes below its open. */
  readonly fall: string
  /** Series name of the candlestick prices. */
  readonly price: string
  /** Group of the chart view toolbar. */
  readonly viewControls: string
  /** View toolbar buttons of one axis, named by the axis label. */
  readonly panBackward: (axis: string) => string
  readonly panForward: (axis: string) => string
  readonly zoomIn: (axis: string) => string
  readonly zoomOut: (axis: string) => string
  readonly resetView: (axis: string) => string
  /** Tooltip description of a box plot datum. */
  readonly median: (value: string) => string
  /** Tooltip description of a waterfall change: the signed change and the balance after it. */
  readonly runningTotal: (change: string, total: string) => string
}`,relatedTypes:[],typeSummary:`{ value, increase, decrease, total, open, high, low, close, … }`},"type:2cee0e62957a4535":{declaration:`export interface ClearMessages {
  /** Clear button without a label. */
  readonly button: string
  /** Clear control of a field that clears its selection. */
  readonly selection: string
  /** Clear control of a range field. */
  readonly range: string
  /** Clear control of a number or quantity field. */
  readonly quantity: string
}`,relatedTypes:[],typeSummary:`{ button, selection, range, quantity }`},"type:7d97d2ab8db7ee4f":{declaration:`export interface CollectionMessages {
  readonly previousSlide: string
  readonly nextSlide: string
  /** Carousel pause button while autoplay is paused. */
  readonly startAutoplay: string
  /** Carousel pause button while autoplay runs. */
  readonly pauseAutoplay: string
  /** Group of the carousel slide indicators. */
  readonly chooseSlide: string
  /** Carousel slide indicator, named by the slide title. */
  readonly slide: (title: string) => string
}`,relatedTypes:[],typeSummary:`{ previousSlide, nextSlide, startAutoplay, pauseAutoplay, chooseSlide, slide() }`},"type:d4c661dce92e81a2":{declaration:`export interface ColorPickerMessages {
  /** Saturation and brightness area. */
  readonly area: string
  readonly hue: string
  readonly alpha: string
  /** Text input of the color value. */
  readonly value: string
  /** Placeholder of the color value input, showing the current color in its format. */
  readonly example: (value: string) => string
}`,relatedTypes:[],typeSummary:`{ area, hue, alpha, value, example() }`},"type:25f0f330f9f85e63":{declaration:`export interface ConfirmMessages {
  readonly accept: string
  readonly cancel: string
}`,description:"Buttons of the confirmation dialog `AppProvider` renders for `useConfirm`.",relatedTypes:[]},"type:afcc8f2979f90388":{declaration:`type Command = MenuRootProps['items'][number] & {
  readonly label?: string
  readonly shortcut?: string
  readonly icon?: Component
  readonly tone?: 'danger'
  readonly to?: LinkDestination
  readonly href?: string
  readonly separatorBefore?: boolean
}`,relatedTypes:[`type:3b9270359b89c4e3`,`type:00d819cd5eb6c4fd`],typeSummary:`MenuRootProps['items'][number] & { label?, shortcut?, icon?, tone?: 'danger', to?, href?, separatorBefore? }`},"type:8d008efdafedd382":{declaration:`export type CoreErrorCode =
  | 'tree-select-match-outside-tree'
  | 'tree-select-duplicate-match'
  | 'tree-select-state-owner-mismatch'
  | 'tree-select-results-owner-mismatch'
  | 'tree-select-stale-results'
  | 'tree-select-search-pending'
  | 'tree-select-popup-closed'
  | 'tree-select-target-unselectable'
  | 'invalid-tree-select-query'
  | 'invalid-tree-select-event'
  | 'accordion-collapse-forbidden'
  | 'accordion-cursor-outside-domain'
  | 'accordion-open-item-required'
  | 'accordion-single-expansion'
  | 'accordion-target-unavailable'
  | 'affine-unit-in-compound-expression'
  | 'ambiguous-combobox-text'
  | 'ambiguous-unit-token'
  | 'calculator-closing-parenthesis-expected'
  | 'calculator-code-unit-ceiling-exceeded'
  | 'calculator-depth-ceiling-exceeded'
  | 'calculator-division-by-zero'
  | 'calculator-exponent-ceiling-exceeded'
  | 'calculator-fractional-exponent'
  | 'calculator-operand-expected'
  | 'calculator-operation-ceiling-exceeded'
  | 'calculator-result-ceiling-exceeded'
  | 'calculator-token-ceiling-exceeded'
  | 'cardinality-not-safe'
  | 'carousel-autoplay-delay-invalid'
  | 'carousel-cursor-outside-slides'
  | 'carousel-target-unavailable'
  | 'cascade-list-highlight-outside-tree'
  | 'cascade-list-leaf-in-path'
  | 'cascade-list-path-outside-tree'
  | 'cascade-list-target-disabled'
  | 'cascade-list-target-unavailable'
  | 'cascade-list-target-unselectable'
  | 'cascade-list-value-outside-tree'
  | 'cascade-select-highlight-outside-tree'
  | 'cascade-select-leaf-in-path'
  | 'cascade-select-path-outside-tree'
  | 'cascade-select-target-disabled'
  | 'cascade-select-target-unavailable'
  | 'cascade-select-target-unselectable'
  | 'cascade-select-value-outside-tree'
  | 'cell-ceiling-exceeded'
  | 'closed-menu-has-active-state'
  | 'collection-window-direction-invalid'
  | 'collection-window-generation-exhausted'
  | 'collection-window-generation-invalid'
  | 'collection-window-pending-invalid'
  | 'collection-window-range-invalid'
  | 'collection-window-request-generation-required'
  | 'collection-window-request-stale'
  | 'collection-window-revision-invalid'
  | 'collection-window-revision-stale'
  | 'collection-window-size-invalid'
  | 'collection-window-start-invalid'
  | 'collection-window-total-invalid'
  | 'color-alpha-disabled'
  | 'color-alpha-out-of-range'
  | 'color-area-out-of-range'
  | 'color-channel-invalid'
  | 'color-channel-out-of-range'
  | 'color-coordinate-invalid'
  | 'color-coordinate-out-of-range'
  | 'color-draft-invalid'
  | 'color-format-invalid'
  | 'color-hue-out-of-range'
  | 'color-out-of-gamut'
  | 'color-step-invalid'
  | 'color-text-invalid'
  | 'column-ceiling-exceeded'
  | 'column-count-too-small'
  | 'combobox-candidate-unavailable'
  | 'combobox-cursor-outside-domain'
  | 'composition-active'
  | 'composition-inactive'
  | 'connection-destroyed'
  | 'controlled-shape-mismatch'
  | 'controlled-edit-mode-required'
  | 'controlled-expanded-value-required'
  | 'controlled-expanded-values-required'
  | 'controlled-highlighted-value-required'
  | 'controlled-input-state-required'
  | 'controlled-open-required'
  | 'controlled-value-required'
  | 'count-ceiling-exceeded'
  | 'count-not-safe'
  | 'cycle'
  | 'decimal-code-unit-ceiling-exceeded'
  | 'decimal-scale-ceiling-exceeded'
  | 'depth-ceiling-exceeded'
  | 'disabled-item-outside-domain'
  | 'disconnected-menu-open-path'
  | 'duplicate-id'
  | 'duplicate-tag'
  | 'duplicate-tree-grid-row'
  | 'duplicate-unit-id'
  | 'duplicate-unit-system-dimension'
  | 'editable-empty-value'
  | 'editable-invalid-value'
  | 'editable-not-editing'
  | 'empty-calculator-expression'
  | 'empty-id'
  | 'empty-tag'
  | 'empty-unit-expression'
  | 'empty-unit-registry'
  | 'endpoint-off-lattice'
  | 'feed-cursor-outside-window'
  | 'feed-target-unavailable'
  | 'feed-window-size-mismatch'
  | 'grid-cursor-outside-grid'
  | 'grid-edit-active'
  | 'grid-edit-without-cursor'
  | 'grid-not-editing'
  | 'grid-target-unavailable'
  | 'id-code-unit-ceiling-exceeded'
  | 'idle-editable-has-draft'
  | 'ill-formed-id'
  | 'ill-formed-replacement'
  | 'ill-formed-text'
  | 'incompatible-display-unit'
  | 'incompatible-unit-dimensions'
  | 'incompatible-unit-system-preference'
  | 'incomplete-controlled-pagination'
  | 'inconsistent-composition-snapshot'
  | 'interaction-disabled'
  | 'interaction-read-only'
  | 'interactive-tty-required'
  | 'invalid-accordion-event'
  | 'invalid-accordion-open-set'
  | 'invalid-accordion-policy'
  | 'invalid-boundary'
  | 'invalid-calculator-expression'
  | 'invalid-calculator-number'
  | 'invalid-candidate-label'
  | 'invalid-canonical-quantity'
  | 'invalid-cascade-list-path'
  | 'invalid-cascade-select-open'
  | 'invalid-cascade-select-path'
  | 'invalid-checked-event'
  | 'invalid-checked-value'
  | 'invalid-column-count'
  | 'invalid-combobox-boundary'
  | 'invalid-combobox-event'
  | 'invalid-combobox-input-value'
  | 'invalid-combobox-policies'
  | 'invalid-count'
  | 'invalid-decimal'
  | 'invalid-decimal-rounding'
  | 'invalid-deselectable-policy'
  | 'invalid-dimension-exponent'
  | 'invalid-direction'
  | 'invalid-disabled-state'
  | 'invalid-drawer-open'
  | 'invalid-drawer-side'
  | 'invalid-drawer-swipe-threshold'
  | 'invalid-drawer-swipe-velocity-threshold'
  | 'invalid-editable-text'
  | 'invalid-eligibility-policy'
  | 'invalid-expected-revision'
  | 'invalid-filter-policy'
  | 'invalid-grid-boundary'
  | 'invalid-grid-edit-mode'
  | 'invalid-grid-movement'
  | 'invalid-id-type'
  | 'invalid-items-per-page'
  | 'invalid-json-data'
  | 'invalid-json-data-options'
  | 'invalid-json-text'
  | 'invalid-linear-action-boundary'
  | 'invalid-linear-action-event'
  | 'invalid-linear-choice-boundary'
  | 'invalid-linear-choice-event'
  | 'invalid-linear-choice-selection'
  | 'invalid-listbox-boundary'
  | 'invalid-listbox-event'
  | 'invalid-listbox-selection'
  | 'invalid-machine-reducer'
  | 'invalid-max-cells'
  | 'invalid-max-code-units'
  | 'invalid-max-columns'
  | 'invalid-max-count'
  | 'invalid-max-decimal-code-units'
  | 'invalid-max-depth'
  | 'invalid-max-exponent'
  | 'invalid-max-id-code-units'
  | 'invalid-max-items'
  | 'invalid-max-operations'
  | 'invalid-max-rows'
  | 'invalid-max-scale'
  | 'invalid-max-tokens'
  | 'invalid-menu-open-path'
  | 'invalid-node'
  | 'invalid-number-evaluator'
  | 'invalid-number-field-evaluation'
  | 'invalid-number-field-maximum'
  | 'invalid-number-field-minimum'
  | 'invalid-number-field-text-event'
  | 'invalid-number-field-value'
  | 'invalid-number-literal'
  | 'invalid-open-event'
  | 'invalid-open-state'
  | 'invalid-pagination-event'
  | 'invalid-pagination-model'
  | 'invalid-pagination-show-controls'
  | 'invalid-pagination-show-edges'
  | 'invalid-pin-input-event'
  | 'invalid-pin-input-index'
  | 'invalid-pin-input-length'
  | 'invalid-pin-input-state'
  | 'invalid-pin-input-value'
  | 'invalid-popup-event'
  | 'invalid-popup-state'
  | 'invalid-precision'
  | 'invalid-quantity-input'
  | 'invalid-quantity-maximum'
  | 'invalid-quantity-minimum'
  | 'invalid-quantity-value'
  | 'invalid-read-only-state'
  | 'invalid-revision'
  | 'invalid-scan-ceiling'
  | 'invalid-select-open'
  | 'invalid-selection-cardinality'
  | 'invalid-selection-follows-focus'
  | 'invalid-selection-mode'
  | 'invalid-sibling-count'
  | 'invalid-slider-event'
  | 'invalid-slider-page'
  | 'invalid-spin-button-draft'
  | 'invalid-spin-button-input'
  | 'invalid-spin-button-value'
  | 'invalid-tabs-activation'
  | 'invalid-tags-input-current'
  | 'invalid-tags-input-draft'
  | 'invalid-tags-input-value'
  | 'invalid-text-composition'
  | 'invalid-text-event'
  | 'invalid-text-offset'
  | 'invalid-text-query-options'
  | 'invalid-text-range'
  | 'invalid-text-selection'
  | 'invalid-text-snapshot'
  | 'invalid-text-state'
  | 'invalid-thumb-gap'
  | 'invalid-toggle-group-multiple'
  | 'invalid-total'
  | 'invalid-tree-grid-boundary'
  | 'invalid-tree-grid-edit-mode'
  | 'invalid-tree-grid-event'
  | 'invalid-tree-grid-selection'
  | 'invalid-tree-view-event'
  | 'invalid-tree-view-selection'
  | 'invalid-typeahead-normalizer'
  | 'invalid-typeahead-text-value'
  | 'invalid-typeahead-timeout'
  | 'invalid-unit-aliases'
  | 'invalid-unit-definition'
  | 'invalid-unit-dimension'
  | 'invalid-unit-exponent'
  | 'invalid-unit-expression'
  | 'invalid-unit-expression-factor'
  | 'invalid-unit-id'
  | 'invalid-unit-offset'
  | 'invalid-unit-registry'
  | 'invalid-unit-rounding'
  | 'invalid-unit-scale'
  | 'invalid-unit-symbol'
  | 'invalid-unit-system'
  | 'invalid-unit-system-preference'
  | 'invalid-unit-value'
  | 'inverted-bounds'
  | 'inverted-number-field-bounds'
  | 'inverted-quantity-bounds'
  | 'item-ceiling-exceeded'
  | 'layer-dismiss-policy-invalid'
  | 'json-data-limit-exceeded'
  | 'layer-id-duplicate'
  | 'layer-id-missing'
  | 'layer-mode-invalid'
  | 'layer-parent-cycle'
  | 'layer-parent-missing'
  | 'layer-parent-not-topmost'
  | 'layer-presentation-counter-exhausted'
  | 'layer-presentation-generation-invalid'
  | 'layer-presentation-generation-stale'
  | 'layer-presentation-state-invalid'
  | 'layer-self-parent'
  | 'linear-action-cursor-outside-domain'
  | 'linear-action-target-unavailable'
  | 'linear-choice-anchor-outside-domain'
  | 'linear-choice-cursor-outside-domain'
  | 'linear-choice-selection-outside-domain'
  | 'linear-choice-target-unavailable'
  | 'listbox-anchor-outside-domain'
  | 'listbox-cursor-outside-domain'
  | 'listbox-selection-outside-domain'
  | 'listbox-target-unavailable'
  | 'max-tags-exceeded'
  | 'menu-closed'
  | 'menu-cursor-hidden'
  | 'menu-target-hidden'
  | 'meter-threshold-order-invalid'
  | 'meter-threshold-outside-range'
  | 'meter-value-outside-range'
  | 'meter-group-maximum-not-positive'
  | 'meter-group-total-exceeds-maximum'
  | 'meter-group-value-negative'
  | 'progress-maximum-not-positive'
  | 'progress-value-outside-range'
  | 'missing-candidate-label'
  | 'missing-parent'
  | 'missing-quantity-expression-result'
  | 'multi-thumb-cursor-outside-domain'
  | 'multi-thumb-target-unavailable'
  | 'no-candidate'
  | 'no-cursor'
  | 'non-positive-step'
  | 'not-controlled'
  | 'number-evaluator-threw'
  | 'number-field-composition-active'
  | 'number-field-value-above-maximum'
  | 'number-field-value-below-minimum'
  | 'number-field-value-required'
  | 'pagination-page-out-of-range'
  | 'pagination-sibling-ceiling-exceeded'
  | 'pin-input-value-rejected'
  | 'quantity-above-maximum'
  | 'quantity-below-minimum'
  | 'quantity-commit-during-composition'
  | 'reorder-id-missing'
  | 'reorder-tree-cycle'
  | 'reorder-tree-sibling-invalid'
  | 'reorder-tree-ids-duplicate'
  | 'reorder-tree-move-overlap'
  | 'reorder-tree-depth-exceeded'
  | 'reorder-tree-move-rejected'
  | 'reorder-tree-capacity-exceeded'
  | 'invalid-transfer-event'
  | 'transfer-bucket-invalid'
  | 'transfer-capacity-exceeded'
  | 'transfer-item-outside-source'
  | 'transfer-state-owner-mismatch'
  | 'transfer-target-unavailable'
  | 'required-quantity'
  | 'revision-ceiling-reached'
  | 'row-ceiling-exceeded'
  | 'scan-ceiling-reached'
  | 'selected-id-outside-domain'
  | 'selection-anchor-outside-domain'
  | 'sequence-patch-invalid'
  | 'self-parent'
  | 'slider-tick-outside-range'
  | 'slider-value-off-range'
  | 'spin-button-draft-invalid'
  | 'spin-button-value-outside-lattice'
  | 'stale-revision'
  | 'surrogate-boundary'
  | 'tags-input-index-outside-domain'
  | 'thumb-order-violation'
  | 'thumb-tick-outside-range'
  | 'thumb-value-count-mismatch'
  | 'timer-countdown-order-invalid'
  | 'timer-countup-order-invalid'
  | 'timer-elapsed-invalid'
  | 'timer-start-invalid'
  | 'timer-target-invalid'
  | 'timer-value-after-target'
  | 'timer-value-before-target'
  | 'timer-value-invalid'
  | 'toast-duration-invalid'
  | 'toast-elapsed-invalid'
  | 'toast-id-duplicate'
  | 'toast-id-missing'
  | 'toast-max-visible-invalid'
  | 'toast-title-empty'
  | 'tree-grid-anchor-outside-grid'
  | 'tree-grid-cursor-hidden'
  | 'tree-grid-edit-active'
  | 'tree-grid-edit-without-cursor'
  | 'tree-grid-not-editing'
  | 'tree-grid-row-count-mismatch'
  | 'tree-grid-row-outside-tree'
  | 'tree-grid-selection-outside-grid'
  | 'tree-grid-target-unavailable'
  | 'tree-selection-disabled-outside-tree'
  | 'tree-selection-owner-mismatch'
  | 'tree-selection-reentrant'
  | 'tree-selection-stale'
  | 'tree-selection-target-disabled'
  | 'tree-selection-target-outside-tree'
  | 'tree-view-anchor-outside-tree'
  | 'tree-view-cursor-hidden'
  | 'tree-view-selection-outside-tree'
  | 'tree-view-target-hidden'
  | 'tree-view-target-ineligible'
  | 'tree-view-target-outside-tree'
  | 'tty-input-already-owned'
  | 'tty-input-setup-failed'
  | 'typeahead-no-match'
  | 'uncontrolled-controller-sync'
  | 'uncontrolled-edit-mode-update'
  | 'uncontrolled-expanded-value-update'
  | 'uncontrolled-expanded-values-update'
  | 'uncontrolled-highlighted-value-update'
  | 'uncontrolled-input-state-update'
  | 'uncontrolled-open-update'
  | 'uncontrolled-value-update'
  | 'unexpected-calculator-token'
  | 'unexpected-pagination-success'
  | 'unexpected-valid-result'
  | 'unit-conversion-zero-scale'
  | 'unit-exponent-out-of-range'
  | 'unknown-canonical-unit'
  | 'unknown-display-unit'
  | 'unknown-unit'
  | 'unknown-unit-token'
  | 'unsupported-calculator-token'
  | 'unsupported-dom-key'
  | 'unsupported-dom-text-input'
  | 'unsupported-json-data-key'
  | 'unsupported-number-field-event'
  | 'unsupported-terminal-key'
  | 'unsupported-terminal-text-input'`,relatedTypes:[],typeSummary:`'tree-select-match-outside-tree' | 'tree-select-duplicate-match' | 'tree-select-state-owner-mismatch' | 'tree-select-results-owner-mismatch' | …`},"type:993102db31c7bf9c":{declaration:`export type ComboboxAnchor = 'input' | 'caret'`,relatedTypes:[]},"type:63d7fac6797218a4":{declaration:`type ComboboxItemOption = ComboboxRootProps['items'][number] & {
  readonly icon?: Component
}`,relatedTypes:[`type:bcf8485c84fb5ab6`]},"type:b058061b9decbd98":{declaration:`type ComboboxMatches =
  boolean | NonNullable<NonNullable<ComboboxRootProps['policies']>['matches']>`,relatedTypes:[`type:bcf8485c84fb5ab6`]},"type:dcc33f01171cf018":{declaration:`export type ComboboxPresentation = 'popup' | 'inline'`,relatedTypes:[]},"type:1de0a6a3fdc4e768":{declaration:`export type CheckboxValue = boolean | 'indeterminate'`,relatedTypes:[]},"type:b63eca11cdbf0b3e":{declaration:`export interface CheckboxSlotProps {
  readonly checked: CheckboxValue
  readonly isChecked: boolean
  readonly isIndeterminate: boolean
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[`type:1de0a6a3fdc4e768`]},"type:a6e2db2f99f378e7":{declaration:`export type ColumnID<Cells> = [Cells] extends [never]
  ? string
  : Cells extends object
    ? Extract<keyof Cells, string>
    : never`,relatedTypes:[]},"type:b2b06a1ecff2e084":{declaration:`type CellValue<Cells, ID extends string> = [Cells] extends [never]
  ? TabularWireValue
  : Cells extends object
    ? ID extends keyof Cells
      ? | Exclude<Cells[ID], undefined>
        | (undefined extends Cells[ID]
            ? null
            : string extends keyof Cells
              ? null
              : never)
      : null
    : never`,relatedTypes:[`type:6c1eb1dd88435719`],typeSummary:`조건부 타입`},"type:51fb2b25be42fb89":{declaration:`type CivilDateFormat = Omit<
  Intl.DateTimeFormatOptions,
  'calendar' | 'timeZone' | 'timeZoneName'
>`,relatedTypes:[]},"type:fdd30315834c753c":{declaration:`export type CalendarGranularity = 'day' | 'month' | 'year'`,relatedTypes:[]},"type:65999a21987427d1":{declaration:`export type CalendarViewMode = 'week' | 'month' | 'year'`,relatedTypes:[]},"type:f890312fffc5ced6":{declaration:`export interface CalendarMonthValue {
  readonly year: number
  readonly month: number
}`,relatedTypes:[]},"type:8847c59f0838b8f2":{declaration:`export interface ChartProviderSlotProps<ID extends StableID = StableID> {
  readonly controller: ChartController<ID>
  readonly snapshot: RevisionSnapshot<ChartState<ID>>
  readonly state: ChartState<ID>
  readonly definition: ChartDefinitionState<ID> | null
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:8ad467965968004b`,`type:884b64a1fb0a6785`,`type:9e7641985c2136c7`,`type:7ff408bc58b1d8da`]},"type:70db45ddd6e14179":{declaration:`export interface ChartAxisLayout<ID extends StableID = StableID> {
  readonly axis: ResolvedChartAxis<ID>
  readonly descriptor: ChartScaleDescriptor<ID>
  readonly scale: ChartScale
  readonly geometryScale: ChartScale<number>
  readonly ticks: readonly ChartTick[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:2c945f96a2a98ce1`,`type:f70249d2ed5441da`,`type:fe0ca00283c1fb3d`,`type:dfb2399d271d3d79`]},"type:fdd0f79e6a32ee81":{declaration:`export interface ChartAxisProps<ID extends StableID = StableID> {
  readonly id: ID
  readonly scale?: ChartScaleKind
  readonly domain?: ChartAxisDomainInput
  readonly field?: string
  readonly getValue?: ChartAccessor<any, ChartAxisInputValue>
  readonly ticks?: number
  readonly label?: string
  readonly unit?: UnitID
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:e186a7a62b1af0b8`,`type:aacfeb2d93dfdda7`,`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`,`type:0f21087d8121a715`],typeSummary:`{ id, scale?, domain?, field?, getValue?, ticks?, label?, unit? }`},"type:7e8c5d052e72eae7":{declaration:`export interface ChartNumericDomain {
  readonly minimum: number
  readonly maximum: number
}`,relatedTypes:[]},"type:27c0adc17f4ea08e":{declaration:`export interface ChartNumericDomainInput {
  readonly kind: 'numeric'
  readonly minimum: number
  readonly maximum: number
}`,relatedTypes:[]},"type:e90ab294a0119e1f":{declaration:`export interface ChartTemporalDomainInput {
  readonly kind: 'temporal'
  readonly minimum: ChartTemporalValue
  readonly maximum: ChartTemporalValue
}`,relatedTypes:[`type:55b40c60639a99ed`]},"type:7ed388d0623a1767":{declaration:`export interface ChartCategoricalDomainInput {
  readonly kind: 'categorical'
  readonly values: readonly ChartCategory[]
}`,relatedTypes:[`type:e19de866b2058d95`]},"type:c9c4d03612b5d426":{declaration:`export interface ChartContinuousViewWindow {
  readonly kind: 'continuous'
  readonly minimum: number
  readonly maximum: number
}`,relatedTypes:[]},"type:c321a4c1783aa234":{declaration:`export interface ChartCategoricalViewWindow {
  readonly kind: 'categorical'
  readonly start: number
  readonly end: number
}`,relatedTypes:[]},"type:fa167728df9c6b8e":{declaration:`export type ChartReactiveModel<ID extends StableID = StableID> = MaybeRefOrGetter<
  ChartModel<ID>
>`,relatedTypes:[`type:a807f85bc3d02e54`,`type:56b3369198516c78`]},"type:db0ab33675312380":{declaration:`export type ChartReactiveDefinition<ID extends StableID = StableID> =
  MaybeRefOrGetter<ChartDefinition<any, ID>>`,relatedTypes:[`type:a807f85bc3d02e54`,`type:07f700769b001325`]},"type:45dd9ca2562492f2":{declaration:`export interface ChartAxisViewCapability<ID extends StableID = StableID> {
  readonly axisID: ID
  readonly initial?: ChartAxisViewWindow
  readonly trailing?: ChartTrailingViewWindow
  readonly minimumSpan?: number
  readonly maximumSpan?: number
  readonly update?: ChartAxisViewUpdateMode
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:ef431d941f8f012c`,`type:9306c93c85d1a25b`,`type:f9294368f8c6d3cd`]},"type:9e7641985c2136c7":{declaration:`export interface ChartState<ID extends StableID = StableID> {
  readonly generation: number
  readonly activeDatum: ID | null
  readonly cursor: ID | null
  readonly selection: ChartSelection<ID>
  readonly view: ChartViewState<ID> | null
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:a206f89c320da679`,`type:fd29b2e7bf9b487c`]},"type:15deb31be160b355":{declaration:`export interface ChartProjection<ID extends StableID = StableID> {
  readonly generation: number
  readonly profile: ChartProfile | 'layered'
  readonly viewport: ChartViewport
  readonly identities: readonly ID[]
  readonly batches: readonly ChartProjectionBatch[]
  readonly dataBatches?: readonly ChartDataBatch[]
  readonly diagnostics: ChartProjectionDiagnostics
  readonly coordinate?: 'cartesian' | 'radial'
  readonly layout?: ChartPlotLayout<ID>
  readonly radialGuides?: ChartRadialGuideLayout<ID>
  readonly layerRevisions?: readonly ChartProjectionLayerRevision<ID>[]
  readonly delta?: ChartProjectionDelta<ID>
}`,description:`A structurally immutable projection whose typed arrays are borrowed from
Chart-owned caches. Consumers must not mutate, transfer, or detach those
buffers. Use cloneChartProjection when mutable binary storage is required.`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c01d69f22ee76571`,`type:6db78cc1926a98b1`,`type:3d866dae75e8e7d4`,`type:5208c90ed7509512`,`type:c224fd0f006288b6`,`type:e6cab8b8a1dabc1d`,`type:262e501bcd5f65cb`,`type:14e3bc4ee0e0bc3c`,`type:0c75da2500389cab`],typeSummary:`{ generation, profile, viewport, identities, batches, dataBatches?, diagnostics, coordinate?: 'cartesian' | 'radial', … }`},"type:56b3369198516c78":{declaration:`export interface ChartModel<ID extends StableID = StableID> {
  readonly layers: readonly ChartLayer<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:957a7e19e0ad82c8`]},"type:07f700769b001325":{declaration:`export interface ChartDefinition<Datum = unknown, ID extends StableID = StableID> {
  readonly coordinate: ChartCoordinateDefinition<Datum, ID>
  readonly layers: readonly ChartLayerDefinition<Datum, ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:2a9bb94e69a0eab6`,`type:a00bb3a55b0b671c`]},"type:25c74ff8176a6757":{declaration:`export type ChartEvent<ID extends StableID = StableID> =
  | ChartViewAction<ID>
  | {
      readonly type: 'apply-axis-view-actions'
      readonly actions: readonly ChartViewAction<ID>[]
    }
  | {
      readonly type: 'pointer-candidate'
      readonly id: ID | null
    }
  | {
      readonly type: 'set-active'
      readonly id: ID | null
    }
  | {
      readonly type: 'set-cursor'
      readonly id: ID | null
    }
  | {
      readonly type: 'set-selection'
      readonly selection: ChartSelection<ID>
    }
  | {
      readonly type: 'move-focus'
      readonly direction: 'next' | 'previous' | 'first' | 'last'
    }`,relatedTypes:[`type:a807f85bc3d02e54`,`type:0406a955d6bd3af4`,`type:a206f89c320da679`],typeSummary:`ChartViewAction<ID> | { type: 'apply-axis-view-actions', actions } | { type: 'pointer-candidate', id } | { type: 'set-active', id } | …`},"type:ad23a82826f46c5c":{declaration:`export interface ChartAxisView<ID extends StableID = StableID> {
  readonly axisID: ID
  readonly orientation?: ChartAxisOrientation
  readonly scale: ChartScaleKind
  readonly base: ChartAxisViewWindow
  readonly initial?: ChartAxisViewWindow
  readonly trailing?: ChartTrailingViewWindow
  readonly visible: ChartAxisViewWindow
  readonly minimumSpan?: number
  readonly maximumSpan?: number
  readonly update?: ChartAxisViewUpdateMode
  readonly followingEnd?: boolean
  readonly categories?: readonly ChartCategory[]
  readonly revision: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6fe7727478e853dc`,`type:e186a7a62b1af0b8`,`type:ef431d941f8f012c`,`type:9306c93c85d1a25b`,`type:f9294368f8c6d3cd`,`type:e19de866b2058d95`],typeSummary:`{ axisID, orientation?, scale, base, initial?, trailing?, visible, minimumSpan?, … }`},"type:e0c57d45ec85e239":{declaration:`export type ChartPatchOperation<ID extends StableID = StableID> =
  | {
      readonly type: 'insert'
      readonly layerID: ID
      readonly index: number
      readonly data: readonly ChartDatum<ID>[]
    }
  | {
      readonly type: 'remove'
      readonly layerID: ID
      readonly index: number
      readonly count: number
    }
  | {
      readonly type: 'replace'
      readonly layerID: ID
      readonly index: number
      readonly data: readonly ChartDatum<ID>[]
    }`,relatedTypes:[`type:a807f85bc3d02e54`,`type:298deef0ebd29351`],typeSummary:`{ type: 'insert', layerID, index, data } | { type: 'remove', layerID, index, count } | { type: 'replace', layerID, index, data }`},"type:42cecb08d963966d":{declaration:`export type ChartRendererMode = 'auto' | 'webgl2' | 'canvas2d'`,relatedTypes:[]},"type:96b2fb837f4c10a5":{declaration:`export interface ChartRenderer {
  readonly capabilities: ChartRendererCapabilities
  /** Replaces fallback paint; datum colors remain authoritative. Does not draw. */
  setStyle?(style: ChartRenderStyle): Result<boolean>
  render(
    projection: ChartProjection,
    batches?: readonly ChartProjectionBatch[]
  ): void
  getDiagnostics(): ChartRendererDiagnostics
  flush(): void
  disconnect(): void
}`,relatedTypes:[`type:30d3d56f4ca38e22`,`type:0ca92cf6f444a298`,`type:d92f39c85a24b151`,`type:15deb31be160b355`,`type:3d866dae75e8e7d4`,`type:f0c294ea7d6d1c88`],typeSummary:`{ capabilities, setStyle?(), render(), getDiagnostics(), flush(), disconnect() }`},"type:0ca92cf6f444a298":{declaration:`export interface ChartRenderStyle {
  readonly color?: ChartRGBA
  readonly pointRadius?: number
  readonly lineWidth?: number
}`,relatedTypes:[`type:2c09cd09560658c0`]},"type:fa07d56de349f167":{declaration:`export type ChartRenderPolicy =
  | {
      readonly type: 'fixed'
      readonly renderScale?: number
      readonly maximumRepresentatives?: number
    }
  | {
      readonly type: 'adaptive'
      readonly minimumRenderScale: number
      readonly maximumRenderScale: number
      readonly frameBudgetMs: number
      readonly maximumRepresentatives?: number
    }`,relatedTypes:[],typeSummary:`{ type: 'fixed', renderScale?, maximumRepresentatives? } | { type: 'adaptive', minimumRenderScale, maximumRenderScale, frameBudgetMs, maximumRepresentatives? }`},"type:5feaeb4a0f55ce7b":{declaration:`export type ChartError<Code extends ChartErrorCode = ChartErrorCode> =
  SectileError<Code>`,relatedTypes:[`type:647425c9dc49e258`,`type:cf4337478b28377d`]},"type:5e5ae3b57ad4022a":{declaration:`export type ChartViewPhase = 'start' | 'update' | 'end' | 'settled'`,relatedTypes:[]},"type:7ff408bc58b1d8da":{declaration:`export interface ChartDefinitionState<ID extends StableID = StableID> {
  readonly coordinate: NormalizedChartCoordinateDefinition<unknown, ID>
  readonly axes: readonly ResolvedChartAxis<ID>[]
  readonly layers: readonly ResolvedChartLayer<ID>[]
  readonly model: ChartModelState<ID>
  readonly diagnostics: ChartDefinitionDiagnostics
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:0ef5ebd7d49162de`,`type:2c945f96a2a98ce1`,`type:6875ec22d74d19b3`,`type:0d6683583047378f`,`type:2909eadeb6622002`]},"type:0d6683583047378f":{declaration:`export interface ChartModelState<ID extends StableID = StableID> {
  readonly generation: number
  readonly size: number
  readonly layerCount: number
  readonly identities: readonly ID[]
  readonly limits: Readonly<Required<ChartLimits>>
  readonly diagnostics: ChartModelDiagnostics
  identityAt(index: number): ID | null
  indexOf(id: ID): number
  layerAt(index: number): ChartLayerSummary<ID> | null
  toModel(): ChartModel<ID>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c56b5ae7303dbd7c`,`type:89989668739f30da`,`type:2beb06cb72e047da`,`type:56b3369198516c78`],typeSummary:`{ generation, size, layerCount, identities, limits, diagnostics, identityAt(), indexOf(), … }`},"type:a12b7c09cb3272b7":{declaration:`export interface ChartControlledValues<ID extends StableID = StableID> {
  readonly activeDatum?: ID | null
  readonly cursor?: ID | null
  readonly selection?: ChartSelection<ID>
  readonly view?: ChartViewState<ID> | null
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:a206f89c320da679`,`type:fd29b2e7bf9b487c`]},"type:f58e0fcc1b9bb481":{declaration:`export interface ChartUpdate<ID extends StableID = StableID> {
  readonly snapshot: RevisionSnapshot<ChartState<ID>>
  readonly commands: readonly ChartCommand<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:884b64a1fb0a6785`,`type:9e7641985c2136c7`,`type:3fa74029e5f5d2b0`]},"type:a2a7c7225deeb05d":{declaration:`export interface ChartProjectionInput {
  readonly viewport: ChartViewport
  readonly maximumRepresentatives?: number
  readonly xScale?: ChartScale<number>
  readonly yScale?: ChartScale<number>
  readonly viewTransform?: ChartViewTransform
  readonly view?: ChartViewState
  readonly insets?: ChartPlotInsets
  readonly previous?: ChartProjection
}`,relatedTypes:[`type:6db78cc1926a98b1`,`type:fe0ca00283c1fb3d`,`type:3588eb5590d32b60`,`type:fd29b2e7bf9b487c`,`type:4bb30b2cd3b94a29`,`type:15deb31be160b355`],typeSummary:`{ viewport, maximumRepresentatives?, xScale?, yScale?, viewTransform?, view?, insets?, previous? }`},"type:6b4e2644d4442187":{declaration:`export interface ChartBoundProviderComponent<ID extends StableID = StableID> {
  new (props: ChartBoundProviderPublicProps): {
    $props: ChartBoundProviderPublicProps
    $slots: {
      default?: (props: ChartProviderSlotProps<ID>) => VNodeChild
    }
  }
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:f5533e46bcc380e3`,`type:8847c59f0838b8f2`],typeSummary:`{ … }`},"type:659fa1df14187cd6":{declaration:`export interface ChartBoundRootComponent<ID extends StableID = StableID> {
  new (props: ChartRootPublicProps<ID>): {
    $props: ChartRootPublicProps<ID>
    $slots: {
      default?: (props: ChartRootSlotProps<ID>) => VNodeChild
    }
    readonly controller: ShallowRef<ChartController<ID> | null>
    getDeclarationDiagnostics(): ChartDeclarationDiagnostics
    refresh(): void
  }
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:35a3343bd05be877`,`type:79fcb6a93a062908`,`type:8ad467965968004b`,`type:883a2a8281e18e68`],typeSummary:`{ … }`},"type:94e403f5fd3ed9ef":{declaration:`type ChartProps<ID extends string | number> = ChartRootPublicProps<ID> &
  ChartAppearanceProps`,relatedTypes:[`type:35a3343bd05be877`,`type:04100ea75ba6e0fd`]},"type:e925b0f83493c087":{declaration:`type ChartInstance = InstanceType<typeof ChartRoot>`,relatedTypes:[]},"type:908eba84b38164b0":{declaration:`type Candle = Readonly<{
  date: ChartTemporalValue
  open: number
  high: number
  low: number
  close: number
}>`,relatedTypes:[`type:55b40c60639a99ed`]},"type:f7796adf0fb14ce6":{declaration:`export interface ChartHierarchyDefinition<ID extends StableID = StableID> {
  readonly nodes: readonly ChartHierarchyNode<ID>[]
  readonly rootID?: ID
  readonly visibleDepth?: number
  readonly layout?: 'treemap' | 'sunburst'
  /** Nest treemap children inside their parent's header and padding. Without it, children fill their parent. */
  readonly treemap?: ChartTreemapSpacing
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:1d85bbe2b1f391cd`,`type:889b5d451626b4f8`]},"type:722d83675f657f6b":{declaration:`interface ChartStyleKinds {
  line: 'line' | 'point' | 'area'
  bar: 'bar'
  combo: 'bar' | 'line' | 'point' | 'area'
  heatmap: 'cell'
  'calendar-heatmap': 'cell'
  pie: 'slice'
  scatter: 'point' | 'cell'
  candlestick: 'candle'
  histogram: 'bar'
  'box-plot': 'box' | 'line' | 'point'
  band: 'area'
  interval: 'interval'
  waterfall: 'bar' | 'line'
  hierarchy: 'tile' | 'slice'
  sankey: 'node' | 'link'
  radar: 'line' | 'point' | 'area'
}`,relatedTypes:[],typeSummary:`{ line: 'line' | 'point' | 'area', bar: 'bar', combo: 'bar' | 'line' | 'point' | 'area', heatmap: 'cell', 'calendar-heatmap': 'cell', pie: 'slice', scatter: 'point' | 'cell', candlestick: 'candle', … }`},"type:66389c47ea7fee9b":{declaration:`export interface ChartFlowNode<ID extends StableID = StableID> {
  readonly id: ID
  readonly label?: string
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:6ce0f4329107505e":{declaration:`export interface ChartRadarObservation<ID extends StableID = StableID> {
  readonly id: ID
  readonly spokeID: ID
  readonly value: number
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:9ac16ba8a5c506e9":{declaration:`export interface ChartBarStyle extends ChartRectangleStyle {
  /** Fraction of the available slot, from 0 to 1. Stacked bars use the chart-level width for the whole stack. */
  readonly widthRatio?: number
  /** Maximum thickness in CSS pixels. */
  readonly maxWidth?: number
}`,relatedTypes:[`type:120caf4984179db7`]},"type:44faeaf0ccef0277":{declaration:`export interface ChartPointStyle extends OutlineStyle {
  readonly visible?: boolean
  /** Default radius in CSS pixels for points without a data-driven radius. */
  readonly radius?: number
  /** An SVG path in local coordinates from −1 to 1, scaled by the point radius. */
  readonly shape?:
    | 'circle'
    | 'square'
    | 'diamond'
    | 'triangle'
    | {
        readonly path: string
      }
}`,relatedTypes:[`type:5bbc5f5ed6b28a59`],typeSummary:`{ visible?, radius?, shape? }`},"type:120caf4984179db7":{declaration:`export interface ChartRectangleStyle extends OutlineStyle {
  readonly cornerRadius?: number
}`,relatedTypes:[`type:5bbc5f5ed6b28a59`]},"type:f30365aedf663c3c":{declaration:`export type ChartAggregateReduction = 'density' | ChartHeatmapReduction`,relatedTypes:[`type:b1c842bd7ea8ea6b`]},"type:c4c43a9afcab330d":{declaration:`export interface ChartAggregateBounds {
  readonly minimumX: number
  readonly maximumX: number
  readonly minimumY: number
  readonly maximumY: number
}`,relatedTypes:[]},"type:6041f8558e5b194b":{declaration:`export type ChartLayerKind =
  | 'line'
  | 'scatter'
  | 'band'
  | 'bar'
  | 'interval'
  | 'box'
  | 'candlestick'
  | 'waterfall'
  | 'heatmap'
  | 'pie'
  | 'donut'`,relatedTypes:[]},"type:b69c55f7c8b475b1":{declaration:`export type ChartAxisValue = number | string`,relatedTypes:[]},"type:3b5cf8d8c5544dc7":{declaration:`export type ChartCandlestickPrices = readonly [
  open: number,
  high: number,
  low: number,
  close: number
]`,relatedTypes:[]},"type:96cd703b04338677":{declaration:`export type ChartFlowDatum<ID extends StableID = StableID> =
  | (Required<ChartFlowLink<ID>> & {
      readonly kind: 'link'
    })
  | (Required<ChartFlowNode<ID>> & {
      readonly kind: 'node'
      readonly stageID: ID
      readonly weight: number
      readonly incomingWeight: number
      readonly outgoingWeight: number
    })`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c6b469f1908190ca`,`type:66389c47ea7fee9b`],typeSummary:`(Required<ChartFlowLink<ID>> & { readonly kind: 'link'; }) | (Required<ChartFlowNode<ID>> & { kind: 'node', stageID, weight, incomingWeight, outgoingWeight })`},"type:647425c9dc49e258":{declaration:`export type ChartErrorCode = CoreErrorCode | ChartOwnErrorCode`,relatedTypes:[`type:8d008efdafedd382`,`type:ddcddbba6814cb90`]},"type:386e1e05cc89284e":{declaration:`export interface ChartHierarchyDatum<ID extends StableID = StableID> {
  readonly id: ID
  readonly parentID: ID | null
  readonly label: string
  readonly weight: number
  readonly depth: number
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:88bd5c1f0b1c4754":{declaration:`export interface ChartRadarDatum<
  ID extends StableID = StableID
> extends ChartRadarObservation<ID> {
  readonly seriesID: ID
  readonly seriesLabel: string
  readonly spokeLabel: string
  readonly label: string
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6ce0f4329107505e`]},"type:da74277d83a61c4c":{declaration:`export interface CarouselScheduler {
  schedule(callback: CarouselScheduleHandler, delayMs: number): unknown
  cancel(token: unknown): void
}`,relatedTypes:[`type:1716919095c91846`]},"type:539bde34224e440a":{declaration:`export type ColorValue = Rgba8`,description:`Integer RGBA channels in the inclusive 0..255 interval.`,relatedTypes:[`type:325cb1c4ad848ba0`]},"type:0e42a08369a90bdc":{declaration:`export type ColorChannel = 'red' | 'green' | 'blue' | 'alpha'`,relatedTypes:[]},"type:3ba623b04061939a":{declaration:`export interface ColorAreaValue {
  /** Saturation in the inclusive 0..1 interval. */
  readonly x: number
  /** Brightness in the inclusive 0..1 interval. */
  readonly y: number
  readonly hue: number
  /** Opacity in the inclusive 0..1 interval. */
  readonly alpha: number
}`,relatedTypes:[]},"type:e5b09d611ee4cf91":{declaration:`export interface ColorCoordinateValue {
  readonly coordinate: ColorCoordinate
  readonly label: string
  readonly value: number
  readonly min: number
  readonly max: number
  readonly step: number
  readonly unit: '' | '%' | '°'
}`,relatedTypes:[`type:08451f382533dc70`]},"type:07feb3f0c6b18f11":{declaration:`export type ComponentDefinition =
  | (abstract new (...args: never[]) => {
      $props: unknown
    })
  | ((props: never, ...args: never[]) => VNodeChild)`,description:`props 타입을 읽을 수 있는 Vue 컴포넌트 생성자 또는 함수입니다.`,relatedTypes:[]},"type:f54006e51141b724":{declaration:`export type ComponentProps<Component> =
  InstanceProps<ComponentInstance<Component>> | FunctionProps<Component>`,description:`컴포넌트가 노출한 props와 이벤트 리스너의 타입을 가져옵니다.`,relatedTypes:[`type:39528ce91d940ccb`,`type:fd0c381cb1dc4728`,`type:21654c62225d4007`]},"type:d1f1779adbdcd081":{declaration:`export interface CascadeListRootProps {
  readonly nodes: readonly CascadeListItemDefinition<string>[]
  readonly modelValue?: string | null
  readonly defaultValue?: string | null
  readonly disabledItems?: readonly string[]
  readonly disabled?: boolean
  readonly?: boolean
  readonly label?: string
  readonly name?: string
  readonly form?: string
  readonly required?: boolean
  readonly textValue?: (id: string) => string
  readonly policies?: CascadeListPolicies<string>
  readonly as?: PrimitiveAs
  readonly asChild?: boolean
}`,relatedTypes:[`type:f8984eddfd8db417`,`type:4edc7600f1675c91`,`type:8933574f9c5ef02f`],typeSummary:`{ nodes, modelValue?, defaultValue?, disabledItems?, disabled?, readonly?, label?, name?, … }`},"type:bcf8485c84fb5ab6":{declaration:`export interface ComboboxRootProps extends Omit<PositionOptions, 'arrowPadding'> {
  readonly items: readonly ComboboxItemDefinition<string>[]
  readonly modelValue?: string | null
  readonly defaultValue?: string | null
  readonly inputValue?: string
  readonly defaultInputValue?: string
  readonly open?: boolean
  readonly defaultOpen?: boolean
  readonly disabled?: boolean
  readonly?: boolean
  readonly label?: string
  readonly position?: boolean
  readonly anchor?: ComboboxAnchor
  readonly presentation?: ComboboxPresentation
  /** DOM option IDs; logical item values remain unchanged. */
  readonly itemId?: (id: string) => string
  /** Currently rendered IDs; undefined preserves complete-list publication. */
  readonly renderedItems?: readonly string[] | undefined
  readonly policies?: ComboboxPolicies<string>
  readonly as?: PrimitiveAs
  readonly asChild?: boolean
}`,relatedTypes:[`type:be4e896238e82a78`,`type:85454567632d1868`,`type:993102db31c7bf9c`,`type:dcc33f01171cf018`,`type:a4b12b69052e23d6`,`type:8933574f9c5ef02f`],typeSummary:`{ items, modelValue?, defaultValue?, inputValue?, defaultInputValue?, open?, defaultOpen?, disabled?, … }`},"type:8e0c2ac7d33828a3":{declaration:"type Color =\n  | StyleToken<'color'>\n  | `#${string}`\n  | `rgb(${string})`\n  | `rgba(${string})`\n  | `hsl(${string})`\n  | `hsla(${string})`\n  | `oklab(${string})`\n  | `oklch(${string})`\n  | `color(${string})`\n  | `color-mix(${string})`\n  | `light-dark(${string})`\n  | 'transparent'\n  | 'currentColor'",relatedTypes:[`style-token`],typeSummary:"StyleToken<'color'> | `#${string}` | `rgb(${string})` | `rgba(${string})` | …"},"type:f70249d2ed5441da":{declaration:`export interface ChartScaleDescriptor<ID extends StableID = StableID> {
  readonly axisID: ID
  readonly orientation: ChartAxisOrientation
  readonly kind: ChartScaleKind
  readonly domain: ResolvedChartAxisDomain
  readonly geometryDomain: Readonly<{
    minimum: number
    maximum: number
  }>
  readonly range: ChartRange
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6fe7727478e853dc`,`type:e186a7a62b1af0b8`,`type:960267d515dce69c`,`type:2b1007d69ae74883`],typeSummary:`{ axisID, orientation, kind, domain, geometryDomain, range }`},"type:fe0ca00283c1fb3d":{declaration:`export interface ChartScale<Value extends number | string = number | string> {
  readonly kind: ChartScaleKind
  readonly range: ChartRange
  normalize(value: Value): number | null
  invert(position: number): Value | null
  ticks(maximum: number): readonly ChartTick<Value>[]
  tryTicks(maximum: number): ChartResult<readonly ChartTick<Value>[]>
}`,relatedTypes:[`type:e186a7a62b1af0b8`,`type:2b1007d69ae74883`,`type:dfb2399d271d3d79`,`type:a4938276f1f90f6a`]},"type:dfb2399d271d3d79":{declaration:`export interface ChartTick<Value extends number | string = number | string> {
  readonly value: Value
  readonly position: number
}`,relatedTypes:[]},"type:56a15fb1fc8db876":{declaration:`export interface ChartWritableRef<T> {
  value: T
}`,relatedTypes:[]},"type:c01d69f22ee76571":{declaration:`export type ChartProfile =
  'point' | 'ordered-series' | 'cartesian-segment' | 'grid-cell' | 'radial-segment'`,relatedTypes:[]},"type:6db78cc1926a98b1":{declaration:`export interface ChartViewport {
  readonly width: number
  readonly height: number
  readonly devicePixelRatio?: number
}`,relatedTypes:[]},"type:3d866dae75e8e7d4":{declaration:`export type ChartProjectionBatch =
  | ChartPointBatch
  | ChartPolylineBatch
  | ChartRectangleBatch
  | ChartCellBatch
  | ChartPolygonBatch
  | ChartArcBatch`,relatedTypes:[`type:d112146e3641e52d`,`type:b4151886de34b72f`,`type:b58e8b7df6198737`,`type:144885251f1d3858`,`type:51943746ebe06f80`,`type:9ab97b06f670e86a`]},"type:5208c90ed7509512":{declaration:`export interface ChartDataBatch extends ChartProjectionPart {
  readonly type: Exclude<ChartProjectionBatch['type'], 'polygon'>
  /** Screen batch slot when accelerated geometry covers only part of a projection. */
  readonly screenBatchIndex?: number
  readonly xAxisID?: StableID
  readonly yAxisID?: StableID
  readonly geometry: ChartDataGeometry
  readonly values?: Float64Array
  readonly identityIndices: Uint32Array
  readonly representatives: readonly ChartRepresentative[]
  readonly revision: ChartBatchRevision
  readonly colors?: Uint8Array
}`,relatedTypes:[`type:94f1abd10b657ebf`,`type:3d866dae75e8e7d4`,`type:a807f85bc3d02e54`,`type:65cbd58947701a6a`,`type:66812c5e432187ca`,`type:8f97810b7afa3a3c`],typeSummary:`{ type, screenBatchIndex?, xAxisID?, yAxisID?, geometry, values?, identityIndices, representatives, … }`},"type:c224fd0f006288b6":{declaration:`export interface ChartProjectionDiagnostics {
  readonly sourceDatums: number
  readonly representedDatums: number
  readonly emittedPrimitives: number
  readonly aggregateRepresentatives?: number
  readonly visitedIndexNodes?: number
  readonly fullSourceScans?: number
  readonly reusedBatches?: number
  readonly filledVertices?: number
  readonly filledIndices?: number
}`,relatedTypes:[],typeSummary:`{ sourceDatums, representedDatums, emittedPrimitives, aggregateRepresentatives?, visitedIndexNodes?, fullSourceScans?, reusedBatches?, filledVertices?, … }`},"type:e6cab8b8a1dabc1d":{declaration:`export interface ChartPlotLayout<ID extends StableID = StableID> {
  readonly viewport: ChartViewport
  readonly insets: ChartPlotInsets
  readonly plot: ChartPlotRect
  readonly axes: readonly ChartAxisLayout<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6db78cc1926a98b1`,`type:4bb30b2cd3b94a29`,`type:35b1465fb976bbcd`,`type:70db45ddd6e14179`]},"type:262e501bcd5f65cb":{declaration:`export interface ChartRadialGuideLayout<ID extends StableID = StableID> {
  readonly center: Readonly<{
    x: number
    y: number
  }>
  readonly radius: number
  readonly spokes: readonly Readonly<{
    id: ID
    label: string
    x: number
    y: number
  }>[]
  readonly ticks: readonly ChartTick<number>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:dfb2399d271d3d79`],typeSummary:`{ center, radius, spokes, ticks }`},"type:14e3bc4ee0e0bc3c":{declaration:`export interface ChartProjectionLayerRevision<
  ID extends StableID = StableID
> extends ChartBatchRevision {
  readonly layerID: ID
  readonly semantic?: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:8f97810b7afa3a3c`]},"type:0c75da2500389cab":{declaration:`export interface ChartProjectionDelta<ID extends StableID = StableID> {
  readonly enter: readonly ID[]
  readonly update: readonly ID[]
  readonly exit: readonly ID[]
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:f0c294ea7d6d1c88":{declaration:`export interface ChartRendererDiagnostics {
  readonly mode: Exclude<ChartRendererMode, 'auto'>
  readonly uploadedBytes: number
  readonly drawCalls: number
  readonly liveResources: number
  readonly fullUploads?: number
  readonly partialUploads?: number
  readonly reusedGeometryBuffers?: number
}`,relatedTypes:[`type:42cecb08d963966d`]},"type:957a7e19e0ad82c8":{declaration:`export type ChartLayer<ID extends StableID = StableID> =
  | {
      readonly id: ID
      readonly profile: 'point'
      readonly data: readonly PointChartDatum<ID>[]
    }
  | {
      readonly id: ID
      readonly profile: 'ordered-series'
      readonly data: readonly OrderedSeriesDatum<ID>[]
    }
  | {
      readonly id: ID
      readonly profile: 'cartesian-segment'
      readonly data: readonly CartesianSegmentDatum<ID>[]
    }
  | {
      readonly id: ID
      readonly profile: 'grid-cell'
      readonly data: readonly GridCellDatum<ID>[]
    }
  | {
      readonly id: ID
      readonly profile: 'radial-segment'
      readonly data: readonly RadialSegmentDatum<ID>[]
    }`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c5de0491dee23981`,`type:8498052ed3587cc8`,`type:1d47f6a84f6fbc64`,`type:6382327f6661fea6`,`type:3a699de3f0dd6802`],typeSummary:`{ id, profile: 'point', data } | { id, profile: 'ordered-series', data } | { id, profile: 'cartesian-segment', data } | { id, profile: 'grid-cell', data } | …`},"type:2a9bb94e69a0eab6":{declaration:`export type ChartCoordinateDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> = ChartCartesianCoordinateDefinition<Datum, ID> | ChartRadialCoordinateDefinition`,relatedTypes:[`type:a807f85bc3d02e54`,`type:2d7dbd8a81165af6`,`type:bcea8a0745fc85e6`]},"type:a00bb3a55b0b671c":{declaration:`export type ChartLayerDefinition<Datum = unknown, ID extends StableID = StableID> =
  ChartCartesianLayerDefinition<Datum, ID> | ChartRadialLayerDefinition<Datum, ID>`,relatedTypes:[`type:a807f85bc3d02e54`,`type:b02da0a12ad9d553`,`type:db73ce2d1a8fd6a0`]},"type:0406a955d6bd3af4":{declaration:`export type ChartViewAction<ID extends StableID = StableID> =
  | {
      readonly type: 'set-axis-view'
      readonly axisID: ID
      readonly visible: ChartAxisViewWindow
      readonly phase?: ChartViewPhase
    }
  | {
      readonly type: 'pan-axis-view'
      readonly axisID: ID
      readonly fraction: number
      readonly phase?: ChartViewPhase
    }
  | {
      readonly type: 'zoom-axis-view'
      readonly axisID: ID
      readonly factor: number
      readonly anchor?: number
      readonly phase?: ChartViewPhase
    }
  | {
      readonly type: 'reset-axis-view'
      readonly axisID: ID
      readonly to?: 'initial' | 'latest'
      readonly phase?: ChartViewPhase
    }`,relatedTypes:[`type:a807f85bc3d02e54`,`type:ef431d941f8f012c`,`type:5e5ae3b57ad4022a`],typeSummary:`{ type: 'set-axis-view', axisID, visible, phase? } | { type: 'pan-axis-view', axisID, fraction, phase? } | { type: 'zoom-axis-view', axisID, factor, anchor?, phase? } | { type: 'reset-axis-view', axisID, to?: 'initial' | 'latest', phase? }`},"type:0b6c4d5e9ca2751a":{declaration:`export interface ChartHeatmapGeometry {
  readonly xEdges: Float64Array
  readonly yEdges: Float64Array
}`,relatedTypes:[]},"type:6fe7727478e853dc":{declaration:`export type ChartAxisOrientation = 'x' | 'y'`,relatedTypes:[]},"type:298deef0ebd29351":{declaration:`export type ChartDatum<ID extends StableID = StableID> =
  | PointChartDatum<ID>
  | CartesianSegmentDatum<ID>
  | GridCellDatum<ID>
  | RadialSegmentDatum<ID>`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c5de0491dee23981`,`type:1d47f6a84f6fbc64`,`type:6382327f6661fea6`,`type:3a699de3f0dd6802`]},"type:30d3d56f4ca38e22":{declaration:`export interface ChartRendererCapabilities {
  readonly canvas2d: boolean
  readonly webgl2: boolean
  readonly asynchronousGPUTiming: boolean
}`,relatedTypes:[]},"type:2c09cd09560658c0":{declaration:`export type ChartRGBA = readonly [
  red: number,
  green: number,
  blue: number,
  alpha: number
]`,relatedTypes:[]},"type:2909eadeb6622002":{declaration:`export interface ChartDefinitionDiagnostics {
  readonly resolvedAxes: number
  readonly resolvedLayers: number
  readonly resolvedDatums: number
}`,relatedTypes:[]},"type:89989668739f30da":{declaration:`export interface ChartModelDiagnostics {
  readonly normalizedLayers: number
  readonly normalizedDatums: number
  readonly reusedLayers: number
  readonly rebuiltLayers: number
  readonly repairedLayers: number
  readonly copiedValueBlocks: number
  readonly repairedIndexEntries: number
  readonly rebuiltIndexEntries: number
}`,relatedTypes:[],typeSummary:`{ normalizedLayers, normalizedDatums, reusedLayers, rebuiltLayers, repairedLayers, copiedValueBlocks, repairedIndexEntries, rebuiltIndexEntries }`},"type:2beb06cb72e047da":{declaration:`export interface ChartLayerSummary<ID extends StableID = StableID> {
  readonly id: ID
  readonly profile: ChartProfile
  readonly size: number
  readonly revisions: Readonly<{
    readonly identity: number
    readonly order: number
    readonly value: number
    readonly geometry: number
    readonly aggregate: number
    readonly style: number
  }>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c01d69f22ee76571`],typeSummary:`{ id, profile, size, revisions }`},"type:3588eb5590d32b60":{declaration:`export interface ChartViewTransform {
  readonly xScale: number
  readonly xOffset: number
  readonly yScale: number
  readonly yOffset: number
}`,relatedTypes:[]},"type:4bb30b2cd3b94a29":{declaration:`export interface ChartPlotInsets {
  readonly top: number
  readonly right: number
  readonly bottom: number
  readonly left: number
}`,relatedTypes:[]},"type:f5533e46bcc380e3":{declaration:`export type ChartBoundProviderPublicProps = VNodeProps &
  AllowedComponentProps &
  ComponentCustomProps`,relatedTypes:[]},"type:35a3343bd05be877":{declaration:`export type ChartRootPublicProps<ID extends StableID = StableID> =
  ChartRootProps<ID> &
    VNodeProps &
    AllowedComponentProps &
    ComponentCustomProps & {
      readonly 'onUpdate:modelValue'?: (value: ChartSelection<ID>) => unknown
      readonly 'onUpdate:activeDatum'?: (value: ID | null) => unknown
      readonly 'onUpdate:cursor'?: (value: ID | null) => unknown
      readonly 'onUpdate:view'?: (value: ChartViewState<ID> | null) => unknown
      readonly onCommand?: (command: ChartCommand<ID>) => unknown
    }`,relatedTypes:[`type:a807f85bc3d02e54`,`type:7c33c512758b5520`,`type:a206f89c320da679`,`type:fd29b2e7bf9b487c`,`type:3fa74029e5f5d2b0`],typeSummary:`ChartRootProps<ID> & VNodeProps & AllowedComponentProps & ComponentCustomProps & …`},"type:04100ea75ba6e0fd":{declaration:`export interface ChartAppearanceProps {
  readonly styles?: ChartStyles | undefined
  readonly series?: ChartSeries | undefined
  readonly animate?:
    | {
        readonly enter?:
          | boolean
          | {
              readonly delay?: number
            }
        readonly update?: boolean
        readonly leave?: boolean
        readonly threshold?: number
      }
    | undefined
  readonly grid?: ChartGrid | undefined
  readonly formatTick?: ChartTickFormatter | undefined
  readonly tooltip?: boolean | 'shared' | undefined
  readonly tooltipGroup?: ChartTooltipGroup | undefined
}`,relatedTypes:[`chart-styles`,`type:498b9a3b1c23c28f`,`type:a71c37345bed2a99`,`type:1684157262b37af5`,`chart-tooltip-group`],typeSummary:`{ styles?, series?, animate?, grid?, formatTick?, tooltip?, tooltipGroup? }`},"type:3f005d58b89b5084":{declaration:`export interface ChartRowsProps<
  Datum extends object,
  Kind extends keyof ChartMarkStyles = keyof ChartMarkStyles
> extends DataChartProps<Kind> {
  readonly data: readonly Datum[]
  readonly getId?: ((row: NoInfer<Datum>) => ChartID) | undefined
}`,relatedTypes:[`type:5d168420a4b498ad`,`type:82d5756d549071d3`,`type:696b3a94bf60f220`]},"type:9cde7eb7d6008fe4":{declaration:`type Changes<Row> = Exclude<
  Row,
  {
    role: 'subtotal' | 'total'
  }
>`,relatedTypes:[]},"type:889b5d451626b4f8":{declaration:`export interface ChartTreemapSpacing {
  /** Inset on every side of each rectangle, so siblings sit twice this apart. At most 6% of the rectangle. */
  readonly gap?: number
  /** Space at the top of a rectangle whose children are shown, such as for its label. See \`chartTreemapHeader\`. */
  readonly header?: number
  /** Inset between a shown parent's other edges and its children. At most 8% of the parent. */
  readonly padding?: number
}`,description:`Pixel spacing of treemap rectangles. Each value shrinks on small rectangles so no size turns negative.`,relatedTypes:[]},"type:ddcddbba6814cb90":{declaration:`export type ChartOwnErrorCode =
  | 'chart-accessor-invalid'
  | 'chart-aggregate-invalid'
  | 'chart-axis-ceiling-exceeded'
  | 'chart-axis-duplicate'
  | 'chart-axis-invalid'
  | 'chart-axis-missing'
  | 'chart-controller-disposed'
  | 'chart-controller-invalid'
  | 'chart-datum-ceiling-exceeded'
  | 'chart-datum-duplicate'
  | 'chart-datum-invalid'
  | 'chart-datum-missing'
  | 'chart-definition-invalid'
  | 'chart-domain-invalid'
  | 'chart-generation-exhausted'
  | 'chart-interaction-invalid'
  | 'chart-identity-missing'
  | 'chart-layer-ceiling-exceeded'
  | 'chart-layer-duplicate'
  | 'chart-layer-missing'
  | 'chart-layout-invalid'
  | 'chart-model-invalid'
  | 'chart-patch-ceiling-exceeded'
  | 'chart-patch-invalid'
  | 'chart-profile-invalid'
  | 'chart-publication-ceiling-exceeded'
  | 'chart-coordinate-invalid'
  | 'chart-coordinate-mismatch'
  | 'chart-projection-ceiling-exceeded'
  | 'chart-projection-invalid'
  | 'chart-query-invalid'
  | 'chart-scale-invalid'
  | 'chart-stale-generation'
  | 'chart-temporal-invalid'
  | 'chart-tick-ceiling-exceeded'
  | 'chart-view-invalid'
  | 'chart-view-transform-invalid'`,relatedTypes:[],typeSummary:`'chart-accessor-invalid' | 'chart-aggregate-invalid' | 'chart-axis-ceiling-exceeded' | 'chart-axis-duplicate' | …`},"type:1716919095c91846":{declaration:`export type CarouselScheduleHandler = () => void`,relatedTypes:[]},"type:fd0c381cb1dc4728":{declaration:`export type ComponentInstance<Component> = Component extends {
  new (...args: never[]): infer First
  new (...args: never[]): infer Second
}
  ? First | Second
  : Component extends abstract new (...args: never[]) => infer Instance
    ? Instance
    : never`,relatedTypes:[],typeSummary:`조건부 타입`},"type:4edc7600f1675c91":{declaration:`export type CascadeListPolicies<ID extends StableID = StableID> =
  CascadeChoicePolicies<ID>`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c4bda565c8726c89`]},"type:85454567632d1868":{declaration:`export interface ComboboxItem<ID extends StableID = StableID> {
  readonly id: ID
  readonly label: string
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:a4b12b69052e23d6":{declaration:`export interface ComboboxPolicies<ID extends StableID = StableID> {
  readonly matches?: (label: string, query: string, id: ID) => boolean
  /** Candidate participation, independent of whether a matching row is visible. */
  readonly eligible?: (id: ID) => boolean
  readonly boundary?: BoundaryPolicy
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:416c5c7a144db2e2`]},"type:2b1007d69ae74883":{declaration:`export interface ChartRange {
  readonly start: number
  readonly end: number
}`,relatedTypes:[]},"type:d112146e3641e52d":{declaration:`export interface ChartPointBatch extends ChartProjectionPart {
  readonly type: 'point'
  readonly positions: Float32Array
  readonly radii?: Float32Array
  readonly clip?: ChartPlotRect
  readonly identityIndices: Uint32Array
  readonly colors?: Uint8Array
  readonly representatives?: readonly ChartRepresentative[]
  readonly revision?: ChartBatchRevision
}`,relatedTypes:[`type:94f1abd10b657ebf`,`type:35b1465fb976bbcd`,`type:66812c5e432187ca`,`type:8f97810b7afa3a3c`],typeSummary:`{ type: 'point', positions, radii?, clip?, identityIndices, colors?, representatives?, revision? }`},"type:b4151886de34b72f":{declaration:`export interface ChartPolylineBatch extends ChartProjectionPart {
  readonly type: 'polyline'
  readonly hit?: 'segment' | 'radial'
  readonly positions: Float32Array
  readonly offsets: Uint32Array
  readonly draw?: ChartPolylineDraw
  readonly identityIndices: Uint32Array
  readonly colors?: Uint8Array
  readonly representatives?: readonly ChartRepresentative[]
  readonly revision?: ChartBatchRevision
}`,relatedTypes:[`type:94f1abd10b657ebf`,`type:df86be395526d850`,`type:66812c5e432187ca`,`type:8f97810b7afa3a3c`],typeSummary:`{ type: 'polyline', hit?: 'segment' | 'radial', positions, offsets, draw?, identityIndices, colors?, representatives?, … }`},"type:b58e8b7df6198737":{declaration:`export interface ChartRectangleBatch extends ChartProjectionPart {
  readonly type: 'rectangle'
  readonly hit?: 'exact' | 'category-x' | 'category-y'
  readonly rectangles: Float32Array
  readonly identityIndices: Uint32Array
  readonly colors?: Uint8Array
  readonly representatives?: readonly ChartRepresentative[]
  readonly revision?: ChartBatchRevision
}`,relatedTypes:[`type:94f1abd10b657ebf`,`type:66812c5e432187ca`,`type:8f97810b7afa3a3c`]},"type:144885251f1d3858":{declaration:`export interface ChartCellBatch extends ChartProjectionPart {
  readonly type: 'cell'
  readonly cells: Float32Array
  readonly identityIndices: Uint32Array
  readonly colors?: Uint8Array
  readonly representatives?: readonly ChartRepresentative[]
  readonly reduction?: 'density' | 'sum' | 'mean' | 'minimum' | 'maximum'
  readonly revision?: ChartBatchRevision
}`,relatedTypes:[`type:94f1abd10b657ebf`,`type:66812c5e432187ca`,`type:8f97810b7afa3a3c`]},"type:51943746ebe06f80":{declaration:`export interface ChartPolygonBatch extends ChartProjectionPart {
  readonly type: 'polygon'
  /** Fan triangles ordered center, first spoke, second spoke. */
  readonly hit?: 'radial'
  readonly positions: Float32Array
  readonly triangles: Uint32Array
  /** One source identity per triangle. */
  readonly identityIndices: Uint32Array
  readonly otherIdentityIndices?: Uint32Array
  /** Two projected source X coordinates per triangle for nearest-knot lookup. */
  readonly knotX?: Float32Array
  readonly opacity?: number
  readonly colors?: Uint8Array
  readonly representatives?: readonly ChartRepresentative[]
  readonly revision?: ChartBatchRevision
}`,relatedTypes:[`type:94f1abd10b657ebf`,`type:66812c5e432187ca`,`type:8f97810b7afa3a3c`],typeSummary:`{ type: 'polygon', hit?: 'radial', positions, triangles, identityIndices, otherIdentityIndices?, knotX?, opacity?, … }`},"type:9ab97b06f670e86a":{declaration:`export interface ChartArcBatch extends ChartProjectionPart {
  readonly type: 'arc'
  readonly hit?: 'outer-first'
  readonly arcs: Float32Array
  readonly identityIndices: Uint32Array
  readonly colors?: Uint8Array
  readonly representatives?: readonly ChartRepresentative[]
  readonly revision?: ChartBatchRevision
}`,relatedTypes:[`type:94f1abd10b657ebf`,`type:66812c5e432187ca`,`type:8f97810b7afa3a3c`]},"type:94f1abd10b657ebf":{declaration:`interface ChartProjectionPart {
  readonly layerIndex: number
  /** Stable drawing part within the layer, defaulting to zero. */
  readonly part?: number
}`,relatedTypes:[]},"type:65cbd58947701a6a":{declaration:`export type ChartDataGeometry =
  | ChartDataPointGeometry
  | ChartDataRectangleGeometry
  | ChartDataCellGeometry
  | ChartDataArcGeometry`,relatedTypes:[`type:5ddaaee3d0228b21`,`type:8876e7f6e6d55f3f`,`type:b34021428262a1c7`,`type:0803abbc7d4941c1`]},"type:66812c5e432187ca":{declaration:`export type ChartRepresentative<ID extends StableID = StableID> =
  ChartDatumRepresentative<ID> | ChartAggregateRepresentative`,relatedTypes:[`type:a807f85bc3d02e54`,`type:f3d28803f789ec8b`,`type:ac84f4016ce89832`]},"type:8f97810b7afa3a3c":{declaration:`export interface ChartBatchRevision {
  readonly identity: number
  readonly order: number
  readonly value: number
  readonly geometry: number
  readonly aggregate: number
  readonly style: number
  readonly level: number
}`,relatedTypes:[]},"type:35b1465fb976bbcd":{declaration:`export interface ChartPlotRect {
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
}`,relatedTypes:[]},"type:1d47f6a84f6fbc64":{declaration:`export interface CartesianSegmentDatum<ID extends StableID = StableID> {
  readonly id: ID
  readonly x1: number
  readonly y1: number
  readonly x2: number
  readonly y2: number
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:2d7dbd8a81165af6":{declaration:`export interface ChartCartesianCoordinateDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> {
  readonly kind: 'cartesian'
  readonly axes: readonly ChartAxisDefinition<Datum, ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:bac619cb4ffcd294`]},"type:bcea8a0745fc85e6":{declaration:`export interface ChartRadialCoordinateDefinition {
  readonly kind: 'radial'
}`,relatedTypes:[]},"type:b02da0a12ad9d553":{declaration:`export type ChartCartesianLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> =
  | ChartLineLayerDefinition<Datum, ID>
  | ChartScatterLayerDefinition<Datum, ID>
  | ChartBandLayerDefinition<Datum, ID>
  | ChartBarLayerDefinition<Datum, ID>
  | ChartIntervalLayerDefinition<Datum, ID>
  | ChartBoxLayerDefinition<Datum, ID>
  | ChartCandlestickLayerDefinition<Datum, ID>
  | ChartWaterfallLayerDefinition<Datum, ID>
  | ChartHeatmapLayerDefinition<Datum, ID>`,relatedTypes:[`type:a807f85bc3d02e54`,`type:e5ee160b7abd04ca`,`type:71f97540e95cfe7e`,`type:a0dbcabec29956dc`,`type:8e4c54773d71cd71`,`type:1f947f690816c2c7`,`type:f060823a8a611d9a`,`type:6f6daadbf57825bb`,`type:1c167a0fa6fc256b`,`type:1e3749c5d20865f8`],typeSummary:`ChartLineLayerDefinition<Datum, ID> | ChartScatterLayerDefinition<Datum, ID> | ChartBandLayerDefinition<Datum, ID> | ChartBarLayerDefinition<Datum, ID> | …`},"type:db73ce2d1a8fd6a0":{declaration:`export type ChartRadialLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> = ChartPieLayerDefinition<Datum, ID> | ChartDonutLayerDefinition<Datum, ID>`,relatedTypes:[`type:a807f85bc3d02e54`,`type:bd68bc0b01fce680`,`type:c83eaa88200f89c0`]},"type:2471ffc5e7af094e":{declaration:`export type ChartAxisDomain =
  | 'auto'
  | ChartAxisNumericDomain
  | ChartAxisTemporalDomain
  | ChartAxisCategoricalDomain`,relatedTypes:[`type:0517bb0949b00439`,`type:c13bc34c9ea71984`,`type:6a972f90f98ca60d`]},"type:7c33c512758b5520":{declaration:`export interface ChartRootProps<ID extends StableID = StableID> {
  readonly limits?: ChartLimits
  readonly modelValue?: ChartSelection<ID>
  readonly defaultModelValue?: ChartSelection<ID>
  readonly activeDatum?: ID | null
  readonly defaultActiveDatum?: ID | null
  readonly cursor?: ID | null
  readonly defaultCursor?: ID | null
  readonly view?: ChartViewState<ID> | null
  readonly defaultView?: ChartViewState<ID> | null
  readonly patch?: ChartPatch<ID> | null
  readonly dom?: Omit<
    DOMChartOptions<ID>,
    'root' | 'canvas' | 'controller' | 'navigation'
  >
  readonly onError?: (error: unknown) => void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c56b5ae7303dbd7c`,`type:a206f89c320da679`,`type:fd29b2e7bf9b487c`,`type:83373a4f54e31114`,`type:9a98b94e7104868b`],typeSummary:`{ limits?, modelValue?, defaultModelValue?, activeDatum?, defaultActiveDatum?, cursor?, defaultCursor?, view?, … }`},"type:c4bda565c8726c89":{declaration:`export interface CascadeChoicePolicies<ID extends StableID = StableID> {
  readonly eligible?: (id: ID) => boolean
  readonly selectable?: (id: ID, leaf: boolean) => boolean
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:2bc847f7a93a3b2e":{declaration:`export interface CollectionWindowState<ID extends StableID = StableID> {
  readonly revision: number
  readonly requestGeneration: number
  readonly start: number
  readonly size: number
  readonly total: number | null
  readonly pending: CollectionWindowRequest<ID> | null
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:d702cd247291dde0`]},"type:df86be395526d850":{declaration:`export interface ChartPolylineDraw {
  /** Screen segments packed as x1, y1, x2, y2. */
  readonly segments: Float32Array
  /** Two indices into the batch's source positions for each segment. */
  readonly endpoints: Uint32Array
  readonly colors?: Uint8Array
}`,relatedTypes:[]},"type:5ddaaee3d0228b21":{declaration:`export interface ChartDataPointGeometry {
  readonly type: 'point' | 'polyline'
  readonly positions: Float64Array
  readonly offsets?: Uint32Array
}`,relatedTypes:[]},"type:8876e7f6e6d55f3f":{declaration:`export interface ChartDataRectangleGeometry {
  readonly type: 'rectangle'
  readonly segments: Float64Array
}`,relatedTypes:[]},"type:b34021428262a1c7":{declaration:`export interface ChartDataCellGeometry {
  readonly type: 'cell'
  readonly bounds: Float64Array
}`,relatedTypes:[]},"type:0803abbc7d4941c1":{declaration:`export interface ChartDataArcGeometry {
  readonly type: 'arc'
  readonly arcs: Float64Array
}`,relatedTypes:[]},"type:f3d28803f789ec8b":{declaration:`export interface ChartDatumRepresentative<ID extends StableID = StableID> {
  readonly kind: 'datum'
  readonly id: ID
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:bac619cb4ffcd294":{declaration:`export interface ChartAxisDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> {
  readonly id: ID
  readonly orientation: ChartAxisOrientation
  readonly side?: ChartAxisSide
  readonly scale: ChartScaleKind
  readonly domain?: ChartAxisDomainInput
  readonly field?: string
  readonly getValue?: ChartAccessor<Datum, ChartAxisInputValue>
  readonly ticks?: number
  readonly label?: string
  readonly unit?: UnitID
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6fe7727478e853dc`,`type:28f89ca6b542ddd9`,`type:e186a7a62b1af0b8`,`type:aacfeb2d93dfdda7`,`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`,`type:0f21087d8121a715`],typeSummary:`{ id, orientation, side?, scale, domain?, field?, getValue?, ticks?, … }`},"type:e5ee160b7abd04ca":{declaration:`export interface ChartLineLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends Omit<ChartCartesianLayerDefinitionBase<Datum, ID>, 'getY'> {
  readonly kind: 'line'
  readonly missing?: 'break'
  readonly interpolation?: 'linear' | 'step-after'
  readonly getY?: ChartAccessor<Datum, ChartAxisInputValue | null>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:094c20b120a8ef8b`,`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]},"type:71f97540e95cfe7e":{declaration:`export interface ChartScatterLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends ChartCartesianLayerDefinitionBase<Datum, ID> {
  readonly kind: 'scatter'
  readonly projection?: 'raw' | 'density'
  readonly size?: ChartScatterSize<Datum>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:094c20b120a8ef8b`,`type:135347cd3d8b548d`]},"type:a0dbcabec29956dc":{declaration:`export interface ChartBandLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends Omit<ChartCartesianLayerDefinitionBase<Datum, ID>, 'getY'> {
  readonly kind: 'band'
  readonly getLower?: ChartAccessor<Datum, number | null>
  readonly getUpper?: ChartAccessor<Datum, number | null>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:094c20b120a8ef8b`,`type:c0e9a943d3d277d9`]},"type:8e4c54773d71cd71":{declaration:`export interface ChartBarLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends ChartCartesianLayerDefinitionBase<Datum, ID> {
  readonly kind: 'bar'
  readonly orientation?: 'vertical' | 'horizontal'
  readonly placement?: ChartBarPlacement
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:094c20b120a8ef8b`,`type:a2215b0bce1ae86b`]},"type:1f947f690816c2c7":{declaration:`export interface ChartIntervalLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends Omit<ChartCartesianLayerDefinitionBase<Datum, ID>, 'getX' | 'getY'> {
  readonly kind: 'interval'
  readonly getStart?: ChartAccessor<Datum, ChartTemporalValue>
  readonly getEnd?: ChartAccessor<Datum, ChartTemporalValue>
  readonly getLane?: ChartAccessor<Datum, ChartCategory>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:094c20b120a8ef8b`,`type:c0e9a943d3d277d9`,`type:55b40c60639a99ed`,`type:e19de866b2058d95`]},"type:f060823a8a611d9a":{declaration:`export interface ChartBoxLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends Omit<ChartCartesianLayerDefinitionBase<Datum, ID>, 'getY'> {
  readonly kind: 'box'
  readonly getSummary?: ChartAccessor<Datum, ChartBoxSummary>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:094c20b120a8ef8b`,`type:c0e9a943d3d277d9`,`type:c14f267a30034ec8`]},"type:6f6daadbf57825bb":{declaration:`export interface ChartCandlestickLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends Omit<ChartCartesianLayerDefinitionBase<Datum, ID>, 'getY'> {
  readonly kind: 'candlestick'
  readonly getOpen?: ChartAccessor<Datum, number>
  readonly getHigh?: ChartAccessor<Datum, number>
  readonly getLow?: ChartAccessor<Datum, number>
  readonly getClose?: ChartAccessor<Datum, number>
  /** Body width: \`ratio\` of the distance to the nearer neighbor candle (default 0.64), at most \`maximum\` pixels (default 14). */
  readonly body?: {
    readonly ratio?: number
    readonly maximum?: number
  }
}`,description:"One candle per datum on a continuous X axis, in increasing X order. Prices default to the\n`open`, `high`, `low` and `close` fields; open and close must lie between low and high.",relatedTypes:[`type:a807f85bc3d02e54`,`type:094c20b120a8ef8b`,`type:c0e9a943d3d277d9`],typeSummary:`{ kind: 'candlestick', getOpen?, getHigh?, getLow?, getClose?, body? }`},"type:1c167a0fa6fc256b":{declaration:`export interface ChartWaterfallLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends Omit<ChartCartesianLayerDefinitionBase<Datum, ID>, 'getX' | 'getY'> {
  readonly kind: 'waterfall'
  readonly openingValue: number
  readonly getCategory?: ChartAccessor<Datum, ChartCategory>
  readonly getRole?: ChartAccessor<Datum, ChartWaterfallRole>
  readonly getDelta?: ChartAccessor<Datum, number>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:094c20b120a8ef8b`,`type:c0e9a943d3d277d9`,`type:e19de866b2058d95`,`type:135811e35612a198`],typeSummary:`{ kind: 'waterfall', openingValue, getCategory?, getRole?, getDelta? }`},"type:1e3749c5d20865f8":{declaration:`export interface ChartHeatmapLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends ChartCartesianLayerDefinitionBase<Datum, ID> {
  readonly kind: 'heatmap'
  readonly getValue?: ChartAccessor<Datum, number>
  readonly valueField?: string
  readonly projection?:
    | 'raw'
    | {
        readonly kind: 'aggregate'
        readonly reduction: ChartHeatmapReduction
      }
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:094c20b120a8ef8b`,`type:c0e9a943d3d277d9`,`type:b1c842bd7ea8ea6b`],typeSummary:`{ kind: 'heatmap', getValue?, valueField?, projection? }`},"type:bd68bc0b01fce680":{declaration:`export interface ChartPieLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends ChartRadialLayerDefinitionBase<Datum, ID> {
  readonly kind: 'pie'
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:5ffc46bfb2a2426c`]},"type:c83eaa88200f89c0":{declaration:`export interface ChartDonutLayerDefinition<
  Datum = unknown,
  ID extends StableID = StableID
> extends ChartRadialLayerDefinitionBase<Datum, ID> {
  readonly kind: 'donut'
  readonly innerRadius?: number
  readonly outerRadius?: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:5ffc46bfb2a2426c`]},"type:0517bb0949b00439":{declaration:`export interface ChartAxisNumericDomain {
  readonly kind: 'numeric'
  readonly minimum: number
  readonly maximum: number
}`,relatedTypes:[]},"type:c13bc34c9ea71984":{declaration:`export interface ChartAxisTemporalDomain {
  readonly kind: 'temporal'
  readonly minimum: number
  readonly maximum: number
}`,relatedTypes:[]},"type:6a972f90f98ca60d":{declaration:`export interface ChartAxisCategoricalDomain {
  readonly kind: 'categorical'
  readonly values: readonly ChartCategory[]
}`,relatedTypes:[`type:e19de866b2058d95`]},"type:d702cd247291dde0":{declaration:`export interface CollectionWindowRequest<ID extends StableID = StableID> {
  readonly generation: number
  readonly direction: CollectionWindowDirection
  readonly anchor: ID | null
  readonly revision: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6e8a5f36a598d4b8`]},"type:094c20b120a8ef8b":{declaration:`interface ChartCartesianLayerDefinitionBase<
  Datum,
  ID extends StableID
> extends ChartLayerDefinitionBase<Datum, ID> {
  readonly xAxis: ID
  readonly yAxis: ID
  readonly getX?: ChartAccessor<Datum, ChartAxisInputValue>
  readonly getY?: ChartAccessor<Datum, ChartAxisInputValue>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:a3a72bfdb177d605`,`type:c0e9a943d3d277d9`,`type:8a03c1b571005ba3`]},"type:5ffc46bfb2a2426c":{declaration:`interface ChartRadialLayerDefinitionBase<
  Datum,
  ID extends StableID
> extends ChartLayerDefinitionBase<Datum, ID> {
  readonly getValue?: ChartAccessor<Datum, number>
  readonly valueField?: string
  readonly getLabel?: ChartAccessor<Datum, string>
  readonly labelField?: string
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:a3a72bfdb177d605`,`type:c0e9a943d3d277d9`]},"type:a3a72bfdb177d605":{declaration:`interface ChartLayerDefinitionBase<Datum, ID extends StableID> {
  readonly id: ID
  readonly data: readonly Datum[]
  readonly getId?: ChartAccessor<Datum, ID>
  readonly label?: string
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c0e9a943d3d277d9`]}}})))()}n();export{t as default};