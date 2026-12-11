import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={"sankey-chart":{members:[{name:`label`,type:`string`,required:!0,description:`보조 기술에 전달하는 차트 이름입니다.`,guideNote:{guide:`sankey-chart`,name:`label`}},{name:`styles`,type:`ChartStyles<"link" | "node"> | undefined`,description:"`node`와 `link`로 노드와 연결의 외형을 지정합니다. 개별 색은 `byId`에 노드나 연결 ID로 지정합니다.",relatedTypes:[`chart-styles`],guideNote:{guide:`sankey-chart`,name:`styles`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`플롯의 등장, 퇴장과 데이터 갱신에 Chart와 같은 애니메이션 설정을 사용합니다.`,guideNote:{guide:`sankey-chart`,name:`animate`,example:`sankey-chart-timeline`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`tooltip`,type:`boolean | undefined`,description:"기본 툴팁에 마크의 제목과 값을 표시합니다. `false`를 지정하면 숨깁니다.",guideNote:{guide:`sankey-chart`,name:`tooltip`,example:`chart#chart-tooltip`}},{name:`data`,type:`ChartFlowDefinition<StableID>`,required:!0,description:`노드가 속한 순서 있는 단계(stages)와 시작, 도착, 가중치를 가진 연결(links)을 전달합니다.`,relatedTypes:[`type:82e5973a0f2ef402`,`type:a807f85bc3d02e54`],guideNote:{guide:`sankey-chart`,name:`data`}},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<StableID>) => unknown`,relatedTypes:[`chart-tooltip-datum`,`type:a807f85bc3d02e54`],description:'가리키거나 포커스한 마크의 제목, 값과 계열을 받아 기본 툴팁 내용을 바꿉니다. `:tooltip="false"`이면 슬롯도 표시하지 않습니다.',guideNote:{guide:`sankey-chart`,name:`#tooltip`,example:`chart#chart-tooltip`}}],methods:[]},"scatter-chart":{members:[{name:`data`,type:`readonly Datum[]`,required:!0,description:`각 점의 X축과 Y축 값을 담은 관측값 배열입니다. 기본 필드는 x와 y입니다.`,guideNote:{guide:`scatter-chart`,name:`data`}},{name:`get-id`,type:`((row: NoInfer<Datum>) => ChartID) | undefined`,description:`행의 고유 키를 반환합니다. 생략하면 행의 id 또는 배열 인덱스를 사용합니다.`,relatedTypes:[`type:696b3a94bf60f220`],guideNote:{guide:`scatter-chart`,name:`get-id`}},{name:`label`,type:`string`,required:!0,description:`보조 기술에 전달하는 차트 이름입니다.`,guideNote:{guide:`scatter-chart`,name:`label`}},{name:`styles`,type:`ChartStyles<"point" | "cell"> | undefined`,description:"`point`에 점의 모양, 색, 반경을 지정합니다. `size`로 값의 크기를 연결하면 데이터가 반경을 정하고, 밀도 보기에서는 `cell`로 집계 표시의 외형을 바꿉니다.",relatedTypes:[`chart-styles`],guideNote:{guide:`scatter-chart`,name:`styles`,example:`chart#chart-mark-styles`}},{name:`animate`,type:`| {
      readonly enter?: boolean | { readonly delay?: number | undefined } | undefined
      readonly update?: boolean | undefined
      readonly leave?: boolean | undefined
      readonly threshold?: number | undefined
    }
  | undefined`,description:`플롯의 등장, 퇴장과 데이터 갱신에 Chart와 같은 애니메이션 설정을 사용합니다.`,guideNote:{guide:`scatter-chart`,name:`animate`,example:`scatter-chart-timeline`},typeSummary:`{ enter?, update?, leave?, threshold? } | undefined`},{name:`tooltip`,type:`boolean | undefined`,description:"기본 툴팁에 마크의 제목과 값을 표시합니다. `false`를 지정하면 숨깁니다.",guideNote:{guide:`scatter-chart`,name:`tooltip`,example:`chart#chart-tooltip`}},{name:`x`,type:`ChartFieldAxis<NoInfer<Datum>, ChartAxisInputValue | null | undefined> | undefined`,description:`필드, 스케일, 범위, 눈금과 단위 등 축의 표시 방식을 지정합니다.`,relatedTypes:[`type:e875ae18a7d1004c`,`type:8a03c1b571005ba3`],guideNote:{guide:`scatter-chart`,name:`x`}},{name:`y`,type:`ChartFieldAxis<NoInfer<Datum>, ChartAxisInputValue | null | undefined> | undefined`,description:`필드, 스케일, 범위, 눈금과 단위 등 축의 표시 방식을 지정합니다.`,relatedTypes:[`type:e875ae18a7d1004c`,`type:8a03c1b571005ba3`],guideNote:{guide:`scatter-chart`,name:`y`}},{name:`size`,type:`| {
      field: ChartValueField<NoInfer<Datum>>
      maximumRadius: number
      domainMaximum?: number | undefined
    }
  | undefined`,description:`점의 넓이를 정할 필드와 최대 반지름을 지정합니다.`,relatedTypes:[`type:2fca2342d5b27c23`],guideNote:{guide:`scatter-chart`,name:`size`,example:`chart-bubble`},typeSummary:`{ field, maximumRadius, domainMaximum? } | undefined`},{name:`density`,type:`boolean | undefined`,description:`가까운 점을 모아 밀도를 표시합니다.`,guideNote:{guide:`scatter-chart`,name:`density`,example:`chart-density`}},{name:`#tooltip`,type:`(datum: ChartTooltipDatum<StableID>) => unknown`,relatedTypes:[`chart-tooltip-datum`,`type:a807f85bc3d02e54`],description:'가리키거나 포커스한 마크의 제목, 값과 계열을 받아 기본 툴팁 내용을 바꿉니다. `:tooltip="false"`이면 슬롯도 표시하지 않습니다.',guideNote:{guide:`scatter-chart`,name:`#tooltip`,example:`chart#chart-tooltip`}}],methods:[]},"scroll-area":{members:[{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`viewport-id`,type:`string | undefined`,description:`스크롤 뷰포트의 DOM id를 지정합니다.`},{name:`axis`,type:`"horizontal" | "vertical" | "both" | undefined`,description:"스크롤할 방향을 `vertical`, `horizontal`, `both` 중에서 지정합니다.",guideNote:{guide:`scroll-area`,name:`axis`}},{name:`scrollbar`,type:`"native" | "hidden" | "thin" | undefined`,description:"스크롤바의 표시 방식을 `thin`, `native`, `hidden` 중에서 지정합니다.",guideNote:{guide:`scroll-area`,name:`scrollbar`}},{name:`fade`,type:`boolean | readonly ("left" | "right" | "bottom" | "top")[] | undefined`,description:`스크롤할 수 있는 쪽의 콘텐츠를 투명하게 표시합니다. 방향 배열로 효과를 적용할 가장자리를 제한합니다.`,guideNote:{guide:`scroll-area`,name:`fade`,default:`false`}},{name:`sticky`,type:`readonly (HTMLElement | null)[] | undefined`,description:`뷰포트 안에 있는 position: sticky 요소를 전달합니다. 고정 방향과 요소 크기를 읽어 페이드를 고정 영역 안쪽으로 옮깁니다.`,guideNote:{guide:`scroll-area`,name:`sticky`}},{name:`tabindex`,type:`number | undefined`,description:`스크롤 뷰포트의 키보드 <kbd>Tab</kbd> 순서를 지정합니다.`},{name:`#default`,type:`(state: ScrollAreaSlot) => unknown`,relatedTypes:[`type:9a40bfd55f8f4a78`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#header`,type:`(state: ScrollAreaSlot) => unknown`,relatedTypes:[`type:9a40bfd55f8f4a78`],description:`스크롤하는 동안 상단에 표시할 영역입니다. 슬롯 높이가 바뀌면 뷰포트와 페이드 위치를 갱신합니다.`,guideNote:{guide:`scroll-area`,name:`#header`}},{name:`#footer`,type:`(state: ScrollAreaSlot) => unknown`,relatedTypes:[`type:9a40bfd55f8f4a78`],description:`스크롤하는 동안 하단에 표시할 영역입니다. 슬롯 높이가 바뀌면 뷰포트와 페이드 위치를 갱신합니다.`,guideNote:{guide:`scroll-area`,name:`#footer`}},{name:`#controls`,type:`(state: ScrollAreaSlot) => unknown`,relatedTypes:[`type:9a40bfd55f8f4a78`],description:`뷰포트 ID, 스크롤 상태와 이동 메서드를 외부 조작 버튼에 연결합니다. 가로 좌표는 쓰기 방향과 관계없이 왼쪽에서 시작합니다.`,guideNote:{guide:`scroll-area`,name:`#controls`}},{name:`#fade`,type:`(
  state: Pick<
    {
      element: ComputedRef<HTMLElement | null>
      state: Readonly<
        Ref<
          {
            readonly x: number
            readonly y: number
            readonly width: number
            readonly height: number
            readonly scrollWidth: number
            readonly scrollHeight: number
            readonly distance: {
              readonly bottom: number
              readonly left: number
              readonly right: number
              readonly top: number
            }
            readonly atEdge: {
              readonly bottom: boolean
              readonly left: boolean
              readonly right: boolean
              readonly top: boolean
            }
          },
          {
            readonly x: number
            readonly y: number
            readonly width: number
            readonly height: number
            readonly scrollWidth: number
            readonly scrollHeight: number
            readonly distance: {
              readonly bottom: number
              readonly left: number
              readonly right: number
              readonly top: number
            }
            readonly atEdge: {
              readonly bottom: boolean
              readonly left: boolean
              readonly right: boolean
              readonly top: boolean
            }
          }
        >
      >
      isScrolling: Readonly<Ref<boolean, boolean>>
      refresh: () => ScrollState
      scrollTo: ({ left, top, behavior }: ScrollPosition) => void
      scrollBy: ({ left, top, behavior }: ScrollPosition) => void
      scrollToEdge: (
        edge: 'left' | 'right' | 'bottom' | 'top',
        behavior?: ScrollBehavior | undefined
      ) => void
      scrollToElement: (
        target: Element | null,
        { axis, align, behavior }?: ScrollToElementOptions | undefined
      ) => void
    },
    'refresh' | 'scrollTo' | 'scrollBy' | 'scrollToEdge' | 'scrollToElement'
  > & { viewportId: string; state: ScrollState; isScrolling: boolean } & {
    edge: 'left' | 'right' | 'bottom' | 'top'
    visible: boolean
  }
) => unknown`,relatedTypes:[`scroll-state`,`type:759245c04658bc04`,`scroll-to-element-options`],description:`가장자리별 효과를 조합합니다. edge로 어느 쪽인지, visible로 그 방향으로 더 스크롤할 수 있는지 확인합니다.`,guideNote:{guide:`scroll-area`,name:`#fade`},typeSummary:`(state: Pick<…> & { viewportId, state, isScrolling } & { edge: 'left' | 'right' | 'bottom' | 'top', visible }) => unknown`}],methods:[{name:`refresh`,type:`() => ScrollState`,relatedTypes:[`scroll-state`],description:`스크롤 위치와 뷰포트 크기, 경계 상태를 다시 읽습니다.`},{name:`scrollTo`,type:`({ left, top, behavior }: ScrollPosition) => void`,relatedTypes:[`type:759245c04658bc04`],description:`지정한 절대 좌표로 스크롤합니다. 모션 줄이기가 켜져 있으면 즉시 이동합니다.`,guideNote:{guide:`scroll-area`,name:`scrollTo`}},{name:`scrollBy`,type:`({ left, top, behavior }: ScrollPosition) => void`,relatedTypes:[`type:759245c04658bc04`],description:`현재 위치에서 지정한 거리만큼 스크롤합니다. 모션 줄이기가 켜져 있으면 즉시 이동합니다.`,guideNote:{guide:`scroll-area`,name:`scrollBy`}},{name:`scrollToEdge`,type:`(
  edge: 'left' | 'right' | 'bottom' | 'top',
  behavior?: ScrollBehavior | undefined
) => void`,description:`지정한 가장자리까지 스크롤합니다. 모션 줄이기가 켜져 있으면 즉시 이동합니다.`,guideNote:{guide:`scroll-area`,name:`scrollToEdge`}},{name:`scrollToElement`,type:`(
  target: Element | null,
  { axis, align, behavior }?: ScrollToElementOptions | undefined
) => void`,relatedTypes:[`scroll-to-element-options`],description:`스크롤 영역의 자식 요소를 가까운 가장자리 또는 중앙에 배치합니다. axis로 세로, 가로, 양축을 지정할 수 있습니다.`,guideNote:{guide:`scroll-area`,name:`scrollToElement`}}]},"scroll-area-controller":{declaration:`export type ScrollAreaController = ReturnType<typeof useScrollArea>`,type:`{
  element: ComputedRef<HTMLElement | null>
  state: Readonly<
    Ref<
      {
        readonly x: number
        readonly y: number
        readonly width: number
        readonly height: number
        readonly scrollWidth: number
        readonly scrollHeight: number
        readonly distance: {
          readonly bottom: number
          readonly left: number
          readonly right: number
          readonly top: number
        }
        readonly atEdge: {
          readonly bottom: boolean
          readonly left: boolean
          readonly right: boolean
          readonly top: boolean
        }
      },
      {
        readonly x: number
        readonly y: number
        readonly width: number
        readonly height: number
        readonly scrollWidth: number
        readonly scrollHeight: number
        readonly distance: {
          readonly bottom: number
          readonly left: number
          readonly right: number
          readonly top: number
        }
        readonly atEdge: {
          readonly bottom: boolean
          readonly left: boolean
          readonly right: boolean
          readonly top: boolean
        }
      }
    >
  >
  isScrolling: Readonly<Ref<boolean, boolean>>
  refresh: () => ScrollState
  scrollTo: ({ left, top, behavior }: ScrollPosition) => void
  scrollBy: ({ left, top, behavior }: ScrollPosition) => void
  scrollToEdge: (
    edge: 'left' | 'right' | 'bottom' | 'top',
    behavior?: ScrollBehavior | undefined
  ) => void
  scrollToElement: (
    target: Element | null,
    { axis, align, behavior }?: ScrollToElementOptions | undefined
  ) => void
}`,relatedTypes:[]},"scroll-area-options":{declaration:`export interface ScrollAreaOptions {
  content?: ScrollElement
}`,type:`ScrollAreaOptions`,relatedTypes:[`type:ef9c8bb75e44383b`]},"scroll-edge":{declaration:`export type ScrollEdge = (typeof scrollEdges)[number]`,type:`"left" | "right" | "bottom" | "top"`,relatedTypes:[]},"scroll-fade":{members:[{name:`state`,type:`ScrollState`,required:!0,description:`페이드 표시를 계산하는 데 사용할 스크롤 상태를 전달합니다.`,relatedTypes:[`scroll-state`]},{name:`viewport`,type:`HTMLElement | null | undefined`,description:`스크롤 크기와 위치를 기준으로 삼을 뷰포트 요소를 지정합니다.`},{name:`edges`,type:`readonly ("left" | "right" | "bottom" | "top")[] | undefined`,description:`페이드를 적용할 스크롤 영역의 가장자리를 지정합니다.`},{name:`sticky`,type:`readonly (HTMLElement | null)[] | undefined`,description:`페이드로부터 따로 처리할 고정 행이나 열의 요소를 지정합니다.`},{name:`#default`,type:`(props: {}) => any`,description:`스크롤 요소를 viewport에, useScrollArea 상태를 state에 전달합니다. edges로 페이드를 적용할 위치를 지정합니다.`}],methods:[]},"scroll-spy":{members:[{name:`root`,type:`HTMLElement | null | undefined`,description:`추적할 스크롤 요소를 전달합니다. 생략하면 문서 전체의 스크롤을 추적합니다.`,guideNote:{guide:`scroll-spy`,name:`root`}},{name:`content`,type:`HTMLElement | null | undefined`,description:`섹션을 담은 본문 요소를 전달합니다. 생략하면 root를, root도 없으면 문서 본문을 사용합니다.`,guideNote:{guide:`scroll-spy`,name:`content`}},{name:`selector`,type:`string | undefined`,description:`제목 대신 추적할 요소의 선택자를 전달합니다. 예를 들어 section[id]처럼 지정하며, levels와 함께 쓸 수 없습니다. 이름은 aria-label, aria-labelledby, 안의 첫 제목, 본문 텍스트 순으로 읽습니다.`,guideNote:{guide:`scroll-spy`,name:`selector`}},{name:`levels`,type:`readonly ScrollSpyHeadingLevel[] | undefined`,description:`추적할 제목 단계를 정합니다. 기본값은 h2와 h3입니다. 처음 연결할 때 한 번 읽습니다.`,relatedTypes:[`scroll-spy-heading-level`],guideNote:{guide:`scroll-spy`,name:`levels`}},{name:`offset`,type:`number | undefined`,description:`스크롤 영역 위쪽이 가려진 높이를 픽셀로 지정합니다. 생략하면 root의 scroll-padding-top을 사용합니다.`,guideNote:{guide:`scroll-spy`,name:`offset`}},{name:`track-hash`,type:`boolean | undefined`,description:`주소의 해시가 가리키는 섹션을 화면에 보이는 동안 활성 항목으로 유지합니다.`,guideNote:{guide:`scroll-spy`,name:`track-hash`}},{name:`@active-id-change`,eventName:`activeIdChange`,type:`(change: ScrollSpyActiveIdChange) => any`,description:`활성 섹션이 바뀌면 이전과 현재의 섹션 ID와 사유를 받습니다.`,relatedTypes:[`scroll-spy-active-id-change`]},{name:`#default`,type:`(state: {
  activeId: string | null
  headings: readonly ScrollSpyHeading[]
  refresh(): void
  markTarget(id: string): void
  scrollToSection(id: string, options?: ScrollToSectionOptions | undefined): boolean
}) => unknown`,relatedTypes:[`scroll-spy-heading`,`scroll-to-section-options`],description:`activeId, headings, scrollToSection을 받습니다. focus를 사용하려면 대상이 포커스 가능해야 합니다.`,guideNote:{guide:`scroll-spy`,name:`#default`},typeSummary:`(state: { activeId, headings, refresh(), markTarget(), scrollToSection() }) => unknown`}],methods:[]},"scroll-spy-active-id-change":{declaration:`export interface ScrollSpyActiveIdChange extends StateChange<
  string | null,
  'tracking' | 'target'
