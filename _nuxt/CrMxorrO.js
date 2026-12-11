import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={accordion:{members:[{name:`type`,type:`AccordionType | undefined`,description:"`single`은 한 섹션, `multiple`은 여러 섹션을 펼칠 수 있습니다.",relatedTypes:[`type:54636ea3b2ca4fdb`],guideNote:{guide:`accordion`,name:`type`}},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`AccordionValue | undefined`,description:`현재 값을 외부 상태와 연결합니다.`,relatedTypes:[`type:a521cc1c79deba61`]},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`default-value`,type:`AccordionValue | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`,relatedTypes:[`type:a521cc1c79deba61`]},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: AccordionValue) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`,relatedTypes:[`type:a521cc1c79deba61`]},{name:`disabled-items`,type:`readonly string[] | undefined`,description:`사용자가 실행하거나 선택할 수 없는 항목의 값을 지정합니다.`},{name:`collapsible`,type:`boolean | undefined`,description:`열린 섹션을 닫아 선택이 없는 상태를 허용합니다.`,guideNote:{guide:`accordion`,name:`collapsible`}},{name:`items`,type:`readonly (string | Section)[]`,required:!0,description:`value와 label로 섹션을 구성합니다. icon은 섹션 이름 앞에 표시합니다.`,relatedTypes:[`type:67c0ffd83e08bb3a`],guideNote:{guide:`accordion`,name:`items`}},{name:`heading-level`,type:`HeadingLevel | undefined`,description:"문서의 제목 계층에 맞춰 각 섹션의 제목 수준을 지정합니다. 기본값은 `3`입니다.",relatedTypes:[`type:f14f2a791a8e8149`],guideNote:{guide:`accordion`,name:`heading-level`}},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`#panel`,type:`(state: { item: Section }) => VNodeChild`,relatedTypes:[`type:67c0ffd83e08bb3a`],description:`item을 받아 섹션에 표시할 본문을 지정합니다.`,guideNote:{guide:`accordion`,name:`#panel`}}],methods:[]},"action-binding":{declaration:`export interface ActionBinding {
  readonly pending: Readonly<Ref<boolean>>
  readonly canInvoke: Readonly<Ref<boolean>>
  invoke(source?: ActionSource): void | PromiseLike<unknown>
}`,type:`ActionBinding`,relatedTypes:[`action-source`]},"action-source":{declaration:`export interface ActionSource {
  readonly id: symbol
}`,type:`ActionSource`,relatedTypes:[]},"alert-dialog":{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`제목에서 이름을 제공하기 어려울 때 사용할 접근성 이름입니다.`,guideNote:{guide:`alert-dialog`,name:`label`}},{name:`anchor`,type:`HTMLElement | null | undefined`,description:`Positioned roots prefer this element over a rendered Anchor or Trigger.`},{name:`shift`,type:`boolean | undefined`,description:`Overrides cross-axis shifting inherited from avoidCollisions.`},{name:`side`,type:`RectSide | undefined`,description:`기준 요소를 중심으로 팝업이 우선 열릴 방향을 지정합니다.`,relatedTypes:[`type:dc436ef5caf462e0`]},{name:`align`,type:`RectAlign | undefined`,description:`열리는 방향에 수직인 축에서 팝업의 시작, 가운데, 끝 정렬을 지정합니다.`,relatedTypes:[`type:a06fc31ada83397d`]},{name:`unmount-on-exit`,type:`boolean | undefined`,description:"본문이 닫히거나 선택에서 벗어나고 전환이 끝나면 DOM에서 제거합니다. 기본값은 `false`입니다."},{name:`open`,type:`boolean | undefined | undefined`,description:`확인 창의 열린 상태를 외부 상태와 연결합니다.`,guideNote:{guide:`alert-dialog`,name:`v-model:open`}},{name:`side-offset`,type:`number | undefined`,description:`기준 요소와 팝업 사이의 거리를 픽셀로 지정합니다.`},{name:`collision-padding`,type:`PositionPadding | undefined`,description:`팝업이 경계 안에 머물 때 가장자리에서 확보할 여백을 픽셀로 지정합니다.`,relatedTypes:[`type:a49d72b7775337cc`]},{name:`collision-boundary`,type:`PositionBoundary | undefined`,description:`팝업의 위치를 조정할 때 경계로 삼을 영역을 지정합니다.`,relatedTypes:[`type:41b208b4be637c86`]},{name:`avoid-collisions`,type:`boolean | undefined`,description:`경계를 벗어나는 팝업을 뒤집거나 밀어 넣을지 지정합니다.`},{name:`flip`,type:`boolean | undefined`,description:`Overrides the flip policy inherited from avoidCollisions.`},{name:`hide-when-detached`,type:`boolean | undefined`,description:`기준 요소가 보이는 영역을 벗어났을 때 팝업을 숨깁니다.`},{name:`strategy`,type:`PositionStrategy | undefined`,description:"팝업을 배치할 CSS 위치 지정 방식을 `absolute` 또는 `fixed`로 선택합니다.",relatedTypes:[`type:01f310e41cc0b898`]},{name:`tracking`,type:`PositionTracking | undefined`,description:`스크롤이나 크기 변경에 맞춰 팝업 위치를 다시 계산하는 방식을 지정합니다.`,relatedTypes:[`type:7757bfaf9041a89f`]},{name:`default-open`,type:`boolean | undefined | undefined`,description:`열림 상태를 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`close-on-interact-outside`,type:`boolean | undefined`,description:`팝업 바깥을 조작하면 팝업을 닫습니다.`},{name:`close-on-escape`,type:`boolean | undefined`,description:`<kbd>Escape</kbd>를 누르면 팝업을 닫습니다.`},{name:`arrow-padding`,type:`number | undefined`,description:`팝업 화살표가 팝업 양 끝에 닿지 않도록 여백을 픽셀로 지정합니다.`},{name:`described-by`,type:`string | null | undefined`,description:`Omit for the compound Description ID; null removes optional description association.`},{name:`initial-focus`,type:`HTMLElement | undefined`,description:`팝업이 열릴 때 먼저 포커스를 받을 요소를 지정합니다.`},{name:`auto-focus`,type:`boolean | undefined`,description:`팝업이 열릴 때 내부로 포커스를 자동으로 옮길지 지정합니다.`},{name:`restore-focus`,type:`boolean | undefined`,description:`팝업이 닫힐 때 이전 포커스로 돌아갈지 지정합니다.`},{name:`restore-focus-target`,type:`HTMLElement | null | undefined`,description:`Explicit initiating element; null uses the ordinary Trigger fallback.`},{name:`trap-focus`,type:`boolean | undefined`,description:`팝업이 열려 있는 동안 <kbd>Tab</kbd> 이동을 내부에 가둡니다.`},{name:`interact-outside-exclusions`,type:`readonly HTMLElement[] | undefined`,description:`팝업 바깥에 있어도 닫기 조건에서 제외할 요소를 지정합니다.`},{name:`title`,type:`string | undefined`,description:`확인 창의 제목입니다.`,guideNote:{guide:`alert-dialog`,name:`title`}},{name:`description`,type:`string | undefined`,description:`확인할 동작이나 결과를 설명하는 문구입니다.`,guideNote:{guide:`alert-dialog`,name:`description`}},{name:`trigger-label`,type:`string | undefined`,description:`확인 창을 여는 버튼의 라벨입니다.`,guideNote:{guide:`alert-dialog`,name:`trigger-label`}},{name:`trigger-icon`,type:`Component | undefined`,description:`기본 열기 버튼의 텍스트 앞에 표시할 아이콘입니다.`,guideNote:{guide:`alert-dialog`,name:`trigger-icon`,example:`basic-example`}},{name:`panel-class`,type:`string | undefined`,description:`팝업 패널에 적용할 CSS 클래스를 지정합니다.`},{name:`@close-request`,eventName:`closeRequest`,type:`(reason: PopupCloseReason) => void`,description:`팝업을 닫으려는 동작이 발생하면 <kbd>Escape</kbd>, 바깥 조작, 값 선택 같은 닫는 이유를 전달합니다.`,relatedTypes:[`type:e4c6e8b4d5622532`]},{name:`@after-close`,eventName:`afterClose`,type:`() => void`,description:`팝업을 닫는 절차가 완료되면 호출됩니다.`},{name:`@interact-outside`,eventName:`interactOutside`,type:`InteractOutsideHandler`,description:`팝업 바깥에서 일어난 상호작용을 전달합니다.`,relatedTypes:[`type:b8131dbdc40e6e52`]},{name:`@update:open`,eventName:`update:open`,type:`(open: boolean) => void`,description:`열림 상태가 바뀌면 새 상태를 전달합니다.`},{name:`controller`,type:`undefined | OverlayController<Input, Data>`,description:`열기와 닫기, 열기 전 준비 상태를 외부에서 제어할 컨트롤러를 연결합니다.`,relatedTypes:[`overlay-controller`]},{name:`#default`,type:`(
  state: PopupRootSlotProps & ({ close(): Promise<void> } & PanelReady<Data>)
) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`,`type:e190f2f5a493da06`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trigger`,type:`(
  state: PopupRootSlotProps & ({ close(): Promise<void> } & PanelReady<Data>)
) => VNodeChild`,relatedTypes:[`type:18b19ff1f74ba4f4`,`type:e190f2f5a493da06`],description:`팝업을 열거나 실행할 트리거를 직접 구성합니다.`},{name:`#body`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:`컨트롤과 연결된 본문 콘텐츠를 렌더링합니다.`},{name:`#actions`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:`취소와 확인 버튼을 배치하고, 슬롯의 close로 확인 창을 닫습니다.`,guideNote:{guide:`alert-dialog`,name:`#actions`}},{name:`#footer-leading`,type:`PanelSlot<Data>`,relatedTypes:[`type:4f3ac36b4b3f7287`],description:`푸터의 시작 쪽에 보조 정보나 동작을 배치합니다.`},{name:`#feedback`,type:`(state: OverlayFeedbackState) => VNodeChild`,relatedTypes:[`overlay-feedback-state`],description:`동작의 진행 결과나 오류 안내를 표시합니다.`}],methods:[{name:`requestClose`,type:`() => void`,description:`컴포넌트의 닫기 절차를 거쳐 팝업을 닫도록 요청합니다.`}]},"alert-dialog-close":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`열린 콘텐츠를 닫습니다.`}],methods:[]},"alert-dialog-content":{members:[{name:`as`,type:`string | Component | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => unknown`,description:`트리거 또는 현재 값에 연결된 콘텐츠를 담습니다.`},{name:`#footer-leading`,type:`() => unknown`,description:`하단 왼쪽에 상태나 보조 콘텐츠를 배치합니다.`,guideNote:{guide:`alert-dialog`,name:`Content #footer-leading`}},{name:`#actions`,type:`() => unknown`,description:`콘텐츠에 연결할 동작 버튼을 배치합니다.`}],methods:[]},"alert-dialog-description":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`콘텐츠의 목적이나 추가 설명을 연결합니다.`}],methods:[]},"alert-dialog-overlay":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`열린 창 뒤에서 배경과 활성 영역을 구분합니다.`}],methods:[]},"alert-dialog-portal":{members:[{name:`to`,type:`HostPortalTarget | undefined`,description:`콘텐츠를 렌더링할 포털 대상을 지정합니다.`,relatedTypes:[`type:2de0414f434ca250`]},{name:`disabled`,type:`boolean | undefined`,description:`포털 이동을 끄고 현재 위치에 콘텐츠를 렌더링합니다.`},{name:`defer`,type:`boolean | undefined`,description:`같은 렌더링 주기에서 포털 대상이 준비된 뒤 콘텐츠를 옮깁니다.`}],methods:[]},"alert-dialog-title":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`콘텐츠의 제목을 표시하고 접근성 이름으로 연결합니다.`}],methods:[]},"alert-dialog-trigger":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`() => VNodeChild`,description:`컨트롤을 실행하거나 콘텐츠를 여는 버튼입니다.`}],methods:[]},anchor:{members:[{name:`href`,type:`string | undefined`,description:`링크의 목적지입니다.`,guideNote:{guide:`anchor`,name:`href`}},{name:`target`,type:`string | undefined`,description:`링크를 열 탐색 컨텍스트를 지정합니다.`},{name:`rel`,type:`string | undefined`,description:`현재 문서와 링크 대상의 관계를 지정합니다.`},{name:`download`,type:`string | boolean | undefined`,description:`링크 대상으로 이동하는 대신 해당 리소스의 다운로드를 요청합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`링크의 활성화를 막습니다.`,guideNote:{guide:`anchor`,name:`disabled`}},{name:`current`,type:`AnchorCurrent | undefined`,description:`현재 위치를 접근성 트리에 전달합니다.`,relatedTypes:[`type:fea054ba3921c75f`],guideNote:{guide:`anchor`,name:`current`}},{name:`tab-index`,type:`string | number | undefined`,description:`키보드 <kbd>Tab</kbd> 탐색에서 링크의 순서를 지정합니다.`},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`prefetch`,type:`boolean | undefined`,description:`내부 목적지로 이동하기 전에 라우트 리소스를 미리 불러올지 지정합니다.`},{name:`prefetch-on`,type:`PrefetchTrigger | Partial<Record<PrefetchTrigger, boolean>> | undefined`,description:`내부 목적지의 라우트 리소스를 미리 불러올 조건을 지정합니다.`,relatedTypes:[`type:2123fe32ae08a093`]},{name:`no-prefetch`,type:`boolean | undefined`,description:`내부 목적지의 라우트 리소스를 미리 불러오는 동작을 끕니다.`},{name:`to`,type:`LinkDestination | undefined`,description:`Nuxt 경로 문자열 또는 라우트 객체입니다. href보다 우선합니다.`,relatedTypes:[`type:00d819cd5eb6c4fd`],guideNote:{guide:`anchor`,name:`to`}},{name:`external`,type:`boolean | undefined`,description:`Nuxt에서 정적 파일이나 별도 앱으로 이동할 때 지정합니다.`,guideNote:{guide:`anchor`,name:`external`}},{name:`replace`,type:`boolean | undefined`,description:`내부 이동 시 브라우저 방문 기록의 현재 항목을 교체합니다.`},{name:`icon`,type:`Component | undefined`,description:`링크 텍스트 앞에 표시할 Vue 아이콘 컴포넌트입니다.`,guideNote:{guide:`anchor`,name:`icon`,example:`anchor-icon`}},{name:`underline`,type:`AnchorUnderline | undefined`,description:"밑줄을 표시할 때를 정합니다. `auto`는 문장 속 링크에만, `always`는 항상, `hover`는 호버와 키보드 포커스에서만 표시합니다.",relatedTypes:[`anchor-underline`],guideNote:{guide:`anchor`,name:`underline`,example:`anchor-underline`}},{name:`#default`,type:`(state: AnchorSlotState) => VNodeChild`,relatedTypes:[`type:869430f2a4c5972c`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#leading`,type:`(state: AnchorSlotState) => VNodeChild`,relatedTypes:[`type:869430f2a4c5972c`],description:`가로 배치의 시작 쪽에 콘텐츠나 동작을 배치합니다.`},{name:`#trailing`,type:`(state: AnchorSlotState) => VNodeChild`,relatedTypes:[`type:869430f2a4c5972c`],description:`가로 배치의 끝 쪽에 콘텐츠나 동작을 배치합니다.`},{name:`#content`,type:`(state: AnchorContentSlotState) => VNodeChild`,relatedTypes:[`type:63d72ef8ac731041`],description:`링크 상태를 받아 실제 링크 콘텐츠를 구성합니다.`}],methods:[{name:`focus`,type:`(options?: FocusOptions | undefined) => void`,description:`노출된 컨트롤에 프로그래밍 방식으로 포커스를 옮깁니다.`}]},"anchor-underline":{declaration:`export type AnchorUnderline = 'auto' | 'always' | 'hover'`,type:`AnchorUnderline`,relatedTypes:[]},"angle-scale":{members:[{name:`start`,type:`number | undefined`,description:`첫 눈금의 각도입니다.`,guideNote:{guide:`angle-scale`,name:`start`,example:`angle-scale-example`,default:`0`}},{name:`end`,type:`number | undefined`,description:`마지막 눈금의 각도입니다. 시작 각도부터 최대 한 바퀴를 지정합니다.`,guideNote:{guide:`angle-scale`,name:`end`,example:`angle-scale-example`,default:`start + 180`}},{name:`rotation`,type:`number | undefined`,description:`오른쪽을 기준으로 0° 방향을 반시계 방향으로 회전시킵니다.`,guideNote:{guide:`angle-scale`,name:`rotation`,example:`angle-scale-example`,default:`0`}},{name:`step`,type:`number | undefined`,description:`눈금 사이의 간격입니다. 생략하면 표시 공간에 맞춰 정합니다.`,guideNote:{guide:`angle-scale`,name:`step`,example:`angle-scale-example`}},{name:`major-every`,type:`number | undefined`,description:`몇 번째 눈금마다 긴 선과 라벨을 표시할지 정합니다.`,guideNote:{guide:`angle-scale`,name:`major-every`,example:`angle-scale-example`,default:`5`}},{name:`unit`,type:`string | undefined`,description:`눈금의 단위를 한 곳에 표시합니다.`,guideNote:{guide:`angle-scale`,name:`unit`,example:`angle-scale-example`,default:`°`}},{name:`label`,type:`string | undefined`,description:`눈금 그래픽의 접근성 이름입니다.`,guideNote:{guide:`angle-scale`,name:`label`,example:`angle-scale-example`}},{name:`format-label`,type:`((value: number) => string) | undefined`,description:`큰 눈금의 값을 받아 표시할 문자열을 반환합니다.`,guideNote:{guide:`angle-scale`,name:`format-label`,example:`angle-scale-example`}}],methods:[]},"app-provider":{members:[{name:`host`,type:`HostProviderProps | undefined`,description:"하위 컴포넌트의 포털 대상, 방향, 호스트 설정을 지정합니다. Nuxt 앱에서는 `portalTarget`에 `#teleports`를 전달할 수 있습니다.",relatedTypes:[`type:46aa80516d198fcd`],guideNote:{guide:`app-provider`,name:`host`}},{name:`theme`,type:`ThemeDefinition | undefined`,description:`테마 토큰을 앱과 포털에 적용합니다.`,relatedTypes:[`theme-definition`],guideNote:{guide:`app-provider`,name:`theme`}},{name:`locale`,type:`string | undefined`,description:"날짜, 시간, 숫자 형식의 로캘을 지정합니다. 내장 문구의 언어는 바꾸지 않습니다. `temporal.formatting.locale`이 우선합니다.",guideNote:{guide:`app-provider`,name:`locale`}},{name:`messages`,type:`OpusMessageOverrides | undefined`,description:"내장 문구를 다른 언어로 바꿉니다. 한국어는 `koMessages`를 전달하고, 일부 문구만 바꿀 때는 영역별로 필요한 항목만 전달합니다. 지정하지 않은 문구는 영어로 표시합니다. 컴포넌트에서 지정한 문구가 우선합니다.",relatedTypes:[`opus-message-overrides`],guideNote:{guide:`app-provider`,name:`messages`}},{name:`temporal`,type:`TemporalProviderProps | undefined`,description:`날짜와 시간의 기본 로캘, 시간대, 형식을 지정합니다.`,relatedTypes:[`temporal-provider-props`],guideNote:{guide:`app-provider`,name:`temporal`}},{name:`toast`,type:`AppProviderToastOptions | undefined`,description:`알림 표시 위치, 영역 이름과 ToastProvider 동작을 지정합니다. 알림이 있을 때 표시 영역을 만듭니다.`,relatedTypes:[`app-provider-toast-options`],guideNote:{guide:`app-provider`,name:`toast`}},{name:`confirm`,type:`AppProviderConfirmOptions | undefined`,description:`기본 확인창의 확인 및 취소 버튼 문구를 지정합니다.`,relatedTypes:[`app-provider-confirm-options`],guideNote:{guide:`app-provider`,name:`confirm`}},{name:`#default`,type:`() => unknown`,description:`이 Provider에서 설정한 상태나 동작을 사용해야 하는 하위 컴포넌트를 배치합니다.`},{name:`#confirm`,type:`(state: {
  open: boolean
  request: Readonly<ConfirmOptions>
  accept(): void
  cancel(): void
}) => unknown`,relatedTypes:[`confirm-options`],description:`기본 확인창을 직접 구성합니다. open, request, accept, cancel을 받습니다.`,guideNote:{guide:`app-provider`,name:`#confirm`}}],methods:[]},"app-provider-confirm-options":{declaration:`export interface AppProviderConfirmOptions {
  acceptLabel?: string
  cancelLabel?: string
}`,type:`AppProviderConfirmOptions`,relatedTypes:[]},"app-provider-props":{declaration:`export interface AppProviderProps {
  host?: HostProviderProps
  theme?: ThemeDefinition
  /** App locale for dates, times and numbers. It does not change built-in text; pass \`messages\` for that. */
  locale?: string
  /** Built-in text in another language, such as \`koMessages\`, or individual replacements. English is the default and the fallback. */
  messages?: OpusMessageOverrides
  temporal?: TemporalProviderProps
  toast?: AppProviderToastOptions
  confirm?: AppProviderConfirmOptions
}`,type:`AppProviderProps`,relatedTypes:[`type:46aa80516d198fcd`,`theme-definition`,`opus-message-overrides`,`temporal-provider-props`,`app-provider-toast-options`,`app-provider-confirm-options`],typeSummary:`{ host?, theme?, locale?, messages?, temporal?, toast?, confirm? }`},"app-provider-toast-options":{declaration:`export interface AppProviderToastOptions {
  provider?: Omit<ToastProviderProps, 'toasts' | 'initialToasts'>
  position?: ToastPosition
  label?: string
  expand?: boolean
}`,type:`AppProviderToastOptions`,relatedTypes:[`type:74347555f040a12d`,`toast-position`]},"async-action":{members:[{name:`work`,type:`AsyncWork<Input, Result>`,required:!0,description:`입력과 AbortSignal을 받는 AsyncWork 함수입니다. 네트워크 요청처럼 중단할 수 있는 작업에 signal을 전달합니다.`,relatedTypes:[`async-work`],guideNote:{guide:`async-action`,name:`work`}},{name:`@status-change`,eventName:`statusChange`,type:`(change: AsyncActionStatusChange<Awaited<Result>>) => any`,description:`실행 상태가 바뀌면 이전 상태, 현재 상태, 사유와 함께 성공 결과, 실패 오류 또는 취소 사유를 받습니다.`,relatedTypes:[`async-action-status-change`]},{name:`#default`,type:`(scope: {
  state: AsyncActionState<Awaited<Result>>
  run(input: Input): Promise<AsyncActionOutcome<Awaited<Result>>>
  cancel(reason?: unknown): void
}) => unknown`,relatedTypes:[`async-action-state`,`async-action-outcome`],description:`state, run(input), cancel을 받습니다. state의 status에 따라 결과나 오류를 읽을 수 있습니다.`,guideNote:{guide:`async-action`,name:`#default`},typeSummary:`(scope: { state, run(), cancel() }) => unknown`}],methods:[]},"async-action-context":{declaration:`export interface AsyncActionContext {
  readonly signal: AbortSignal
}`,type:`AsyncActionContext`,relatedTypes:[]},"async-action-outcome":{declaration:`export type AsyncActionOutcome<Result> =
  | AsyncWorkOutcome<Result>
  | {
      readonly status: 'busy'
    }`,type:`AsyncActionOutcome<Result>`,relatedTypes:[`async-work-outcome`]},"async-action-state":{declaration:`export type AsyncActionState<Result> =
  | {
      readonly status: 'idle' | 'pending'
    }
  | Exclude<
      AsyncWorkOutcome<Result>,
      {
        status: 'canceled'
      }
    >`,type:`AsyncActionState<Result>`,relatedTypes:[`async-work-outcome`]},"async-action-status-change":{declaration:`export type AsyncActionStatusChange<Result> = StateChange<
  AsyncActionState<Result>['status']
