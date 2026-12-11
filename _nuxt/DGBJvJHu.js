import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={"opus-message-overrides":{declaration:`export type OpusMessageOverrides = {
  readonly [Area in keyof OpusMessages]?: Partial<OpusMessages[Area]>
}`,type:`OpusMessageOverrides`,description:`Text that replaces the built-in English text, area by area and message by message.`,relatedTypes:[`opus-messages`]},"opus-messages":{declaration:`export interface OpusMessages {
  readonly button: ButtonMessages
  readonly canvas: CanvasMessages
  readonly chart: ChartMessages
  readonly clear: ClearMessages
  readonly collection: CollectionMessages
  readonly colorPicker: ColorPickerMessages
  readonly confirm: ConfirmMessages
  readonly dashboard: DashboardMessages
  readonly file: FileMessages
  readonly form: FormMessages
  readonly hierarchical: HierarchicalMessages
  readonly lightbox: LightboxMessages
  readonly menu: MenuMessages
  readonly navigation: NavigationMessages
  readonly overlay: OverlayPanelMessages
  readonly progress: ProgressMessages
  readonly select: SelectMessages
  readonly selection: SelectionMessages
  readonly tabular: TabularMessages
  readonly tagsInput: TagsInputMessages
  readonly temporal: TemporalMessages
  readonly textInput: TextInputMessages
}`,type:`OpusMessages`,description:"Built-in text by component area. Each area keeps its English defaults next to its components, so a bundle\ncarries only the text of the components it uses; a locale such as `koMessages` supplies every area (D8).",relatedTypes:[`type:a140b8c64aa3de3e`,`type:3875a3e9565e9a9d`,`type:22164244d483c974`,`type:2cee0e62957a4535`,`type:7d97d2ab8db7ee4f`,`type:d4c661dce92e81a2`,`type:25f0f330f9f85e63`,`type:b9b82f03ecfb556e`,`type:913beaae044b62a1`,`type:6286de347ecbd79a`,`type:6c166b75d9a69617`,`type:cec2cb2af7e512f9`,`type:f83bf0f651f61f4c`,`type:f2572e50b1a133d2`,`type:f92e553a4701a446`,`type:be50c6510cca470d`,`type:0ba06d561d8a7281`,`type:4ed38741c383c5fb`,`type:5dd60f347e1c4a32`,`type:568495adc06d5bad`,`type:b8ee612d240fcdec`,`type:ef0b597a08514bdb`],typeSummary:`{ button, canvas, chart, clear, collection, colorPicker, confirm, dashboard, … }`},"overflow-text":{members:[{name:`text`,type:`string | undefined`,description:`한 줄로 표시할 텍스트입니다. 공간이 부족하면 말줄임표를 표시하고, 호버 또는 키보드 포커스가 유지되면 숨겨진 끝까지 한 번 이동합니다.`,guideNote:{guide:`overflow-text`,name:`text`}},{name:`suffix`,type:`string | undefined`,description:`확장자처럼 항상 제자리에 남길 문자열입니다. 필요한 점이나 공백을 포함해 전달합니다.`,guideNote:{guide:`overflow-text`,name:`suffix`}},{name:`preserve-extension`,type:`boolean | undefined`,description:`text에 파일명을 넘기면 마지막 확장자를 분리해 제자리에 둡니다. suffix를 전달하면 그 값을 사용합니다.`,guideNote:{guide:`overflow-text`,name:`preserve-extension`}},{name:`trigger`,type:`HTMLElement | "parent" | null | undefined`,description:"호버와 포커스를 감지할 요소입니다. 기본값은 자신이며, `parent` 또는 `HTMLElement`를 지정할 수 있습니다.",guideNote:{guide:`overflow-text`,name:`trigger`}},{name:`disabled`,type:`boolean | undefined`,description:`말줄임표를 유지하며 텍스트 이동을 끕니다.`,guideNote:{guide:`overflow-text`,name:`disabled`}},{name:`#default`,type:`() => unknown`,description:`강조나 날짜 표기처럼 한 줄에 들어갈 인라인 콘텐츠를 표시합니다. 문자열은 text로 전달할 수 있습니다.`,guideNote:{guide:`overflow-text`,name:`#default`}}],methods:[]},"overlay-controller":{declaration:`export interface OverlayController<Input, Data> {
  readonly open: Readonly<Ref<boolean>>
  readonly pending: Readonly<Ref<boolean>>
  readonly error: Readonly<Ref<unknown>>
  requestOpen(
    input: Input,
    source?: ActionSource
  ): Promise<OverlayOpenOutcome<Data>>
  bind(readInput: () => Input): ActionBinding
  close(): Promise<void>
  readonly [overlayRuntime]: OverlayRuntime<Data>
}`,type:`OverlayController<Input, Data>`,relatedTypes:[`action-source`,`overlay-open-outcome`,`action-binding`,`type:7724087a898b8365`],typeSummary:`{ open, pending, error, requestOpen(), bind(), close() }`},"overlay-feedback-state":{declaration:`export interface OverlayFeedbackState {
  readonly status: 'pending' | 'failed'
  readonly message: string
  readonly retry?: () => void
  readonly cancel?: () => void
}`,type:`OverlayFeedbackState`,relatedTypes:[]},"overlay-messages":{declaration:`export interface OverlayMessages {
  readonly loading?: string
  readonly error?: string
  readonly retry?: string
  readonly cancel?: string
}`,type:`OverlayMessages`,relatedTypes:[]},"overlay-motion-surface":{members:[{name:`open`,type:`boolean | undefined`,description:`Run layout transitions while the overlay is open. Bind its visibility separately.`},{name:`track-anchor`,type:`boolean | undefined`,description:`Track placement changes while open, including movement of the positioner.`},{name:`motion`,type:`boolean | undefined`,description:`팝업의 위치와 크기 변경에 모션을 적용할지 지정합니다.`},{name:`movable`,type:`boolean | undefined`,description:`열린 패널의 위치를 포인터나 키보드로 옮길 수 있게 합니다.`},{name:`move-label`,type:`string | undefined`,description:`팝업 이동을 시작하는 손잡이의 접근성 이름을 지정합니다.`},{name:`#default`,type:`() => unknown`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[{name:`retarget`,type:`() => void | undefined`,description:`현재 위치와 크기를 다시 측정해 진행 중인 전환의 목표를 갱신합니다.`}]},"overlay-open-outcome":{declaration:`export type OverlayOpenOutcome<Data> =
  | {
      readonly status: 'accepted'
      readonly data: Data
    }
  | {
      readonly status: 'failed'
      readonly error: unknown
    }
  | {
      readonly status: 'canceled' | 'busy' | 'unavailable'
    }`,type:`OverlayOpenOutcome<Data>`,relatedTypes:[],typeSummary:`{ status: 'accepted', data } | { status: 'failed', error } | { status: 'canceled' | 'busy' | 'unavailable' }`},"overlay-options":{declaration:`export interface OverlayOptions<Input, Data> {
  readonly load: AsyncWork<Input, Data>
  readonly triggerInput?: () => Input
  readonly key?: (input: Input) => string | number
  readonly messages?: OverlayMessages
}`,type:`OverlayOptions<Input, Data>`,relatedTypes:[`async-work`,`overlay-messages`]},"type:55413069e5d38957":{declaration:`type ObservableName<Source> = {
  [Name in keyof Listeners<Source>]-?: undefined extends ReturnType<
    Extract<Listeners<Source>[Name], Handler>
  >
    ? Name
    : never
}[keyof Listeners<Source>] &
  string`,relatedTypes:[`type:9c2e506eae776d89`,`type:7b8a57f95a02243b`]},"type:f92e553a4701a446":{declaration:`export interface OverlayPanelMessages {
  /** Close button of a dialog, drawer or popover panel. */
  readonly close: string
  /** Handle that moves a movable panel and opens its move controls. */
  readonly move: string
  readonly moveLeft: string
  readonly moveRight: string
  readonly moveUp: string
  readonly moveDown: string
  readonly moveToCenter: string
  /** Feedback while an overlay controller loads its content. */
  readonly loading: string
  /** Feedback when an overlay controller fails to load its content. */
  readonly loadFailed: string
  /** Cancels loading overlay content. */
  readonly cancel: string
  /** Loads overlay content again after a failure. */
  readonly retry: string
}`,description:"Built-in overlay text; `OverlayMessages` is the per-controller loading and error text.",relatedTypes:[],typeSummary:`{ close, move, moveLeft, moveRight, moveUp, moveDown, moveToCenter, loading, … }`},"type:7724087a898b8365":{declaration:`interface OverlayRuntime<Data> {
  readonly view: Readonly<Ref<OverlayView<Data>>>
  readonly feedback: Readonly<Ref<OverlayFeedback | undefined>>
  readonly messages: OverlayMessages
  readonly trigger: ActionBinding
  attach(port: OverlayPort): (() => void) | undefined
  afterClose(port: OverlayPort): void
  availabilityChanged(port: OverlayPort): void
}`,relatedTypes:[`type:4310e5875dc90516`,`type:ec1962c001879a01`,`overlay-messages`,`action-binding`,`type:bfb9b5fb96fcdb08`]},"type:6caadd0d9325ec8d":{declaration:`type Option = Pick<SelectionOption, 'value' | 'label' | 'icon' | 'disabled'>`,relatedTypes:[`type:89c8fed6c8ea8e30`]},"type:5bbc5f5ed6b28a59":{declaration:`interface OutlineStyle extends FillStyle {
  readonly stroke?: string
  readonly strokeWidth?: number
}`,relatedTypes:[`type:683519d687fd2c7e`]},"type:4310e5875dc90516":{declaration:`export type OverlayView<Data> =
  | {
      readonly open: false
      readonly ready: false
      readonly data: undefined
    }
  | {
      readonly open: boolean
      readonly ready: true
      readonly data: Data
      readonly source?: ActionSource | undefined
    }`,relatedTypes:[`action-source`],typeSummary:`{ open: false, ready: false, data } | { open, ready: true, data, source? }`},"type:ec1962c001879a01":{declaration:`export interface OverlayFeedback extends OverlayFeedbackState {
  readonly source?: ActionSource | undefined
  readonly binding?: symbol | undefined
  readonly startedAt: number
}`,relatedTypes:[`overlay-feedback-state`,`action-source`]},"type:bfb9b5fb96fcdb08":{declaration:`interface OverlayPort {
  available(): boolean
  presented(): boolean
  /** Built-in feedback text of the attached root, used when the controller's own \`messages\` has none; English otherwise. */
  message?(key: 'loading' | 'loadFailed'): string
}`,relatedTypes:[]},"type:8498052ed3587cc8":{declaration:`export interface OrderedSeriesDatum<
  ID extends StableID = StableID
> extends PointChartDatum<ID> {}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c5de0491dee23981`]},"type:a30b4fc88e119d44":{declaration:`interface Options {
  readonly libraryOptions?: Readonly<Record<string, unknown>>
}`,description:`검증 라이브러리에 전달할 추가 설정을 담습니다.`,relatedTypes:[]}}})))()}n();export{t as default};