> {}`,type:`ScrollSpyActiveIdChange`,relatedTypes:[`state-change`]},"scroll-spy-heading":{declaration:`export interface ScrollSpyHeading {
  readonly id: string
  readonly label: string
  readonly level: ScrollSpyHeadingLevel
  readonly depth: number
}`,type:`ScrollSpyHeading`,relatedTypes:[`scroll-spy-heading-level`]},"scroll-spy-heading-level":{declaration:`export type ScrollSpyHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6`,type:`ScrollSpyHeadingLevel`,relatedTypes:[]},"scroll-spy-options":{declaration:`export interface ScrollSpyOptions {
  /** The scrolling element. The document scrolls when it is omitted; a ref waits while it is null. */
  root?: MaybeRefOrGetter<HTMLElement | null | undefined>
  /** The element that holds the sections. Defaults to the root, or to the document body. */
  content?: MaybeRefOrGetter<HTMLElement | null | undefined>
  /** Track the elements matching this selector, such as \`section[id]\`, instead of headings. Read once. */
  selector?: string
  /** Heading levels to track when there is no selector. Defaults to 2 and 3. Read once. */
  levels?: readonly ScrollSpyHeadingLevel[]
  /** Pixels covered at the top of the scrollport. Defaults to the root's \`scroll-padding-top\`. Read once. */
  offset?: number
  /** Hold the section named by the URL hash until it scrolls out of view. */
  trackHash?: MaybeRefOrGetter<boolean>
  onActiveIdChange?: (change: ScrollSpyActiveIdChange) => void
}`,type:`ScrollSpyOptions`,relatedTypes:[`scroll-spy-heading-level`,`scroll-spy-active-id-change`],typeSummary:`{ root?, content?, selector?, levels?, offset?, trackHash?, onActiveIdChange?() }`},"scroll-state":{declaration:`export interface ScrollState {
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
  readonly scrollWidth: number
  readonly scrollHeight: number
  readonly distance: Readonly<Record<ScrollEdge, number>>
  readonly atEdge: Readonly<Record<ScrollEdge, boolean>>
}`,type:`ScrollState`,relatedTypes:[`scroll-edge`],typeSummary:`{ x, y, width, height, scrollWidth, scrollHeight, distance, atEdge }`},"scroll-to-element-options":{declaration:`export interface ScrollToElementOptions {
  axis?: 'horizontal' | 'vertical' | 'both'
  align?: 'nearest' | 'center'
  behavior?: ScrollBehavior
}`,type:`ScrollToElementOptions`,relatedTypes:[]},"scroll-to-section-options":{declaration:`export interface ScrollToSectionOptions {
  behavior?: ScrollBehavior
  focus?: boolean
}`,type:`ScrollToSectionOptions`,relatedTypes:[]},select:{members:[{name:`model-value`,type:`string | null | undefined`,description:"현재 `value`를 받습니다. 지우면 `null`로 돌아갑니다.",guideNote:{guide:`select`,name:`v-model`,example:`select-example`}},{name:`default-value`,type:`string | null | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`default-open`,type:`boolean | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`text-value`,type:`((id: string) => string) | undefined`,description:`텍스트 기반 항목 탐색과 필터링에 사용할 값을 지정합니다.`},{name:`form-options`,type:`"all" | "selected" | undefined`,description:`선택값이 폼에 참여할 때 적용할 옵션을 지정합니다.`},{name:`rendered-items`,type:`readonly string[] | undefined`,description:`Declared mounted IDs; undefined preserves complete-list ARIA publication.`},{name:`typeahead-timeout-ms`,type:`number | undefined`,description:`연속으로 입력한 키를 한 검색어로 이어서 처리할 대기 시간을 밀리초로 지정합니다.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`clearable`,type:`boolean | undefined`,description:`값이 있는 편집 가능한 Select에 지우기 버튼을 표시합니다.`,guideNote:{guide:`select`,name:`clearable`,example:`select-example`,default:`false`}},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`},{name:`open`,type:`boolean | undefined`,description:`선택 목록의 열림 상태를 연결합니다.`,guideNote:{guide:`select`,name:`v-model:open`}},{name:`disabled`,type:`boolean | undefined`,description:`트리거를 비활성화합니다. 선택지가 빈 배열인 경우에도 비활성화됩니다.`,guideNote:{guide:`select`,name:`disabled`,example:`select-example`,default:`false`}},{name:`readonly`,type:`boolean | undefined`,description:`현재 선택을 확인할 수 있고 팝업은 닫힌 상태를 유지합니다.`,guideNote:{guide:`select`,name:`readonly`,example:`select-example`,default:`false`}},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`지정한 방향에 공간이 부족하면 반대쪽도 검토합니다. 이 옵션은 avoid-collisions의 뒤집기 설정을 덮어씁니다.`},{name:`shift`,type:`boolean | undefined`,description:`팝업을 열린 방향에 수직인 축에서 이동해 경계 안에 맞춥니다. 이 옵션은 avoid-collisions의 이동 설정을 덮어씁니다.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`id`,type:`string | undefined`,description:`컴포넌트 요소를 외부에서 참조할 때 사용할 id를 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`aria-label`,type:`string | undefined`,description:`컨트롤에 보조 기술이 읽을 접근성 이름을 지정합니다.`},{name:`aria-labelledby`,type:`string | undefined`,description:`컨트롤의 접근성 이름으로 읽을 요소의 id를 연결합니다.`},{name:`aria-describedby`,type:`string | undefined`,description:`컨트롤에 대한 추가 설명을 담은 요소의 id를 연결합니다.`},{name:`aria-invalid`,type:`Booleanish | "grammar" | "spelling" | undefined`,description:`현재 입력을 유효하지 않은 상태로 보조 기술에 알립니다.`},{name:`aria-errormessage`,type:`string | undefined`,description:`유효성 오류를 설명하는 메시지 요소의 id를 연결합니다.`},{name:`options`,type:`readonly SelectOption[]`,required:!0,description:`value와 label로 선택지를 구성합니다. disabled로 지정한 항목은 선택할 수 없습니다.`,relatedTypes:[`select-option`],guideNote:{guide:`select`,name:`options`,example:`select-example`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`variant`,type:`"outline" | "soft" | undefined`,description:`선택 버튼의 배경과 테두리 스타일입니다.`,guideNote:{guide:`select`,name:`variant`,example:`select-trigger-variant`}},{name:`content-width`,type:`"fit" | "trigger" | undefined`,description:`목록의 너비를 내용 또는 선택 버튼에 맞춥니다.`,guideNote:{guide:`select`,name:`content-width`,example:`select-content-width`}},{name:`portal`,type:`string | boolean | HTMLElement | undefined`,description:"`true`를 전달하면 기본 포털에 배치합니다. 선택자나 요소를 전달하면 그 대상으로 포털을 설정합니다.",guideNote:{guide:`select`,name:`portal`,example:`select-portal`}},{name:`placeholder`,type:`string | undefined`,description:`아직 항목을 선택하지 않았을 때 표시할 문구입니다.`,guideNote:{guide:`select`,name:`placeholder`,example:`select-example`,default:`선택`}},{name:`position`,type:`boolean | undefined`,description:`기준 요소에 맞춰 팝업 위치를 계산할지 지정합니다.`},{name:`eligible`,type:`((id: string) => boolean) | undefined`,description:`이동하거나 선택할 수 있는 후보를 제한하는 조건을 지정합니다.`},{name:`boundary`,type:`"wrap" | "stop" | undefined`,description:`키보드로 이동하다 가장자리에 도달했을 때 멈추거나 순환하는 방식을 지정합니다.`},{name:`max-scan`,type:`number | undefined`,description:`탐색 시 적합한 항목을 찾기 위해 검사할 최대 후보 수를 지정합니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => any`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@highlight`,eventName:`highlight`,type:`(value: string | null) => any`,description:"키보드나 포인터로 강조한 항목의 값을 전달합니다. 강조가 해제되면 `null`을 받습니다."},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: string | null) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`@update:open`,eventName:`update:open`,type:`(open: boolean) => any`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`#value`,type:`(state: {
  value: string | null
  option: SelectOption | undefined
}) => unknown`,relatedTypes:[`select-option`],description:`value와 option을 받아 현재 선택을 표시할 콘텐츠를 지정합니다.`,guideNote:{guide:`select`,name:`#value`,example:`select-value`}},{name:`#option-leading`,type:`(state: { option: SelectOption }) => unknown`,relatedTypes:[`select-option`],description:`option을 받아 목록 항목 이름 앞에 표시할 장식을 지정합니다.`,guideNote:{guide:`select`,name:`#option-leading`,example:`select-item-marker`}}],methods:[]},"select-option":{declaration:`export interface SelectOption extends SelectionOption {}`,type:`SelectOption`,relatedTypes:[`type:89c8fed6c8ea8e30`]},"sequence-reorder":{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`orientation`,type:`ReorderOrientation | undefined`,description:`항목이나 조작 영역의 가로 또는 세로 방향을 지정합니다.`,relatedTypes:[`type:9b607670dba54089`]},{name:`direction`,type:`"ltr" | "rtl" | undefined`,description:`Reading direction of a horizontal sequence; defaults to the host direction.`},{name:`items`,type:`readonly ID[]`,required:!0,description:`표시 순서대로 나열한 항목 id 배열입니다.`,guideNote:{guide:`reorder`,name:`v-model:items`}},{name:`multiple`,type:`boolean | undefined`,description:`선택한 항목을 현재 목록의 상대 순서대로 함께 이동합니다. <kbd>Shift+Space</kbd>를 누르거나 <kbd>Ctrl</kbd> 또는 <kbd>Command</kbd>를 누른 채 클릭해 선택을 바꿉니다.`,guideNote:{guide:`reorder`,name:`multiple`}},{name:`keyboard-mode`,type:`"preview" | "immediate" | undefined`,description:"`preview` 모드에서 이동 후보를 확인하고 확정하거나 취소할 수 있습니다.",guideNote:{guide:`reorder`,name:`keyboard-mode`}},{name:`get-source-i-ds`,type:`((primaryID: NoInfer<ID>) => readonly NoInfer<ID>[] | undefined) | undefined`,description:`이동 시작 시 기준 항목을 포함할 묶음의 ID를 직접 반환합니다.`,guideNote:{guide:`reorder`,name:`getSourceIDs`}},{name:`controlled`,type:`boolean | undefined`,description:`순서 변경 결과를 외부 상태에서 반영하는 제어 모드로 동작합니다.`},{name:`handle-only`,type:`boolean | undefined`,description:`포인터 드래그를 SequenceReorderHandle에서만 시작하도록 제한합니다.`,guideNote:{guide:`reorder`,name:`handle-only`}},{name:`role-description`,type:`string | undefined`,description:`순서를 변경할 수 있는 영역을 보조 기술에 설명할 텍스트를 지정합니다.`},{name:`semantics`,type:`"none" | "list" | undefined`,description:"`none` nests the reorder in a host that owns the roles, such as TabsList: the root and items render no role or\nlist ARIA and stay out of the Tab sequence, and keyboard moves keep focus on the handle. Pair it with `handleOnly`."},{name:`activation-distance`,type:`number | undefined`,description:`CSS pixels a press travels along the axis before a drag starts; until then a still press stays a native click.`},{name:`selected`,type:`readonly ID[] | undefined`,description:`이동할 항목의 ID를 배열로 관리합니다. 항목 슬롯의 selected와 toggleSelected를 체크박스에 연결할 수 있습니다.`,guideNote:{guide:`reorder`,name:`v-model:selected`}},{name:`@interaction-change`,eventName:`interactionChange`,type:`(change: ReorderInteractionChange<NoInfer<ID>>) => any`,description:`이동 조작의 상태나 미리보기 대상이 바뀌면 변경 종류, 새 상호작용 상태와 적용 여부를 받습니다.`,relatedTypes:[`reorder-interaction-change`]},{name:`@update:items`,eventName:`update:items`,type:`(items: readonly NoInfer<ID>[]) => any`,description:`새 순서대로 정렬된 항목을 전달합니다.`},{name:`@update:selected`,eventName:`update:selected`,type:`(value: readonly ID[]) => any`,description:`선택한 항목의 식별자 목록이 바뀌면 새 목록을 전달합니다.`},{name:`#default`,type:`(state: ReorderRootSlotProps<ID>) => unknown`,relatedTypes:[`type:f24ba1435c19f6e1`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"sequence-reorder-handle":{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`}],methods:[]},"sequence-reorder-item":{members:[{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`value`,type:`string`,required:!0,description:`순서 변경에서 이 항목을 식별하는 값을 지정합니다.`},{name:`#default`,type:`(state: ReorderItemSlotProps<string>) => VNodeChild`,relatedTypes:[`type:ad8c66384a7254ea`],description:`목록 항목을 표시합니다. disabled를 켜면 해당 항목의 드래그와 키보드 순서 변경이 잠깁니다.`}],methods:[]},"shared-overlay-controller":{declaration:`export interface SharedOverlayController<Value> {
  /** Whether the panel is open. */
  readonly open: Readonly<Ref<boolean>>
  /** The most recent target, retained while the panel closes. */
  readonly active: Readonly<Ref<SharedOverlayTarget<Value> | undefined>>
  /** The most recent target's element, ready to pass to a positioner. */
  readonly anchor: Readonly<Ref<HTMLElement | undefined>>
  /** Open the panel or switch its target while open. Returns false for an unavailable trigger. */
  activate(value: Value, element: HTMLElement): boolean
  /** Close the panel and keep its content available for the exit transition. */
  close(): void
  /** Close the panel and release its content and anchor. */
  reset(): void
  /** Move focus to the mounted panel or a chosen descendant when the panel becomes visible. */
  focusPanel(
    resolve: () => HTMLElement | null | undefined,
    target?: (panel: HTMLElement) => HTMLElement | null
  ): void
}`,type:`SharedOverlayController<Value>`,relatedTypes:[`shared-overlay-target`],typeSummary:`{ open, active, anchor, activate(), close(), reset(), focusPanel() }`},"shared-overlay-target":{declaration:`export interface SharedOverlayTarget<Value> {
  /** Content associated with the active trigger. */
  readonly value: Value
  /** Element used to position the overlay and restore focus. */
  readonly element: HTMLElement
}`,type:`SharedOverlayTarget<Value>`,relatedTypes:[]},"shared-popover":{members:[{name:`side`,type:`RectSide | undefined`,description:`Preferred side of the active trigger.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`Alignment along the active trigger's chosen side.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`side-offset`,type:`number | undefined`,description:`Distance from the active trigger in pixels.`},{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`#default`,type:`(state: { trigger(value: string): PopupTriggerBinding }) => unknown`,relatedTypes:[`type:4721eda10e5555ec`],description:`Bind trigger(value) to each trigger with a unique value.`},{name:`#content`,type:`(state: { value: string; close(): void }) => unknown`,description:`Content for the active trigger value.`}],methods:[]},"shared-tooltip":{members:[{name:`side`,type:`RectSide | undefined`,description:`Preferred side of the active trigger.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`Alignment along the active trigger's chosen side.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`side-offset`,type:`number | undefined`,description:`Distance from the active trigger in pixels.`},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`open-delay`,type:`number | undefined`,description:`Pointer hover delay before the group opens, in milliseconds.`},{name:`close-delay`,type:`number | undefined`,description:`Grace period for crossing between triggers and content, in milliseconds.`},{name:`#default`,type:`(state: { trigger(value: string): PopupTriggerBinding }) => unknown`,relatedTypes:[`type:4721eda10e5555ec`],description:`Bind trigger(value) to each trigger with a unique value.`},{name:`#content`,type:`(state: { value: string; close(): void }) => unknown`,description:`Content for the active trigger value.`}],methods:[]},sheet:{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:"`sm`, `md`, `lg` 중 하나로 시트의 너비를 지정합니다.",guideNote:{guide:`sheet`,name:`size`}},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`block`,type:`boolean | undefined`,description:`지정한 너비 대신 가용 너비를 채웁니다. 상단과 하단 시트는 화면 너비를 채우며 내용은 안전 영역 안에 배치합니다.`,guideNote:{guide:`sheet`,name:`block`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`anchor`,type:`HTMLElement | null | undefined`,description:`Positioned roots prefer this element over a rendered Anchor or Trigger.`},{name:`side`,type:`"left" | "right" | "bottom" | "top" | undefined`,description:"시트가 표시될 화면 가장자리입니다. 기본값은 `bottom`입니다. 상단과 하단 시트는 너비를 지정하지 않으면 화면 너비를 채웁니다.",guideNote:{guide:`sheet`,name:`side`}},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`open`,type:`boolean | undefined | undefined`,description:`시트가 열린 상태를 외부에 연결합니다.`,guideNote:{guide:`sheet`,name:`v-model:open`}},{name:`default-open`,type:`boolean | undefined | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`close-on-interact-outside`,type:`boolean | undefined`,description:`팝업 바깥을 조작하면 팝업을 닫습니다.`},{name:`close-on-escape`,type:`boolean | undefined`,description:`<kbd>Escape</kbd>를 누르면 팝업을 닫습니다.`},{name:`modal`,type:`boolean | undefined`,description:`팝업이 열려 있는 동안 바깥 영역의 조작을 제한하는 모달 모드를 켭니다.`},{name:`described-by`,type:`string | null | undefined`,description:`Omit for the compound Description ID; null removes optional description association.`},{name:`initial-focus`,type:`HTMLElement | undefined`,description:`팝업이 열릴 때 먼저 포커스를 받을 요소를 지정합니다.`},{name:`auto-focus`,type:`boolean | undefined`,description:`팝업이 열릴 때 내부로 포커스를 자동으로 옮길지 지정합니다.`},{name:`restore-focus`,type:`boolean | undefined`,description:`팝업이 닫힐 때 이전 포커스로 돌아갈지 지정합니다.`},{name:`restore-focus-target`,type:`HTMLElement | null | undefined`,description:`Explicit initiating element; null uses the ordinary Trigger fallback.`},{name:`trap-focus`,type:`boolean | undefined`,description:`팝업이 열려 있는 동안 <kbd>Tab</kbd> 이동을 내부에 가둡니다.`},{name:`interact-outside-exclusions`,type:`readonly HTMLElement[] | undefined`,description:`팝업 바깥에 있어도 닫기 조건에서 제외할 요소를 지정합니다.`},{name:`presentation`,type:`"inline" | "overlay" | undefined | "overlay" | undefined`,description:`패널을 오버레이로 열지 본문 안에 배치할지 지정합니다.`},{name:`swipe-to-dismiss`,type:`boolean | undefined`,description:`시트를 화면 가장자리 쪽으로 끌어 닫습니다. 기본 구성에서 이 속성을 지정하면 손잡이가 표시됩니다.`,guideNote:{guide:`sheet`,name:`swipe-to-dismiss`}},{name:`swipe-threshold`,type:`number | undefined`,description:`패널을 밀어 닫는 동작을 확정하기 위한 거리 기준을 지정합니다.`},{name:`swipe-velocity-threshold`,type:`number | undefined`,description:`패널을 밀어 닫는 동작을 확정하기 위한 속도 기준을 지정합니다.`},{name:`title`,type:`string | undefined`,description:`팝업 제목에 표시할 텍스트를 지정합니다.`},{name:`description`,type:`string | undefined`,description:`사용자가 컨트롤이나 팝업의 목적을 이해할 수 있도록 추가 설명을 제공합니다.`},{name:`trigger-label`,type:`string | undefined`,description:`팝업을 여는 트리거의 접근성 이름을 지정합니다.`},{name:`trigger-icon`,type:`Component | undefined`,description:`기본 열기 버튼의 텍스트 앞에 표시할 아이콘입니다.`,guideNote:{guide:`sheet`,name:`trigger-icon`,example:`basic-example`}},{name:`panel-class`,type:`string | undefined`,description:`시트 패널에 CSS 클래스를 적용합니다.`,guideNote:{guide:`sheet`,name:`panel-class`}},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => void`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@after-close`,eventName:`afterClose`,type:`() => void`,description:`팝업을 닫는 절차가 완료되면 호출됩니다.`},{name:`@interact-outside`,eventName:`interactOutside`,type:`InteractOutsideHandler`,description:`팝업 바깥에서 일어난 상호작용을 전달합니다.`,relatedTypes:[`type:b8131dbdc40e6e52`]},{name:`@update:open`,eventName:`update:open`,type:`(open: boolean) => void`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`controller`,type:`undefined | OverlayController<Input, Data>`,description:`열기와 닫기, 열기 전 준비 상태를 외부에서 제어할 컨트롤러를 연결합니다.`,relatedTypes:[`overlay-controller`]},{name:`#default`,type:`(
  state: PopupRootSlotProps & ({ close(): Promise<void> } & PanelReady<Data>)
) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`,`type:e190f2f5a493da06`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trigger`,type:`(
  state: PopupRootSlotProps & ({ close(): Promise<void> } & PanelReady<Data>)
) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`,`type:e190f2f5a493da06`],description:`팝업을 열거나 실행할 트리거를 직접 구성합니다.`},{name:`#body`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:"시트 본문을 구성합니다. 슬롯에서 `close`로 시트를 닫을 수 있습니다.",guideNote:{guide:`sheet`,name:`#body`}},{name:`#actions`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:`시트 하단에 적용이나 확인 버튼을 배치합니다.`,guideNote:{guide:`sheet`,name:`#actions`}},{name:`#footer-leading`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:`푸터의 시작 쪽에 보조 정보나 동작을 배치합니다.`},{name:`#feedback`,type:`(state: OverlayFeedbackState) => VNodeChild`,relatedTypes:[`overlay-feedback-state`],description:`동작의 진행 결과나 오류 안내를 표시합니다.`}],methods:[{name:`requestClose`,type:`() => void`,description:`컴포넌트의 닫기 절차를 거쳐 팝업을 닫도록 요청합니다.`}]},"sheet-close":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`열린 콘텐츠를 닫습니다.`}],methods:[]},"sheet-content":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`시트 본문을 직접 구성할 때 크기를 지정합니다.`,guideNote:{guide:`sheet`,name:`Content size`,example:`sheet-scroll`}},{name:`block`,type:`boolean | undefined`,description:`시트 본문을 직접 구성할 때 가용 너비를 채웁니다.`,guideNote:{guide:`sheet`,name:`Content block`,example:`sheet-width`}},{name:`#default`,type:`() => unknown`,description:`트리거 또는 현재 값에 연결된 콘텐츠를 담습니다.`},{name:`#actions`,type:`() => unknown`,description:`콘텐츠에 연결할 동작 버튼을 배치합니다.`}],methods:[]},"sheet-description":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`콘텐츠의 목적이나 추가 설명을 연결합니다.`}],methods:[]},"sheet-handle":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`시트를 화면 가장자리 쪽으로 끌어 닫는 조작 영역입니다.`}],methods:[]},"sheet-overlay":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`열린 창 뒤에서 배경과 활성 영역을 구분합니다.`}],methods:[]},"sheet-portal":{members:[{name:`to`,type:`HostPortalTarget | undefined`,description:`콘텐츠를 렌더링할 포털 대상을 지정합니다.`,relatedTypes:[`type:2de0414f434ca250`]},{name:`disabled`,type:`boolean | undefined`,description:`포털 이동을 끄고 현재 위치에 콘텐츠를 렌더링합니다.`},{name:`defer`,type:`boolean | undefined`,description:`같은 렌더링 주기에서 포털 대상이 준비된 뒤 콘텐츠를 옮깁니다.`}],methods:[]},"sheet-title":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`콘텐츠의 제목을 표시하고 접근성 이름으로 연결합니다.`}],methods:[]},"sheet-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`컨트롤을 실행하거나 콘텐츠를 여는 버튼입니다.`}],methods:[]},"shortcut-options":{declaration:`export interface ShortcutOptions {
  handler(event: KeyboardEvent): void
  enabled?: MaybeRefOrGetter<boolean>
  /** By default, focused inputs and editable content keep their usual keys. */
  allowInEditable?: boolean
  /** A matched shortcut prevents the browser default unless this is false. */
  preventDefault?: boolean
  /** By default, holding the key does not repeat the action. */
  repeat?: boolean
}`,type:`ShortcutOptions`,relatedTypes:[],typeSummary:`{ handler(), enabled?, allowInEditable?, preventDefault?, repeat? }`},shortcuts:{declaration:`export type Shortcuts = Readonly<
  Record<
    string,
    ShortcutOptions | ShortcutOptions['handler'] | false | null | undefined
  >