> &
  (
    | {
        readonly current: 'pending'
        readonly reason: 'start'
      }
    | {
        readonly current: 'idle'
        readonly reason: 'canceled'
        readonly detail: {
          readonly cause: unknown
        }
      }
    | {
        readonly current: 'succeeded'
        readonly reason: 'succeeded'
        readonly detail: {
          readonly result: Result
        }
      }
    | {
        readonly current: 'failed'
        readonly reason: 'failed'
        readonly detail: {
          readonly error: unknown
        }
      }
  )`,type:`AsyncActionStatusChange<Result>`,relatedTypes:[`state-change`,`async-action-state`],typeSummary:`StateChange<AsyncActionState<Result>['status']> & ({ current: 'pending', reason: 'start' } | { current: 'idle', reason: 'canceled', detail } | { current: 'succeeded', reason: 'succeeded', detail } | { current: 'failed', reason: 'failed', detail })`},"async-run":{declaration:`export interface AsyncRun<Result> {
  readonly outcome: Promise<AsyncWorkOutcome<Result>>
  cancel(reason?: unknown): void
}`,type:`AsyncRun<Result>`,relatedTypes:[`async-work-outcome`]},"async-work":{declaration:`export type AsyncWork<Input, Result> = (
  input: Input,
  context: AsyncActionContext
) => Result | PromiseLike<Result>`,type:`AsyncWork<Input, Result>`,relatedTypes:[`async-action-context`]},"async-work-outcome":{declaration:`export type AsyncWorkOutcome<Result> =
  | {
      readonly status: 'succeeded'
      readonly result: Result
    }
  | {
      readonly status: 'failed'
      readonly error: unknown
    }
  | {
      readonly status: 'canceled'
      readonly reason: unknown
    }`,type:`AsyncWorkOutcome<Result>`,relatedTypes:[],typeSummary:`{ status: 'succeeded', result } | { status: 'failed', error } | { status: 'canceled', reason }`},"type:55de7f882244c489":{declaration:`type AxisValue = string | number | null`,relatedTypes:[]},"type:6ae19b2d3df622d7":{declaration:`type Activity = {
  id: string
  title: string
  description?: string
  time?: string
  dateTime?: string
  actor?: string
  icon?: Component
}`,relatedTypes:[]},"type:54636ea3b2ca4fdb":{declaration:`export type AccordionType = 'single' | 'multiple'`,relatedTypes:[]},"type:a521cc1c79deba61":{declaration:`export type AccordionValue = string | readonly string[]`,relatedTypes:[]},"type:fea054ba3921c75f":{declaration:`export type AnchorCurrent = 'page' | 'step' | 'location' | 'date' | 'time'`,relatedTypes:[]},"type:869430f2a4c5972c":{declaration:`export interface AnchorSlotState {
  readonly disabled: boolean
  readonly current: AnchorOptions['current']
}`,relatedTypes:[`type:8c250c4f0cd58f9b`]},"type:63d72ef8ac731041":{declaration:`export interface AnchorContentSlotState extends AnchorSlotState {
  readonly children: VNodeChild
}`,relatedTypes:[`type:869430f2a4c5972c`]},"type:34ea24b1012f558a":{declaration:`type AxisValues<Variants> = {
  [Axis in keyof Variants]?: keyof Variants[Axis] & string
}`,relatedTypes:[]},"type:0a82b802e365ff0e":{declaration:`type Axis<Row, Name extends 'x' | 'y', Value> =
  Name extends FieldOf<Row, Value>
    ? {
        readonly [Key in Name]?: ChartFieldAxis<Row, Value>
      }
    : {
        readonly [Key in Name]: ChartFieldAxis<Row, Value> & {
          readonly field: FieldOf<Row, Value>
        }
      }`,relatedTypes:[`type:a698a9dfbece4ed5`,`type:e875ae18a7d1004c`],typeSummary:`조건부 타입`},"type:6bd26e8923b436f3":{declaration:`type AxisValue = ChartAxisInputValue | null | undefined`,relatedTypes:[`type:8a03c1b571005ba3`]},"type:8c250c4f0cd58f9b":{declaration:`export interface AnchorOptions {
  readonly href?: string
  readonly target?: string
  readonly rel?: string
  readonly download?: string | boolean
  readonly disabled?: boolean
  readonly current?: AnchorCurrent
  readonly tabIndex?: number | string
}`,relatedTypes:[`type:fea054ba3921c75f`]}}})))()}n();export{t as default};