>`,type:`Readonly<
  Record<
    string,
    false | ShortcutOptions | ((event: KeyboardEvent) => void) | null | undefined
  >
>`,relatedTypes:[`shortcut-options`]},"shortcuts-options":{declaration:`export interface ShortcutsOptions {
  /** Listen on the document by default. A target ref limits shortcuts to its element and descendants. */
  target?: MaybeRefOrGetter<ShortcutTarget | null | undefined>
  /** Override Primary, which defaults to Meta on Apple platforms and Ctrl elsewhere. */
  primaryModifier?: MaybeRefOrGetter<PrimaryModifier | undefined>
  /** When false, pause all shortcuts in this registration without canceling the key event. */
  enabled?: MaybeRefOrGetter<boolean>
}`,type:`ShortcutsOptions`,relatedTypes:[`type:ba21aef2335f1331`,`type:f2feb506f94b3f32`]},slider:{members:[{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`slider`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`string | number | undefined`,description:`현재 슬라이더의 값을 연결합니다.`,guideNote:{guide:`slider`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 표시하고 값 변경을 막습니다.`,guideNote:{guide:`slider`,name:`readonly`}},{name:`default-value`,type:`string | number | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`orientation`,type:`"horizontal" | "vertical" | undefined`,description:`가로와 세로 중 트랙의 방향을 지정합니다.`,guideNote:{guide:`slider`,name:`orientation`}},{name:`step`,type:`string | number | undefined`,description:`한 단계에서 값이 바뀌는 간격입니다.`,guideNote:{guide:`slider`,name:`step`}},{name:`role`,type:`"separator" | "slider" | undefined`,description:`슬라이더가 보조 기술에 노출할 역할을 지정합니다.`},{name:`direction`,type:`"ltr" | "rtl" | undefined`,description:"가로 트랙에서 값이 커지는 방향을 지정합니다. `rtl`에서는 값이 오른쪽에서 왼쪽으로 커집니다.",guideNote:{guide:`slider`,name:`direction`}},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`max`,type:`string | number | undefined`,description:`슬라이더 트랙의 최댓값입니다.`,guideNote:{guide:`slider`,name:`max`}},{name:`format-value`,type:`((value: string) => string) | undefined`,description:`스크린 리더가 현재 값을 읽을 때 사용할 문구를 지정합니다.`,guideNote:{guide:`slider`,name:`format-value`}},{name:`min`,type:`string | number | undefined`,description:`슬라이더 트랙의 최솟값입니다.`,guideNote:{guide:`slider`,name:`min`}},{name:`page-step`,type:`number | undefined`,description:`키보드 <kbd>Page Up</kbd> 또는 <kbd>Page Down</kbd>을 한 번 누를 때 값을 변경할 크기를 지정합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:"트랙과 손잡이의 크기를 `sm`, `md`, `lg` 중에서 선택합니다.",guideNote:{guide:`slider`,name:`size`,default:`md`}},{name:`#default`,type:`(props: SliderSlotProps) => VNodeChild`,relatedTypes:[`type:611e1d47ff555e52`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"spin-button":{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`id`,type:`string | undefined`,description:`컴포넌트 요소를 외부에서 참조할 때 사용할 id를 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`spin-button`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`layout`,type:`"field" | "stepper" | undefined`,description:"`field`를 지정하면 증감 버튼을 입력 오른쪽에 세로로 배치합니다.",guideNote:{guide:`spin-button`,name:`layout`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`string | number | undefined`,description:`증감 버튼과 입력이 공유하는 값입니다.`,guideNote:{guide:`spin-button`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`spin-button`,name:`readonly`}},{name:`default-value`,type:`string | number | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`step`,type:`string | number | undefined`,description:`한 번의 증가 또는 감소에 적용하는 값입니다.`,guideNote:{guide:`spin-button`,name:`step`}},{name:`unit`,type:`string | undefined`,description:`입력값 옆에 표시할 단위입니다.`,guideNote:{guide:`spin-button`,name:`unit`}},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`draft`,type:`string | null | undefined`,description:`편집 중인 문자열을 외부 상태와 연결합니다.`},{name:`default-draft`,type:`string | null | undefined`,description:`편집 문자열을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`@update:draft`,eventName:`update:draft`,type:`(_value: string | null) => any`,description:`편집 중인 문자열이 바뀌면 새 값을 전달합니다.`},{name:`placeholder`,type:`string | undefined`,description:`입력 중 초안이 비었을 때 표시합니다.`,guideNote:{guide:`spin-button`,name:`placeholder`,example:`spin-button-draft`}},{name:`max`,type:`string | number`,required:!0,description:`값이 올라갈 수 있는 상한입니다.`,guideNote:{guide:`spin-button`,name:`max`}},{name:`min`,type:`string | number`,required:!0,description:`값이 내려갈 수 있는 하한입니다.`,guideNote:{guide:`spin-button`,name:`min`}},{name:`page-step`,type:`number | undefined`,description:`<kbd>Page Up</kbd>과 <kbd>Page Down</kbd>에서 적용할 증감량입니다.`,guideNote:{guide:`spin-button`,name:`page-step`}},{name:`page`,type:`number | undefined`,description:`<kbd>Page Up</kbd> 또는 <kbd>Page Down</kbd>으로 값을 조작할 때 적용할 변경 폭을 지정합니다.`},{name:`parse`,type:`((text: string) => string | null) | undefined`,description:`편집 중인 문자열을 확정할 숫자 값으로 해석합니다.`},{name:`#default`,type:`(props: SpinButtonSlotProps) => VNodeChild`,relatedTypes:[`type:9b659c361c25bacd`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},spinner:{members:[{name:`label`,type:`string | undefined`,description:`작업 설명을 지정하면 상태로 노출됩니다. 텍스트 옆 장식으로 사용하는 경우 생략할 수 있습니다.`,guideNote:{guide:`spinner`,name:`label`,example:`spinner-status`}},{name:`variant`,type:`"spoke" | "wave" | "arc" | undefined`,description:"`spoke`, `wave`, `arc` 중 표시 형태를 고릅니다.",guideNote:{guide:`spinner`,name:`variant`,example:`spinner-example`,default:`spoke`}}],methods:[]},"start-async-work":{signature:{code:`declare function startAsyncWork<Input, Result>({
  work,
  input,
  signal
}: StartAsyncWorkOptions<Input, Result>): AsyncRun<Awaited<Result>>`},relatedTypes:[`start-async-work-options`,`async-run`]},"start-async-work-options":{declaration:`export interface StartAsyncWorkOptions<Input, Result> {
  readonly work: AsyncWork<Input, Result>
  readonly input: Input
  readonly signal?: AbortSignal
}`,type:`StartAsyncWorkOptions<Input, Result>`,relatedTypes:[`async-work`]},"state-change":{declaration:`export interface StateChange<State, Reason extends string = string> {
  readonly previous: State
  readonly current: State
  readonly reason: Reason
}`,type:`StateChange<State, Reason>`,description:"Opus가 소유한 상태가 바뀔 때 `<상태>Change` 이벤트로 전달하는 이전 값, 현재 값과 사유입니다.",relatedTypes:[]},"status-bar":{members:[{name:`#leading`,type:`() => VNodeChild`,description:`현재 문서 정보나 진행 상태 등 먼저 읽는 항목을 배치합니다.`,guideNote:{guide:`status-bar`,name:`#leading`,example:`StatusBarText`}},{name:`#trailing`,type:`() => VNodeChild`,description:`배율 조절처럼 보기와 관련된 조작이나 보조 항목을 배치합니다.`,guideNote:{guide:`status-bar`,name:`#trailing`,example:`status-bar-zoom`}}],methods:[]},"status-bar-button":{members:[{name:`icon`,type:`Component | undefined`,description:`텍스트와 함께 표시할 아이콘을 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`action`,type:`ActionBinding | undefined`,description:`명령을 연결하면 실행 가능 여부와 처리 상태가 버튼에 반영됩니다.`,relatedTypes:[`action-binding`],guideNote:{guide:`status-bar`,name:`action`,example:`StatusBarButton`}},{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`@click`,eventName:`click`,type:`(event: MouseEvent) => any`,description:`버튼을 누르면 MouseEvent를 받습니다.`,guideNote:{guide:`status-bar`,name:`@click`,example:`StatusBarButton`}},{name:`#default`,type:`() => VNodeChild`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"status-bar-progress":{members:[{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`value`,type:`number | null`,required:!0,description:"현재 진행량입니다. `null`이면 미확정 상태로 표시합니다.",guideNote:{guide:`status-bar`,name:`value`,example:`StatusBarProgress`}},{name:`max`,type:`number | undefined`,description:`전체 항목 수처럼 완료 기준이 되는 값을 지정합니다.`,guideNote:{guide:`status-bar`,name:`max`,example:`StatusBarProgress`}}],methods:[]},"status-bar-text":{members:[{name:`text`,type:`string`,required:!0,description:`화면에 보여주는 값입니다. label로 보조 기술에 값의 문맥을 전달할 수 있습니다.`,guideNote:{guide:`status-bar`,name:`text`,example:`StatusBarText`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`icon`,type:`Component | undefined`,description:`텍스트와 함께 표시할 아이콘을 지정합니다.`},{name:`tone`,type:`"neutral" | "success" | "warning" | "danger" | undefined`,description:`동작이나 메시지에 사용할 의미 색상을 지정합니다.`}],methods:[]},"status-bar-toggle":{members:[{name:`label`,type:`string`,required:!0,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`icon`,type:`Component | undefined`,description:`텍스트와 함께 표시할 아이콘을 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`model-value`,type:`boolean | undefined`,description:`불리언 값으로 눌림 상태를 연결합니다.`,guideNote:{guide:`status-bar`,name:`v-model`,example:`StatusBarToggle`}},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: boolean | undefined) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},stepper:{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`string | Component | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`},{name:`model-value`,type:`string | undefined`,description:`현재 단계의 식별자입니다.`,guideNote:{guide:`stepper`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`default-value`,type:`string | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`orientation`,type:`"horizontal" | "vertical" | undefined`,description:`항목이나 조작 영역의 가로 또는 세로 방향을 지정합니다.`},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`@activate`,eventName:`activate`,type:`(_value: string) => any`,description:`항목을 활성화할 때 해당 조작에 대한 정보를 전달합니다.`},{name:`items`,type:`readonly (string | TabbedItem)[]`,required:!0,description:`단계의 value, label, description과 disabled를 지정합니다. icon은 단계 이름 옆에 표시합니다.`,relatedTypes:[`type:8669a72f182b7d82`],guideNote:{guide:`stepper`,name:`items`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`#panel`,type:`(state: { item: TabbedItem }) => VNodeChild`,relatedTypes:[`type:8669a72f182b7d82`],description:`현재 단계의 item으로 설명 영역을 직접 구성합니다.`,guideNote:{guide:`stepper`,name:`#panel`}},{name:`#next-label`,type:`(state: Pick<StepperActionSlotProps, "targetValue">) => VNodeChild`,relatedTypes:[`type:5e31cca2205d768a`],description:`다음 단계의 targetValue를 받아 이동 버튼의 문구를 지정합니다.`,guideNote:{guide:`stepper`,name:`#next-label`}}],methods:[]},"style-binding":{declaration:`export type StyleBinding = {
  class?: string
  style?: CSSProperties
} & Partial<Record<\`data-\${string}\`, string>>`,type:`StyleBinding`,relatedTypes:[]},"style-color-pairs":{type:`{
  readonly button: {
    readonly solid: readonly [
      readonly ['color-on-accent', 'color-accent'],
      readonly ['color-on-accent', 'color-accent-hover'],
      readonly ['color-on-accent', 'color-accent-active']
    ]
    readonly outline: readonly [
      readonly ['color-text', 'color-surface'],
      readonly ['color-text', 'color-surface-hover'],
      readonly ['color-text', 'color-surface-active']
    ]
    readonly soft: readonly [
      readonly ['color-accent', 'color-accent-soft'],
      readonly ['color-accent', 'color-selected-hover'],
      readonly ['color-accent', 'color-selected-active']
    ]
  }
  readonly field: {
    readonly text: readonly [
      readonly ['color-text', 'color-surface'],
      readonly ['color-placeholder', 'color-surface']
    ]
    readonly focus: readonly [readonly ['color-focus', 'color-surface']]
  }
  readonly 'choice-row': {
    readonly text: readonly [
      readonly ['color-text', 'color-surface'],
      readonly ['color-text', 'color-surface-hover'],
      readonly ['color-accent', 'color-selected']
    ]
  }
  readonly 'overlay-surface': {
    readonly text: readonly [
      readonly ['color-text', 'color-surface'],
      readonly ['color-text-muted', 'color-surface']
    ]
  }
}`,relatedTypes:[],typeSummary:`{ button, field, 'choice-row', 'overlay-surface' }`},"style-role":{declaration:`export type StyleRole = keyof typeof styleRoles`,type:`'button' | 'field' | 'selection-panel' | 'choice-row' | 'overlay-surface'`,relatedTypes:[]},"style-roles":{type:`{
  readonly button: {
    readonly root: {
      readonly class: 'opus-button'
      readonly manages: readonly [
        'background',
        'color',
        'border',
        'border-radius',
        'box-shadow',
        'opacity',
        'outline',
        'outline-offset',
        'padding',
        'font',
        'font-size',
        'font-family',
        'font-weight',
        'line-height',
        'height',
        'min-height',
        'min-block-size',
        'transition',
        'cursor'
      ]
    }
    readonly content: {
      readonly class: 'opus-button__content'
      readonly manages: readonly ['opacity', 'transform', 'align-items', 'gap']
    }
    readonly icon: {
      readonly class: 'opus-button__icon'
      readonly manages: readonly [
        'color',
        'width',
        'height',
        'inline-size',
        'block-size'
      ]
    }
    readonly spinner: {
      readonly class: 'opus-button__spinner'
      readonly manages: readonly ['inset', 'position', 'pointer-events']
    }
  }
  readonly field: {
    readonly root: {
      readonly class: 'opus-field-control'
      readonly manages: readonly [
        'background',
        'color',
        'border',
        'border-radius',
        'box-shadow',
        'opacity',
        'outline',
        'outline-offset',
        'padding',
        'font',
        'font-size',
        'font-family',
        'font-weight',
        'line-height',
        'height',
        'min-height',
        'min-block-size',
        'transition',
        'cursor'
      ]
    }
    readonly editor: {
      readonly class: 'opus-temporal-input'
      readonly manages: readonly [
        'background',
        'color',
        'border',
        'border-radius',
        'box-shadow',
        'opacity',
        'outline',
        'outline-offset',
        'padding',
        'font',
        'font-size',
        'font-family',
        'font-weight',
        'line-height',
        'height',
        'min-height',
        'min-block-size',
        'transition',
        'cursor'
      ]
    }
  }
  readonly 'selection-panel': {
    readonly root: {
      readonly class: 'opus-select-content'
      readonly manages: readonly [
        'background',
        'color',
        'border',
        'border-radius',
        'box-shadow',
        'opacity',
        'padding',
        'max-width',
        'max-height'
      ]
    }
    readonly viewport: {
      readonly class: 'opus-select-content__viewport opus-scrollbar'
      readonly manages: readonly ['overflow', 'max-block-size', 'gap']
    }
  }
  readonly 'choice-row': {
    readonly root: {
      readonly class: 'opus-select-item'
      readonly manages: readonly [
        'background',
        'color',
        'border',
        'border-radius',
        'box-shadow',
        'opacity',
        'outline',
        'outline-offset',
        'padding',
        'font',
        'font-size',
        'font-family',
        'font-weight',
        'line-height',
        'height',
        'min-height',
        'min-block-size',
        'transition',
        'cursor'
      ]
    }
    readonly leading: {
      readonly class: 'opus-select-item__leading'
      readonly manages: readonly ['color', 'inline-size']
    }
    readonly copy: {
      readonly class: 'opus-select-item__copy'
      readonly manages: readonly ['display', 'gap']
    }
    readonly label: {
      readonly class: 'opus-select-item__label'
      readonly manages: readonly ['font', 'color']
    }
    readonly description: {
      readonly class: 'opus-select-item__description'
      readonly manages: readonly ['color', 'font-size']
    }
    readonly indicator: {
      readonly class: 'opus-select-item__indicator'
      readonly manages: readonly ['color', 'opacity', 'visibility']
    }
  }
  readonly 'overlay-surface': {
    readonly root: {
      readonly class: ''
      readonly manages: readonly [
        'background',
        'color',
        'border',
        'border-radius',
        'box-shadow',
        'opacity'
      ]
    }
  }
}`,relatedTypes:[],typeSummary:`{ button, field, 'selection-panel', 'choice-row', 'overlay-surface' }`},"style-role-slot":{declaration:`export type StyleRoleSlot<Role extends StyleRole> =
  keyof (typeof styleRoles)[Role] & string`,type:`StyleRoleSlot<Role>`,relatedTypes:[`style-role`]},"style-role-target":{declaration:`export type StyleRoleTarget = {
  [Role in StyleRole]: {
    readonly role: Role
    readonly slot: StyleRoleSlot<Role>
  }
}[StyleRole]`,type:`StyleRoleTarget`,relatedTypes:[`style-role`,`style-role-slot`]},"style-state":{declaration:`export interface StyleState {
  readonly pending?: boolean
  readonly disabled?: boolean
  readonly readonly?: boolean
  readonly invalid?: boolean
  readonly selected?: boolean
  readonly highlighted?: boolean
  readonly open?: boolean
}`,type:`StyleState`,relatedTypes:[]},"style-token":{declaration:`export type StyleToken<Kind extends StyleTokenKind> = {
  [Key in StyleTokenName]: Definitions[Key][0] extends Kind
    ? StyleTokens[Key]['reference']
    : never
}[StyleTokenName]`,type:`StyleToken<Kind>`,relatedTypes:[`style-token-kind`,`style-token-name`,`type:5795e16e648c7914`,`type:98b88ca38f69888d`]},"style-token-kind":{declaration:`export type StyleTokenKind = Definitions[StyleTokenName][0]`,type:`| 'number'
  | 'length'
  | 'filter'
  | 'time'
  | 'color'
  | 'font'
  | 'shadow'
  | 'image'
  | 'easing'`,relatedTypes:[`type:5795e16e648c7914`,`style-token-name`]},"style-token-name":{declaration:`export type StyleTokenName = keyof Definitions`,type:`| 'font-sans'
  | 'font-mono'
  | 'font-size-caption'
  | 'font-size-metadata'
  | 'font-size-body-sm'
  | 'font-size-body'
  | 'font-size-lg'
  | 'line-height-body'
  | 'color-accent'
  | 'color-accent-hover'
  | 'color-accent-active'
  | 'color-accent-soft'
  | 'color-on-accent'
  | 'color-text'
  | 'color-text-muted'
  | 'color-placeholder'
  | 'color-disabled'
  | 'color-surface'
  | 'color-surface-muted'
  | 'color-surface-floating'
  | 'floating-surface-filter'
  | 'color-surface-readonly'
  | 'color-surface-hover'
  | 'color-surface-active'
  | 'color-hover-shade'
  | 'color-press-shade'
  | 'color-selected'
  | 'color-selected-hover'
  | 'color-selected-active'
  | 'color-border'
  | 'color-border-hover'
  | 'color-border-strong'
  | 'scrollbar-thumb'
  | 'scrollbar-track'
  | 'scrollbar-size'
  | 'color-divider'
  | 'color-focus'
  | 'color-success'
  | 'color-warning'
  | 'color-danger'
  | 'focus-ring-width'
  | 'focus-ring-offset'
  | 'focus-ring'
  | 'focus-ring-danger'
  | 'shadow-elevated'
  | 'layer-floating'
  | 'radius-2xs'
  | 'radius-xs'
  | 'radius-sm'
  | 'radius-md'
  | 'radius-lg'
  | 'radius-full'
  | 'panel-radius'
  | 'control-height'
  | 'control-height-small'
  | 'control-height-large'
  | 'control-radius'
  | 'control-padding-inline'
  | 'space-2xs'
  | 'space-xs'
  | 'space-sm'
  | 'space-md'
  | 'space-lg'
  | 'space-xl'
  | 'space-2xl'
  | 'space-3xl'
  | 'frame-border-width'
  | 'frame-padding'
  | 'tree-leaf-marker'
  | 'motion-fast'
  | 'motion-standard'
  | 'ease-out'
  | 'color-chart-series-2'
  | 'color-chart-series-3'
  | 'color-chart-series-4'
  | 'color-chart-series-5'
  | 'color-chart-series-6'
  | 'color-chart-rise'
  | 'color-meter-secondary'
  | 'color-meter-tertiary'
  | 'color-media-overlay'
  | 'color-on-media-overlay'`,relatedTypes:[`type:5795e16e648c7914`]},"style-tokens":{type:`StyleTokens`,relatedTypes:[`type:98b88ca38f69888d`]},"svg-to-data-url":{signature:{code:`declare function svgToDataUrl(svg: string): string`},description:`SVG 마크업을 이미지의 src에 사용할 수 있는 데이터 URL로 변환합니다.`,relatedTypes:[]},switch:{members:[{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`icon`,type:`Component | undefined`,description:`스위치 라벨 앞에 아이콘을 표시합니다.`,guideNote:{guide:`switch`,name:`icon`,example:`switch-icon`}},{name:`description`,type:`string | undefined`,description:`사용자가 컨트롤이나 팝업의 목적을 이해할 수 있도록 추가 설명을 제공합니다.`},{name:`variant`,type:`"outline" | "plain" | "card" | undefined`,description:"모든 스타일에서 네모난 트랙과 손잡이를 사용합니다. `outline`은 테두리와 손잡이 색으로 상태를 구분하고, `card`는 라벨과 설명까지 하나의 카드로 묶습니다.",guideNote:{guide:`switch`,name:`variant`,example:`switch-card`,default:`plain`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`트랙과 손잡이 크기를 함께 변경합니다.`,guideNote:{guide:`switch`,name:`size`,example:`switch-example`,default:`md`}},{name:`model-value`,type:`boolean | undefined`,description:"켜짐과 꺼짐을 `true`와 `false`로 연결합니다.",guideNote:{guide:`switch`,name:`v-model`,example:`usage`}},{name:`default-value`,type:`boolean | undefined`,description:`v-model을 생략한 스위치의 최초 켜짐 상태입니다.`,guideNote:{guide:`switch`,name:`default-value`,example:`switch-default`,default:`false`}},{name:`disabled`,type:`boolean | undefined`,description:`조작과 <kbd>Tab</kbd> 포커스를 비활성화합니다.`,guideNote:{guide:`switch`,name:`disabled`,example:`switch-example`,default:`false`}},{name:`readonly`,type:`boolean | undefined`,description:`현재 상태를 읽을 수 있고 클릭과 <kbd>Space</kbd>로 전환되지 않습니다.`,guideNote:{guide:`switch`,name:`readonly`,example:`switch-example`,default:`false`}},{name:`value`,type:`string | undefined`,description:`스위치가 켜져 있을 때 폼에 제출할 값을 지정합니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: boolean) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`#label`,type:`(state: SwitchSlotProps) => unknown`,relatedTypes:[`type:5836c91eb4199f78`],description:`기본 레이블을 대신할 이름이나 콘텐츠를 렌더링합니다.`},{name:`#thumb`,type:`(state: SwitchSlotProps) => unknown`,relatedTypes:[`type:5836c91eb4199f78`],description:`checked를 읽어 손잡이 안의 표시를 바꿉니다.`,guideNote:{guide:`switch`,name:`#thumb`,example:`switch-thumb`}}],methods:[]},"type:a807f85bc3d02e54":{declaration:`export type StableID = string | number`,relatedTypes:[]},"type:fb742623fe4d1f35":{declaration:`type StyleOptions<Kind extends ChartDataKind, Series extends ChartID = ChartID> = {
  readonly styles?: ChartStyles<ChartStyleKinds[Kind], Series>
}`,relatedTypes:[`chart-data-kind`,`type:696b3a94bf60f220`,`chart-styles`,`type:722d83675f657f6b`]},"type:391d8e75fb655ae9":{declaration:`type StructuredKind = ScalarDataKind | 'hierarchy' | 'sankey' | 'radar'`,relatedTypes:[`type:568b3dc1729ec34f`]},"type:568b3dc1729ec34f":{declaration:`type ScalarDataKind = 'candlestick' | 'histogram'`,relatedTypes:[]},"type:2fbaa7e235772fc8":{declaration:`type ScoresFor<ID extends ChartID> = ChartRadarSeries & {
  readonly values: readonly (ChartRadarSeries['values'][number] & {
    readonly spokeID: ID
  })[]
}`,relatedTypes:[`type:696b3a94bf60f220`,`type:d74ceff2418e7ad8`]},"type:1592ea811932b1d8":{declaration:`type SeriesKey<Kind extends ChartDataKind, Row extends object> = Kind extends
  'bar' | 'line' | 'combo'
  ? ChartValueField<Row>
  : ChartID`,relatedTypes:[`chart-data-kind`,`type:2fca2342d5b27c23`,`type:696b3a94bf60f220`]},"type:9f2d67de564e472e":{declaration:`type Slide = {
  id: string
  title: string
  description?: string
}`,relatedTypes:[]},"type:67c0ffd83e08bb3a":{declaration:`type Section = {
  value: string
  label: string
  description?: string
  disabled?: boolean
  icon?: Component
}`,relatedTypes:[]},"type:cf4337478b28377d":{declaration:`export interface SectileError<Code extends string = CoreErrorCode> {
  readonly class: ErrorClass
  readonly code: Code
  readonly message: string
  readonly details?: Readonly<Record<string, unknown>>
}`,relatedTypes:[`type:8d008efdafedd382`,`type:97221ad639eeb96b`]},"type:c0db6d008b71e922":{declaration:`export interface State<ID extends StableID = StableID> {
  readonly validation: Validation
  readonly submission: Submission
  readonly touched: boolean
  readonly dirty: boolean
  readonly valid: boolean
  readonly fields: readonly Field<ID>[]
  readonly issues: readonly Issue<ID>[]
  readonly allIssues: readonly Issue<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6c1f21e8058b5e5b`,`type:df3e4a92b03b86f8`,`type:2a7cfbe81fb3e9a5`,`type:f78522851d4a0de7`],typeSummary:`{ validation, submission, touched, dirty, valid, fields, issues, allIssues }`},"type:ba21aef2335f1331":{declaration:`type ShortcutTarget = HTMLElement | Document | Window`,relatedTypes:[]},"type:0ba06d561d8a7281":{declaration:`export interface SelectMessages {
  /** Select trigger without a value or placeholder. */
  readonly placeholder: string
  /** Description of a read-only select trigger. */
  readonly readonly: string
  /** Combobox input without a placeholder. */
  readonly searchPlaceholder: string
  /** Combobox suggestions without a match. */
  readonly empty: string
}`,relatedTypes:[],typeSummary:`{ placeholder, readonly, searchPlaceholder, empty }`},"type:4ed38741c383c5fb":{declaration:`export interface SelectionMessages {
  /** Title of the source list without a \`sourceLabel\`. */
  readonly availableItems: string
  /** Title of the target list without a \`targetLabel\`. */
  readonly selectedItems: string
  /** Name of the move buttons between the two lists. */
  readonly moveBetweenLists: string
  readonly moveSelectedRight: string
  readonly moveSelectedLeft: string
  readonly moveAllRight: string
  readonly moveAllLeft: string
  /** An empty list. */
  readonly noItems: string
}`,description:`Built-in text of the transfer lists.`,relatedTypes:[],typeSummary:`{ availableItems, selectedItems, moveBetweenLists, moveSelectedRight, moveSelectedLeft, moveAllRight, moveAllLeft, noItems }`},"type:5e31cca2205d768a":{declaration:`type StepperActionSlotProps = {
  readonly targetValue: string | null
}`,relatedTypes:[]},"type:e1917c573052bdcc":{declaration:`export interface SequenceReorderState<ID extends StableID = StableID> {
  readonly ids: readonly ID[]
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:9a40bfd55f8f4a78":{declaration:`type ScrollAreaSlot = Pick<
  ScrollAreaController,
  'scrollTo' | 'scrollBy' | 'scrollToEdge' | 'scrollToElement' | 'refresh'
> & {
  viewportId: string
  state: ScrollState
  isScrolling: boolean
}`,relatedTypes:[`scroll-area-controller`,`scroll-state`]},"type:759245c04658bc04":{declaration:`export interface ScrollPosition {
  left?: number | undefined
  top?: number | undefined
  behavior?: ScrollBehavior | undefined
}`,relatedTypes:[]},"type:ef9c8bb75e44383b":{declaration:`type ScrollElement = MaybeRefOrGetter<HTMLElement | null | undefined>`,relatedTypes:[]},"type:eb5175f2f133d50d":{declaration:`export type ScrollSpyErrorCode =
  | 'dom.scroll-spy-invalid'
  | 'dom.scroll-spy-unavailable'
  | 'dom.scroll-spy-disposed'
  | 'dom.scroll-spy-reentrant'`,relatedTypes:[]},"type:89c8fed6c8ea8e30":{declaration:`export interface SelectionOption {
  /** Unique, non-empty value within the control. */
  value: string
  label: string
  icon?: Component
  description?: string
  disabled?: boolean
}`,relatedTypes:[]},"type:5836c91eb4199f78":{declaration:`export interface SwitchSlotProps {
  readonly checked: boolean
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[]},"type:611e1d47ff555e52":{declaration:`export interface SliderSlotProps {
  readonly value: string
  readonly percentage: number
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[]},"type:492981278fa161a8":{declaration:`type SourceColumns = Pick<TabularSourceOptions, 'columns' | 'headers'>`,relatedTypes:[`tabular-source-options`]},"type:a836dba4ac7d5f8f":{declaration:`export type SourceResolver = (
  request: TabularRequest,
  context: {
    readonly signal: AbortSignal
  }
) => TabularViewResponse | Promise<TabularViewResponse>`,relatedTypes:[`type:66b05d5b1f74657e`,`type:94d223cf9778b570`]},"type:22851f264777d4a7":{declaration:`export type StandardQuantityUnitSystem = 'metric' | 'imperial' | 'all'`,relatedTypes:[]},"type:9b659c361c25bacd":{declaration:`export interface SpinButtonSlotProps {
  readonly value: string
  readonly draft: string | null
  readonly text: string
  readonly disabled: boolean
  readonly: boolean
}`,relatedTypes:[]},"type:98b88ca38f69888d":{declaration:`type StyleTokens = {
  readonly [Key in StyleTokenName]: Readonly<{
    kind: Definitions[Key][0]
    defaultValue: Definitions[Key][1]
    theme: Definitions[Key][2]
    variable: \`--opus-\${Key}\`
    reference: \`var(--opus-\${Key})\`
  }>
}`,relatedTypes:[`style-token-name`,`type:5795e16e648c7914`]},"type:c2c035ef0303ec3e":{declaration:`type StyleAxes<Slots extends Targets> = Record<
  string,
  Record<
    string,
    Partial<{
      [Slot in keyof Slots]: SlotSettings<Slots[Slot]>
    }>
  >
>`,relatedTypes:[`type:03fc32bba566672e`,`type:76e43be2eb873c6a`]},"type:8ace82916d3415cf":{declaration:`type StyleStates<Slots> = {
  [Slot in keyof Slots]?: SlotState<Slots[Slot]>
}`,relatedTypes:[`type:776e3941cc7360f6`]},"type:241b22bec7380bde":{declaration:`export interface SpatialLayoutState<ID extends StableID = StableID> {
  readonly [spatialLayoutStateBrand]: true
  readonly domain: Sequence<ID>
  readonly items: VirtualIndexedView<SpatialItem<ID>>
  readonly maxItems: number
  readonly generation: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:2680f080e8126207`,`type:42c25e0dd5e0a792`,`type:c1546adffbaf524e`],typeSummary:`{ domain, items, maxItems, generation }`},"type:aab9717318b495fd":{declaration:`type Series<Row> = {
  readonly series: readonly ChartFieldSeries<Row>[]
}`,relatedTypes:[`type:41ea32f0ad4dfa6f`]},"type:470b8e9ec173fce0":{declaration:`export interface StandardSchemaV1<Input = unknown, Output = Input> {
  readonly '~standard': StandardSchemaV1.Props<Input, Output>
}`,description:`스키마 라이브러리가 검증 함수와 입출력 타입을 전달하는 Standard Schema 계약입니다.`,relatedTypes:[`type:2b8b1400ae8a1ab0`]},"type:8a5b121b2e8685d3":{declaration:`export interface SubmissionFailure {
  readonly message: string
}`,relatedTypes:[]},"type:df3e4a92b03b86f8":{declaration:`export type Submission =
  | {
      readonly generation: number
      readonly status: Exclude<SubmissionStatus, 'failed'>
      readonly count: number
      readonly failure: null
    }
  | {
      readonly generation: number
      readonly status: 'failed'
      readonly count: number
      readonly failure: SubmissionFailure | null
    }`,relatedTypes:[`type:072711f44cb8da4c`,`type:8a5b121b2e8685d3`],typeSummary:`{ generation, status, count, failure: null } | { generation, status: 'failed', count, failure }`},"type:b7db56aef20dd9ae":{declaration:`export type Segment = string | number`,relatedTypes:[]},"type:9d7df0b855f1c2f8":{declaration:`export interface SequenceReorderConnection<
  ID extends StableID = StableID
> extends ReorderInteractionConnection<ID, SequenceReorderState<ID>> {
  getSnapshot(): RevisionSnapshot<SequenceReorderState<ID>>
  syncOrder(ids: readonly ID[]): Result<RevisionSnapshot<SequenceReorderState<ID>>>
  setItemAttributes(element: HTMLElement, id: ID): void
  removeItem(element: HTMLElement): void
  handleEvent(event: SequenceReorderEvent<ID>): boolean
  disconnect(): void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:68f77ab35e3cbf7f`,`type:e1917c573052bdcc`,`type:884b64a1fb0a6785`,`type:d92f39c85a24b151`,`type:1bad30981905cd0d`],typeSummary:`{ getSnapshot(), syncOrder(), setItemAttributes(), removeItem(), handleEvent(), disconnect() }`},"type:6a67e6f5bbfae7e7":{declaration:`export interface SourceReturn<Resolver extends SourceResolver = SourceResolver> {
  readonly status: Readonly<ShallowRef<SourceStatus>>
  readonly error: Readonly<ShallowRef<unknown | null>>
  reload(): void
  cancel(): void
  replaceResolver(resolver: Resolver): void
  dispose(): void
}`,relatedTypes:[`type:a836dba4ac7d5f8f`,`type:a93ee1b3f7259cca`]},"type:8250be7c3117e24a":{declaration:`type SlotTarget =
  | (StyleRoleTarget & {
      readonly local?: never
    })
  | {
      readonly local: true
      readonly role?: never
      readonly slot?: never
    }`,relatedTypes:[`style-role-target`]},"type:76e43be2eb873c6a":{declaration:`type SlotSettings<Target extends SlotTarget> = Target extends {
  local: true
}
  ? {
      readonly css?: LocalStyle
    }
  : Target extends {
        role: infer Role extends StyleRole
        slot: 'root'
      }
    ? RoleSettings[Role]
    : never`,relatedTypes:[`type:8250be7c3117e24a`,`type:0515ae4906c74076`,`style-role`,`type:e84db6424ce10810`],typeSummary:`조건부 타입`},"type:776e3941cc7360f6":{declaration:`type SlotState<Target> = Target extends {
  role: infer Role extends StyleRole
  slot: 'root'
}
  ? (typeof statesByRole)[Role][number] extends never
    ? never
    : Pick<StyleState, (typeof statesByRole)[Role][number]>
  : never`,relatedTypes:[`style-role`,`style-state`]},"type:2680f080e8126207":{declaration:`export interface Sequence<ID extends StableID = StableID> {
  readonly size: number
  readonly ids: readonly ID[]
  readonly maxItems: number
  readonly maxIDCodeUnits: number
  at(index: number): ID | null
  indexOf(id: ID): number | null
  contains(id: ID): boolean
  compare(left: ID, right: ID): -1 | 0 | 1 | null
  project(predicate: SequenceProjectionPredicate<ID>): Sequence<ID>
  move(
    current: ID,
    direction: Direction,
    boundary?: BoundaryPolicy,
    options?: ScanOptions<ID>
  ): MoveResult<ID>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:0127f506e4777764`,`type:e848dc467ac0f383`,`type:416c5c7a144db2e2`,`type:f0064093aab94903`,`type:c8f016470b093c62`],typeSummary:`{ size, ids, maxItems, maxIDCodeUnits, at(), indexOf(), contains(), compare(), … }`},"type:5eba9013031be7bf":{declaration:`export interface Size {
  readonly width: number
  readonly height: number
}`,relatedTypes:[]},"type:c1546adffbaf524e":{declaration:`export interface SpatialItem<ID extends StableID = StableID> {
  readonly id: ID
  readonly rect: VirtualRect
  readonly zIndex?: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:e50848138b9bf81f`]},"type:6d8c4e773ebc4922":{declaration:`export interface SpatialPlacement<
  ID extends StableID = StableID
> extends VirtualPlacement<ID> {
  readonly zIndex: number
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:2974762c761ee499`]},"type:4b929310326f7eb9":{declaration:`export type SequencePatch<ID extends StableID = StableID> =
  | {
      readonly type: 'splice'
      readonly index: number
      readonly deleteCount: number
      readonly inserted: readonly ID[]
    }
  | {
      readonly type: 'move'
      readonly from: number
      readonly to: number
      readonly count: number
    }`,relatedTypes:[`type:a807f85bc3d02e54`],typeSummary:`{ type: 'splice', index, deleteCount, inserted } | { type: 'move', from, to, count }`},"type:60378fd0d0fd8ee3":{declaration:`export interface ScaleProps {
  step?: number | undefined
  majorEvery?: number | undefined
  unit?: string | undefined
  label?: string | undefined
  formatLabel?: ((value: number) => string) | undefined
}`,relatedTypes:[]},"type:072711f44cb8da4c":{declaration:`export type SubmissionStatus = 'idle' | 'submitting' | 'succeeded' | 'failed'`,relatedTypes:[]},"type:1bad30981905cd0d":{declaration:`export type SequenceReorderEvent<ID extends StableID = StableID> =
  | {
      readonly type: 'move-before'
      readonly id: ID
      readonly targetID: ID
    }
  | {
      readonly type: 'move-after'
      readonly id: ID
      readonly targetID: ID
    }
  | {
      readonly type: 'move-to-start'
      readonly id: ID
    }
  | {
      readonly type: 'move-to-end'
      readonly id: ID
    }
  | {
      readonly type: 'move-items'
      readonly ids: readonly ID[]
      readonly beforeID: ID | null
    }`,relatedTypes:[`type:a807f85bc3d02e54`],typeSummary:`{ type: 'move-before', id, targetID } | { type: 'move-after', id, targetID } | { type: 'move-to-start', id } | { type: 'move-to-end', id } | …`},"type:34bac9fa3750389a":{declaration:`export interface SemanticController<
  State,
  Event,
  Command,
  ControlledValues extends TabularControlledValues = TabularControlledValues
> {
  getSnapshot(): State
  dispatch(
    event: Event,
    expectedRevision?: number
  ): TabularResult<{
    readonly snapshot: State
    readonly commands: readonly Command[]
  }>
  synchronizeView(response: TabularViewResponse): TabularResult<State>
  syncControlledValues(values: ControlledValues): TabularResult<State>
  requestView(): TabularResult<State>
  abandonRequest(requestID: number): TabularResult<State>
  subscribeCommands(listener: (command: Command) => void): () => void
  attachRequestExecutor(
    listener: (
      command: Extract<
        Command,
        {
          readonly type: 'request-view'
        }
      >
    ) => void
  ): TabularResult<() => void>
  dispose(): void
}`,relatedTypes:[`type:7d82d6bf68737102`,`type:626118aec8a27fb2`,`type:94d223cf9778b570`],typeSummary:`{ getSnapshot(), dispatch(), synchronizeView(), syncControlledValues(), requestView(), abandonRequest(), subscribeCommands(), attachRequestExecutor(), … }`},"type:a93ee1b3f7259cca":{declaration:`export type SourceStatus = 'idle' | 'loading' | 'success' | 'error'`,relatedTypes:[]},"type:0127f506e4777764":{declaration:`export type SequenceProjectionPredicate<ID extends StableID = StableID> = (
  id: ID,
  index: number
) => boolean`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:f0064093aab94903":{declaration:`export interface ScanOptions<ID extends StableID> {
  readonly eligible?: (id: ID) => boolean
  readonly maxScan?: number
}`,relatedTypes:[`type:a807f85bc3d02e54`]},"type:b8640d61f51e27c7":{declaration:`type Settings = {
  size?: 'sm' | 'md' | 'lg'
  appearance?: 'solid' | 'soft' | 'outline' | 'ghost'
  layout?: 'popup' | 'input' | 'inset' | 'temporal'
  buttonLayout?: ButtonLayout
  width?: 'fit' | 'trigger' | 'block'
  shape?: 'square'
  presentation?: 'panel' | 'floating'
}`,relatedTypes:[`button-layout`],typeSummary:`{ size?: 'sm' | 'md' | 'lg', appearance?: 'solid' | 'soft' | 'outline' | 'ghost', layout?: 'popup' | 'input' | 'inset' | 'temporal', buttonLayout?, width?: 'fit' | 'trigger' | 'block', shape?: 'square', presentation?: 'panel' | 'floating' }`},"type:8ccf7da731041adf":{declaration:`interface SuccessResult<Output> {
  readonly value: Output
  readonly issues?: undefined
}`,description:"검증 또는 변환을 통과한 출력값을 `value`로 전달합니다.",relatedTypes:[]}}})))()}n();export{t as default};