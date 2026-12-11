import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={"use-action-binding":{signature:{code:`declare function useActionBinding(options: {
  pending: MaybeRefOrGetter<boolean>
  canInvoke?: MaybeRefOrGetter<boolean>
  invoke(source?: ActionSource): void | PromiseLike<unknown>
}): ActionBinding`},relatedTypes:[`action-source`,`action-binding`]},"use-async-action":{signature:{code:`declare function useAsyncAction<Input, Result>(
  work: AsyncWork<Input, Result>,
  onStatusChange?: (change: AsyncActionStatusChange<Awaited<Result>>) => void
): {
  state: import('vue').ComputedRef<AsyncActionState<Awaited<Result>>>
  run: (input: Input) => Promise<AsyncActionOutcome<Awaited<Result>>>
  cancel: (reason?: unknown) => void
}`},relatedTypes:[`async-work`,`async-action-status-change`,`async-action-state`,`async-action-outcome`]},"use-chart":{signature:{code:`declare function useChart<ID extends StableID>(
  options: UseChartOptions<ID>
): UseChartResult<ID>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:375d4b44e376f9db`,`type:9bbd0250d4377123`]},"use-chart-axis-selector":{signature:{code:`declare function useChartAxisSelector<ID extends StableID, Selected>(
  id: ID,
  selector: ChartAxisSelectorFunction<ID, Selected>,
  options?: ChartSelectorOptions<Selected>
): Readonly<ShallowRef<Selected>>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:2517dcb81f51fb72`,`type:5bfc4d4223f6bfd6`]},"use-chart-context":{signature:{code:`declare function useChartContext<ID extends StableID = StableID>(): ChartContext<ID>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:0c751c40a8af20f8`]},"use-chart-layer-selector":{signature:{code:`declare function useChartLayerSelector<ID extends StableID, Selected>(
  id: ID,
  selector: ChartLayerSelectorFunction<ID, Selected>,
  options?: ChartSelectorOptions<Selected>
): Readonly<ShallowRef<Selected>>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:af84bb9e6774ac82`,`type:5bfc4d4223f6bfd6`]},"use-chart-selector":{signature:{code:`declare function useChartSelector<ID extends StableID, Selected>(
  selector: ChartSelectorFunction<ID, Selected>,
  options?: ChartSelectorOptions<Selected>
): Readonly<ShallowRef<Selected>>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:3696597d1c4f8a07`,`type:5bfc4d4223f6bfd6`]},"use-command-palette":{signature:{code:`declare function useCommandPalette<Item extends CommandPaletteItem>(
  options: CommandPaletteOptions<Item>
): ComputedRef<CommandPaletteResult<Item>[]>`},description:"`groups`, `query`, `active`를 받아 각 그룹의 `items`, `status`, `retry`를 계산합니다. 검색 입력과 결과 목록의 렌더링을 직접 구성할 때 사용합니다.",relatedTypes:[`command-palette-item`,`command-palette-options`,`command-palette-result`]},"use-component-event":{signature:{code:`declare function useComponentEvent<
  const Source extends ComponentSource,
  const Name extends string,
  Selection
>(
  component: Source,
  name: Name & ObservableName<Source>,
  options: EventOptions<EventArgs<Source, Name>> & {
    select: (...args: EventArgs<Source, Name>) => Selection
  }
): EventBinding<Name, EventArgs<Source, Name>, Selection>

declare function useComponentEvent<
  const Source extends ComponentSource,
  const Name extends string
>(
  component: Source,
  name: Name & ObservableName<Source>,
  options?: EventOptions<EventArgs<Source, Name>> & {
    select?: never
  }
): EventBinding<Name, EventArgs<Source, Name>, EventValue<EventArgs<Source, Name>>>`,notes:[`컴포넌트와 이벤트 이름으로 bindings를 만들고 v-bind에 넘깁니다. latest는 최근 이벤트의 단일 인자 또는 인자 튜플을 담습니다.`]},description:`v-bind로 이벤트를 연결하고 select가 반환하는 최신 값을 읽기 전용 ref로 받습니다.`,relatedTypes:[`type:29f71ecfca6fb352`,`type:55413069e5d38957`,`type:95af31625651fe7f`,`type:8c7c4299c88b2b9c`,`type:edf9df8a766fa84e`,`type:3ded5ca2f5cb4b88`]},"use-confirm":{signature:{code:`declare function useConfirm(): {
  confirm: (options: ConfirmOptions) => Promise<boolean>
}`},relatedTypes:[`confirm-options`]},"use-data-grid":{signature:{code:`declare function useDataGrid<
  const Source extends SourceResolver,
  LeafCells extends object = DataTableLeafCellsFromSource<Source>,
  GroupCells extends object = DataTableGroupCellsFromSource<Source>
>(options: UseDataGridOptions<Source>): DataGridController<LeafCells, GroupCells>`},relatedTypes:[`type:a836dba4ac7d5f8f`,`type:ac611a928c68a5b3`,`type:b373decbc4af3604`,`type:9e84428abbcea83f`,`type:a36841e70fc88517`]},"use-data-grid-context":{signature:{code:`declare function useDataGridContext(): DataGridContextValue`},relatedTypes:[`type:ec96684b97f071ae`]},"use-data-source":{signature:{code:`declare function useDataSource<Query, Result>(
  source: MaybeRefOrGetter<DataSource<Query, Result>>,
  options?: DataSourceOptions<Query, Awaited<Result>>
): DataController<Query, Awaited<Result>>`},relatedTypes:[`data-source`,`data-source-options`,`data-controller`]},"use-data-table":{signature:{code:`declare function useDataTable<
  const Source extends SourceResolver,
  LeafCells extends object = DataTableLeafCellsFromSource<Source>,
  GroupCells extends object = DataTableGroupCellsFromSource<Source>
>(options: UseDataTableOptions<Source>): DataTableController<LeafCells, GroupCells>`},description:`데이터 소스의 정렬, 필터, 페이지 요청을 처리합니다. 로컬 행은 DataTable의 data로 전달할 수 있습니다.`,relatedTypes:[`type:a836dba4ac7d5f8f`,`type:ac611a928c68a5b3`,`type:b373decbc4af3604`,`type:1ae9ee944ef919db`,`type:b779e2fe4aa67e12`]},"use-data-table-context":{signature:{code:`declare function useDataTableContext(): DataTableContextValue`},relatedTypes:[`type:1104c955872f3f37`]},"use-data-tree-grid":{signature:{code:`declare function useDataTreeGrid<
  const Source extends SourceResolver,
  LeafCells extends object = DataTableLeafCellsFromSource<Source>,
  GroupCells extends object = DataTableGroupCellsFromSource<Source>
>(
  options: UseDataTreeGridOptions<Source>
): DataTreeGridController<LeafCells, GroupCells>`},relatedTypes:[`type:a836dba4ac7d5f8f`,`type:ac611a928c68a5b3`,`type:b373decbc4af3604`,`type:60c0244a136783d1`,`type:2da76d79e71bedad`]},"use-data-tree-grid-context":{signature:{code:`declare function useDataTreeGridContext(): DataTreeGridContextValue`},relatedTypes:[`type:edfdcfae98805144`]},"use-file-upload":{signature:{code:`declare function useFileUpload<T extends FileMetadata, Receipt = unknown>(
  options: UseFileUploadOptions<T, Receipt>
): UseFileUploadReturn<T, Receipt>`},description:`단일 파일과 업로드 어댑터를 연결해 진행 상태와 동작을 제공합니다.`,relatedTypes:[`type:36de60440893dd9f`,`type:ce29ce655b7e774b`,`type:9ea25cab1c445eda`]},"use-file-upload-group":{signature:{code:`declare function useFileUploadGroup<
  const ID extends StableID,
  T extends FileMetadata,
  Receipt = unknown
>(
  options: UseFileUploadGroupOptions<ID, T, Receipt>
): UseFileUploadGroupReturn<ID, T, Receipt>`},description:`여러 파일의 업로드 상태와 동시 실행을 그룹 단위로 제어합니다.`,relatedTypes:[`type:a807f85bc3d02e54`,`type:36de60440893dd9f`,`type:6c7147d005709ff9`,`type:adf19c6db665205f`]},"use-form-control":{signature:{code:`declare function useFormControl(
  registration: FormControlRegistration,
  flags?: {
    readonly [Key in keyof FormFieldDefaults]?: FormFieldDefaults[Key] | undefined
  }
): {
  participating: boolean
  controlProps: import('vue').ComputedRef<Readonly<Record<string, unknown>>>
  refreshValue?: (mode?: 'value' | 'baseline') => void
  flags: import('vue').ComputedRef<{
    disabled: boolean
    readonly: boolean
    required: boolean
  }>
}`},relatedTypes:[`form-control-registration`,`form-control-flags`]},"use-fullscreen":{signature:{code:`declare function useFullscreen(options: UseFullscreenOptions): UseFullscreenReturn`},description:`지정한 요소의 브라우저 전체 화면 상태를 읽고 진입과 종료를 요청합니다.`,relatedTypes:[`fullscreen-options`,`type:0ff2842dbabb1fd1`]},"use-infinite-scroll":{signature:{code:`declare function useInfiniteScroll(
  scroll: ScrollAreaController,
  options: InfiniteScrollOptions
): {
  loading: import('vue').ComputedRef<boolean>
  failure: import('vue').ComputedRef<{
    cause: unknown
  } | null>
  canLoadMore: import('vue').ComputedRef<boolean>
  loadMore: () => Promise<boolean>
  reset: () => void
}`},description:`useScrollArea와 DataSource를 연결하고 edge와 distance로 조회 위치를 정합니다. source.read는 edge와 signal을 받습니다.`,relatedTypes:[`scroll-area-controller`,`infinite-scroll-options`]},"use-media-gesture":{signature:{code:`declare function useMediaGesture(
  options: UseMediaGestureOptions
): UseMediaGestureReturn`},description:`드래그와 핀치에서 포인터의 이전 위치와 현재 위치를 받습니다. 콘텐츠의 위치와 배율은 호출부에서 계산합니다.`,relatedTypes:[`media-gesture-options`,`type:a99785236ad7f336`]},"use-overlay":{signature:{code:`declare function useOverlay<Input, Data>(
  options: OverlayOptions<Input, Data>
): OverlayController<Input, Awaited<Data>>`},relatedTypes:[`overlay-options`,`overlay-controller`]},"use-scroll-area":{signature:{code:`declare function useScrollArea(
  target: ScrollElement,
  options?: ScrollAreaOptions
): ScrollAreaController`},description:`기존 스크롤 요소를 연결합니다. 크기가 바뀌는 콘텐츠 요소를 함께 넘기거나 refresh()로 직접 새로 측정할 수 있습니다.`,relatedTypes:[`scroll-area-controller`,`type:ef9c8bb75e44383b`,`scroll-area-options`,`scroll-state`,`type:759245c04658bc04`,`scroll-edge`,`scroll-to-element-options`]},"use-scroll-spy":{signature:{code:`declare function useScrollSpy(options?: ScrollSpyOptions): {
  activeId: Readonly<import('vue').Ref<string | null, string | null>>
  sectionProgress: Readonly<import('vue').Ref<number, number>>
  headings: import('vue').ComputedRef<readonly ScrollSpyHeading[]>
  error: Readonly<
    import('vue').ShallowRef<
      import('@sectile/dom/scroll-spy').ScrollSpyErrorCode | undefined
    >
  >
  refresh: () => void
  scrollToSection: (
    id: string,
    { behavior, focus }?: ScrollToSectionOptions
  ) => boolean
  markTarget: (id: string) => void
}`},relatedTypes:[`scroll-spy-options`,`scroll-spy-heading`,`type:eb5175f2f133d50d`,`scroll-to-section-options`]},"use-shared-overlay":{signature:{code:`declare function useSharedOverlay<Value>(options?: {
  readonly open?: Ref<boolean>
}): SharedOverlayController<Value>`},description:`여러 트리거에서 한 패널을 공유합니다. 닫히는 동안 마지막 값과 기준 요소를 유지합니다.`,relatedTypes:[`shared-overlay-controller`]},"use-shortcuts":{signature:{code:`declare function useShortcuts(
  shortcuts: MaybeRefOrGetter<Shortcuts>,
  { target, primaryModifier, enabled }?: ShortcutsOptions
): () => void`},description:"`Mod+K`는 <kbd>Ctrl+K</kbd> 또는 <kbd>⌘+K</kbd>에 반응합니다. `Primary+Code:KeyZ`는 플랫폼 기본 보조키와 물리 키 위치를 사용합니다. 안쪽 `target`이 우선합니다. 모달 뒤의 단축키 묶음은 `enabled: () => !dialog.value?.open`으로 일시 중지할 수 있습니다. Vue 스코프가 끝나거나 반환 함수를 호출하면 등록을 해제합니다.",relatedTypes:[`shortcuts`,`shortcuts-options`]},"use-temporal-display":{signature:{code:`declare function useTemporalDisplay(): {
  locale: import('vue').ComputedRef<string>
  year: (value: Year) => string
  yearMonth: (value: YearMonth) => string
  month: (value: YearMonth) => string
  day: (value: DateValue) => string
  weekday: (value: DateValue) => string
  yearRange(start: Year | undefined, end: Year | undefined): string
  date(value: DateValue): string
  dateTime(value: DateTimeValue): string
  time(value: TimeValue): string
}`},description:`사용자 정의 달력 슬롯과 선택값 표시에도 같은 로케일과 서식을 적용합니다.`,relatedTypes:[`type:c3997fe8e1eb6847`,`type:444455bee93e8341`,`date-value`,`date-time-value`,`time-value`]},"use-temporal-formatter":{signature:{code:`declare function useTemporalFormatter(): ComputedRef<TemporalFormatter | undefined>`},relatedTypes:[`type:d90bb3a8bdd53dbf`]},"use-temporal-reference-date":{signature:{code:`declare function useTemporalReferenceDate(): ComputedRef<DateValue>`},relatedTypes:[`date-value`]},"use-toast":{signature:{code:`declare function useToast(): UseToastReturn`},relatedTypes:[`type:f6f6b51c8ab620c1`]},"use-virtualizer":{signature:{code:`declare function useVirtualizer<State, ID extends StableID, Measurement, Mutation>(
  options: UseVirtualizerOptions<State, ID, Measurement, Mutation>
): UseVirtualizerReturn<State, ID, Measurement, Mutation>`},relatedTypes:[`type:a807f85bc3d02e54`,`type:00eb284a8363d8e2`,`type:974776c644b6a1ce`]},"type:0afbf3773a8591a5":{declaration:`export interface UIButtonProps extends LinkPrefetchProps {
  id?: string | undefined
  type?: 'button' | 'reset' | 'submit'
  disabled?: boolean
  loading?: boolean
  action?: ActionBinding | undefined
  block?: boolean
  label?: string | undefined
  icon?: Component | undefined
  trailingIcon?: Component | undefined
  variant?: 'solid' | 'soft' | 'outline' | 'ghost'
  size?: ControlSize
  layout?: ButtonLayout | undefined
  href?: string | undefined
  to?: LinkDestination | undefined
  target?: string | undefined
  rel?: string | undefined
  download?: string | boolean | undefined
  external?: boolean
}`,relatedTypes:[`type:c6139476af318fdb`,`action-binding`,`control-size`,`button-layout`,`type:00d819cd5eb6c4fd`],typeSummary:`{ id?, type?: 'button' | 'reset' | 'submit', disabled?, loading?, action?, block?, label?, icon?, … }`},"type:375d4b44e376f9db":{declaration:`export type UseChartOptions<ID extends StableID = StableID> =
  UseChartStateOptions<ID> &
    (
      | {
          readonly model: ChartReactiveModel<ID>
          readonly definition?: never
          readonly viewCapabilities?: never
        }
      | {
          readonly model?: never
          readonly definition: ChartReactiveDefinition<ID>
          readonly viewCapabilities?: MaybeRefOrGetter<
            readonly ChartAxisViewCapability<ID>[]
          >
        }
    )`,relatedTypes:[`type:a807f85bc3d02e54`,`type:3e7613fd470607ed`,`type:fa167728df9c6b8e`,`type:db0ab33675312380`,`type:45dd9ca2562492f2`],typeSummary:`UseChartStateOptions<ID> & ({ model, definition?, viewCapabilities? } | { model?, definition, viewCapabilities? })`},"type:9bbd0250d4377123":{declaration:`export interface UseChartResult<ID extends StableID = StableID> {
  readonly controller: ChartController<ID>
  readonly snapshot: ShallowRef<RevisionSnapshot<ChartState<ID>>>
  readonly projection: ShallowRef<ChartProjection<ID> | null>
  readonly connection: ShallowRef<DOMChartConnection<ID> | null>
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
  dispatch(
    event: ChartEvent<ID>,
    expectedRevision?: number
  ): ChartResult<{
    readonly snapshot: RevisionSnapshot<ChartState<ID>>
    readonly commands: readonly ChartCommand<ID>[]
  }>
  syncControlledValues(): ChartResult<RevisionSnapshot<ChartState<ID>>>
  dispose(): void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:8ad467965968004b`,`type:884b64a1fb0a6785`,`type:9e7641985c2136c7`,`type:15deb31be160b355`,`type:1b37e372eccef21b`,`type:56b3369198516c78`,`type:a4938276f1f90f6a`,`type:07f700769b001325`,`type:45dd9ca2562492f2`,`type:83373a4f54e31114`,`type:25c74ff8176a6757`,`type:3fa74029e5f5d2b0`],typeSummary:`{ controller, snapshot, projection, connection, replaceModel(), replaceDefinition(), applyPatch(), dispatch(), … }`},"type:2ace8acb274ac5fe":{declaration:`interface UIChartComponent {
  new <ID extends string | number = string | number>(
    props: ChartProps<ID>
  ): {
    $props: ChartProps<ID>
    $slots: {
      default?: (scope: ChartRootSlotProps<ID>) => VNodeChild
      tooltip?: (datum: ChartTooltipDatum<ID>) => VNodeChild
    }
    readonly controller: ShallowRef<ChartRootSlotProps<ID>['controller']>
    getCanvas(): HTMLCanvasElement | null
    getDeclarationDiagnostics: ChartInstance['getDeclarationDiagnostics']
    refresh: ChartInstance['refresh']
  }
}`,relatedTypes:[`type:94e403f5fd3ed9ef`,`type:79fcb6a93a062908`,`chart-tooltip-datum`,`type:e925b0f83493c087`],typeSummary:`{ … }`},"type:ce29ce655b7e774b":{declaration:`export interface UseFileUploadOptions<T extends FileMetadata, Receipt = unknown> {
  readonly file: MaybeRefOrGetter<T>
  /** Functions are adapters, never getters; use a ref for reactive replacement. */
  readonly adapter:
    | FileUploadAdapter<NoInfer<T>, Receipt>
    | Readonly<Ref<FileUploadAdapter<NoInfer<T>, Receipt>>>
  readonly active?: MaybeRefOrGetter<boolean>
  /** Starts the upload after render whenever it is ready and queued, including after \`reset()\`. */
  readonly autoStart?: MaybeRefOrGetter<boolean>
  readonly onCleanupError?: (error: unknown) => void
}`,relatedTypes:[`type:36de60440893dd9f`,`file-upload-adapter`],typeSummary:`{ file, adapter, active?, autoStart?, onCleanupError?() }`},"type:9ea25cab1c445eda":{declaration:`export interface UseFileUploadReturn<
  T extends FileMetadata,
  Receipt = unknown
> extends UploadActions<T, Receipt> {
  readonly snapshot: Readonly<
    ShallowRef<FileUploadSnapshot<T, Receipt> | undefined>
  >
  /** Connection admission failure, not transport failure (which belongs to snapshot state). */
  readonly error: Readonly<
    ShallowRef<SectileError<FileUploadHostErrorCode> | undefined>
  >
  readonly ready: Readonly<ShallowRef<boolean>>
}`,relatedTypes:[`type:36de60440893dd9f`,`type:726f39142729ff44`,`type:321c6897b62b3c90`,`type:cf4337478b28377d`,`type:46d616f63e811b40`],typeSummary:`{ snapshot, error, ready }`},"type:6c7147d005709ff9":{declaration:`export interface UseFileUploadGroupOptions<
  ID extends StableID,
  T extends FileMetadata,
  Receipt = unknown
> {
  readonly items: MaybeRefOrGetter<readonly FileUploadItem<ID, T>[]>
  readonly adapter:
    | FileUploadAdapter<NoInfer<T>, Receipt>
    | Readonly<Ref<FileUploadAdapter<NoInfer<T>, Receipt>>>
  readonly concurrency?: MaybeRefOrGetter<number>
  readonly maxFiles?: number
  readonly active?: MaybeRefOrGetter<boolean>
  readonly onCleanupError?: (error: unknown) => void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:36de60440893dd9f`,`type:de274fd51761f73a`,`file-upload-adapter`],typeSummary:`{ items, adapter, concurrency?, maxFiles?, active?, onCleanupError?() }`},"type:adf19c6db665205f":{declaration:`export interface UseFileUploadGroupReturn<
  ID extends StableID,
  T extends FileMetadata,
  Receipt = unknown
> {
  readonly snapshot: Readonly<ShallowRef<FileUploadGroupSnapshot<ID> | undefined>>
  readonly error: Readonly<
    ShallowRef<SectileError<FileUploadGroupErrorCode> | undefined>
  >
  readonly ready: Readonly<ShallowRef<boolean>>
  /** Read an admitted item without registering a scoped subscription. */
  getItem(id: ID): FileUploadItemSnapshot<T, Receipt> | undefined
  start(
    ids?: readonly ID[]
  ): Result<FileUploadGroupSnapshot<ID>, FileUploadGroupErrorCode>
  cancel(
    ids?: readonly ID[]
  ): Result<FileUploadGroupSnapshot<ID>, FileUploadGroupErrorCode>
  reset(
    ids?: readonly ID[]
  ): Result<FileUploadGroupSnapshot<ID>, FileUploadGroupErrorCode>
  /** Register in the current Vue scope; only this key's changes publish to the ref. */
  useItem(
    id: MaybeRefOrGetter<ID>
  ): Readonly<ShallowRef<FileUploadItemSnapshot<T, Receipt> | undefined>>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:36de60440893dd9f`,`type:91ddb91986a2a917`,`type:cf4337478b28377d`,`type:0b4814c06414746c`,`type:b5a1834077db341b`,`type:d92f39c85a24b151`],typeSummary:`{ snapshot, error, ready, getItem(), start(), cancel(), reset(), useItem() }`},"type:902286e8186654f9":{declaration:`type UploadStatus = FileUploadState['status'] | null`,relatedTypes:[`type:b89caae45c92869b`]},"type:dd45cd2d52546294":{declaration:`interface UploadDetail {
  readonly file: File
  readonly attempt: FileUploadAttempt | null
}`,relatedTypes:[`type:c7561880fc0a05f0`]},"type:a99785236ad7f336":{declaration:`export interface UseMediaGestureReturn extends MediaGestureMethods {
  /** Native connection admission failure; undefined before mount and while inactive. */
  readonly error: Readonly<ShallowRef<MediaGestureErrorCode | undefined>>
}`,relatedTypes:[`type:e5d4f1e26d66a88c`,`type:42d780fda1127f8a`]},"type:0ff2842dbabb1fd1":{declaration:`export interface UseFullscreenReturn extends FullscreenMethods {
  /** Undefined before mount, while inactive, and after the owning scope retires. */
  readonly snapshot: Readonly<ShallowRef<FullscreenSnapshot | undefined>>
  /** Connection admission failure, not the result of enter/exit/refresh. */
  readonly error: Readonly<ShallowRef<FullscreenErrorCode | undefined>>
}`,relatedTypes:[`type:467a9f932086b1b6`,`fullscreen-snapshot`,`fullscreen-error-code`]},"type:f6f6b51c8ab620c1":{declaration:`export interface UseToastReturn {
  readonly toasts: ComputedRef<readonly ToastItem<string>[]>
  readonly paused: ComputedRef<boolean>
  toast(input: ToastInput<string>): void
  update(id: string, toast: Partial<Omit<ToastInput<string>, 'id'>>): void
  dismiss(id: string): void
  dismissAll(): void
}`,relatedTypes:[`type:2097ff4b278f8cbe`,`type:504db1ae1cc7e11c`]},"type:1ae9ee944ef919db":{declaration:`export interface UseDataTableOptions<
  Source extends SourceResolver = DataTableSourceResolver
> {
  readonly source: Source
  readonly sourceKey?: DataTableReactiveInput<string>
  readonly limits?: Partial<TabularLimits>
  readonly initialView?: DataTableSourceResponse<Source>
  readonly onSourceError?: DataTableSourceErrorHandler
  readonly onSourceStatusChange?: DataTableStatusChangeHandler
  readonly query?: DataTableWritableRef<DataTableQuery>
  readonly defaultQuery?: DataTableQuery
  readonly onQueryChange?: DataTableQueryChangeHandler
  readonly rowSelection?: DataTableWritableRef<DataTableRowSelection>
  readonly defaultRowSelection?: DataTableRowSelection
  readonly onRowSelectionChange?: DataTableRowSelectionChangeHandler
  readonly columnState?: DataTableWritableRef<DataTableColumnState>
  readonly defaultColumnState?: DataTableColumnState
  readonly onColumnStateChange?: DataTableColumnStateChangeHandler
  readonly accessState?: DataTableWritableRef<DataTableAccessState>
  readonly defaultAccessState?: DataTableAccessState
  readonly onAccessStateChange?: DataTableAccessStateChangeHandler
  readonly expansion?: DataTableWritableRef<readonly DataTableGroupID[]>
  readonly defaultExpansion?: readonly DataTableGroupID[]
  readonly onExpansionChange?: DataTableExpansionChangeHandler
  readonly columnSizeState?: DataTableWritableRef<Readonly<Record<string, number>>>
  readonly defaultColumnSizeState?: Readonly<Record<string, number>>
  readonly onColumnSizeStateChange?: DataTableColumnSizeChangeHandler
}`,relatedTypes:[`type:a836dba4ac7d5f8f`,`type:b4dfeebd88ddb3c0`,`type:c0b4bd8a05c009f7`,`type:e9ec36f9f786ca0f`,`type:6960dab7d19fdea7`,`type:12bb8cc3d6ff06bb`,`type:17a7f0a5b47f88e6`,`type:4e9c2d1cc1e6ba7a`,`type:93fcb7e5b76c57f5`,`type:c05f82125df010b9`,`type:4dea590ccd850536`,`type:5ef3af091c24fce0`,`type:1ad6427216ae4399`,`type:793bb0dca6c0ce22`,`type:fd32314e408df3de`,`type:30c565556186f9a8`,`type:6110ed26cca18bce`,`type:a80e0f0c3aca5774`,`type:bd77087fb8ba618d`],typeSummary:`{ source, sourceKey?, limits?, initialView?, onSourceError?, onSourceStatusChange?, query?, defaultQuery?, … }`},"type:9e84428abbcea83f":{declaration:`export interface UseDataGridOptions<
  Source extends SourceResolver = DataGridSourceResolver
> {
  readonly source: Source
  readonly sourceKey?: DataTableReactiveInput<string>
  readonly limits?: Partial<TabularLimits>
  readonly initialView?: DataGridSourceResponse<Source>
  readonly onSourceError?: DataGridSourceErrorHandler
  readonly onSourceStatusChange?: DataGridStatusChangeHandler
  readonly query?: DataTableWritableRef<DataGridQuery>
  readonly defaultQuery?: DataGridQuery
  readonly onQueryChange?: DataGridQueryChangeHandler
  readonly rowSelection?: DataTableWritableRef<DataGridRowSelection>
  readonly defaultRowSelection?: DataGridRowSelection
  readonly onRowSelectionChange?: DataGridRowSelectionChangeHandler
  readonly columnState?: DataTableWritableRef<DataGridColumnState>
  readonly defaultColumnState?: DataGridColumnState
  readonly onColumnStateChange?: DataGridColumnStateChangeHandler
  readonly accessState?: DataTableWritableRef<DataGridAccessState>
  readonly defaultAccessState?: DataGridAccessState
  readonly onAccessStateChange?: DataGridAccessStateChangeHandler
  readonly cursor?: DataTableWritableRef<DataGridCursorState>
  readonly defaultCursor?: DataGridCursorState
  readonly onCursorChange?: DataGridCursorChangeHandler
  readonly editState?: DataTableWritableRef<DataGridEditState>
  readonly defaultEditState?: DataGridEditState
  readonly onEditStateChange?: DataGridEditStateChangeHandler
  readonly columnSizeState?: DataTableWritableRef<Readonly<Record<string, number>>>
  readonly defaultColumnSizeState?: Readonly<Record<string, number>>
  readonly onColumnSizeStateChange?: DataGridColumnSizeChangeHandler
  readonly isCellDisabled?: SemanticDataGridOptions['isCellDisabled']
}`,relatedTypes:[`type:a836dba4ac7d5f8f`,`type:6d8ec856a7aabbfd`,`type:c0b4bd8a05c009f7`,`type:e9ec36f9f786ca0f`,`type:a3158c96f587f14d`,`type:0ae6107822e58f34`,`type:f90292ff0aa4f7aa`,`type:4e9c2d1cc1e6ba7a`,`type:92c6ee9f118b95f6`,`type:820f37c2a7749f81`,`type:e3389deab22aa1b8`,`type:278db3d1ca2561aa`,`type:1397dd7e572506a6`,`type:6606f54882ad011b`,`type:8bd0af023041f9cf`,`type:21c9c78102551781`,`type:e864c43e45c167c0`,`type:47c78933cc9e2c45`,`type:2db37c917ce3a6e3`,`type:258f6cc565cdd94a`,`type:58917b8642b30945`,`type:06bdd4b6b236a3d2`],typeSummary:`{ source, sourceKey?, limits?, initialView?, onSourceError?, onSourceStatusChange?, query?, defaultQuery?, … }`},"type:60c0244a136783d1":{declaration:`export interface UseDataTreeGridOptions<
  Source extends SourceResolver = DataTreeGridSourceResolver
> {
  readonly source: Source
  readonly sourceKey?: DataTableReactiveInput<string>
  readonly limits?: Partial<TabularLimits>
  readonly initialView?: DataTreeGridSourceResponse<Source>
  readonly onSourceError?: DataTreeGridSourceErrorHandler
  readonly onSourceStatusChange?: DataTreeGridStatusChangeHandler
  readonly query?: DataTableWritableRef<DataTreeGridQuery>
  readonly defaultQuery?: DataTreeGridQuery
  readonly onQueryChange?: DataTreeGridQueryChangeHandler
  readonly rowSelection?: DataTableWritableRef<DataTreeGridRowSelection>
  readonly defaultRowSelection?: DataTreeGridRowSelection
  readonly onRowSelectionChange?: DataTreeGridRowSelectionChangeHandler
  readonly columnState?: DataTableWritableRef<DataTreeGridColumnState>
  readonly defaultColumnState?: DataTreeGridColumnState
  readonly onColumnStateChange?: DataTreeGridColumnStateChangeHandler
  readonly accessState?: DataTableWritableRef<DataTreeGridAccessState>
  readonly defaultAccessState?: DataTreeGridAccessState
  readonly onAccessStateChange?: DataTreeGridAccessStateChangeHandler
  readonly expansion?: DataTableWritableRef<readonly DataTreeGridGroupID[]>
  readonly defaultExpansion?: readonly DataTreeGridGroupID[]
  readonly onExpansionChange?: DataTreeGridExpansionChangeHandler
  readonly cursor?: DataTableWritableRef<DataTreeGridCursorState>
  readonly defaultCursor?: DataTreeGridCursorState
  readonly onCursorChange?: DataTreeGridCursorChangeHandler
  readonly editState?: DataTableWritableRef<DataTreeGridEditState>
  readonly defaultEditState?: DataTreeGridEditState
  readonly onEditStateChange?: DataTreeGridEditStateChangeHandler
  readonly columnSizeState?: DataTableWritableRef<Readonly<Record<string, number>>>
  readonly defaultColumnSizeState?: Readonly<Record<string, number>>
  readonly onColumnSizeStateChange?: DataTreeGridColumnSizeChangeHandler
  readonly isCellDisabled?: SemanticDataTreeGridOptions['isCellDisabled']
}`,relatedTypes:[`type:a836dba4ac7d5f8f`,`type:c303e0f61885e404`,`type:c0b4bd8a05c009f7`,`type:e9ec36f9f786ca0f`,`type:0b90df0a1f018a11`,`type:80b4127c08a6a981`,`type:8fe067182f3c1d29`,`type:4e9c2d1cc1e6ba7a`,`type:54db70f8d31351fb`,`type:3c860a95bd3dc610`,`type:357cd2b1fa668030`,`type:cc13c8e936858c0d`,`type:d2ad40a16fd640ca`,`type:3f7f2874d8be1bc0`,`type:7f2fa007fcb0ecae`,`type:e3f07df07b7589ba`,`type:55a72f289dc656b8`,`type:00500af60ee6cb35`,`type:2315c3b0cbe9051e`,`type:a5e15435118cfb72`,`type:0a6a0a3ca4c69735`,`type:d0db0de1f38a0edf`,`type:9efe6b4414baea58`,`type:b4b889816d66abc2`],typeSummary:`{ source, sourceKey?, limits?, initialView?, onSourceError?, onSourceStatusChange?, query?, defaultQuery?, … }`},"type:a6995ed8aeba7026":{declaration:`export interface UnitRegistry {
  readonly units: readonly UnitDefinition[]
  get(id: UnitID): UnitDefinition | null
  compatible(left: UnitID, right: UnitID): boolean
  parse(expression: string): Result<UnitExpression>
  convert(
    value: string,
    from: UnitID,
    to: UnitID,
    options?: UnitConversionOptions
  ): Result<UnitConversion>
  convertExpression(
    value: string,
    from: string | UnitExpression,
    to: UnitID,
    options?: UnitConversionOptions
  ): Result<UnitExpressionConversion>
}`,relatedTypes:[`type:eff7a51ba21d1e8d`,`type:0f21087d8121a715`,`type:d92f39c85a24b151`,`type:5164ecb59ce99699`,`type:e1988c32272bb7a1`,`type:3ff970bc75fc220b`,`type:17c48fd223d55b83`],typeSummary:`{ units, get(), compatible(), parse(), convert(), convertExpression() }`},"type:65b8d9b5abf1db91":{declaration:`export interface UnitSystemProfile {
  readonly id: string
  getDefaultUnit(canonicalUnit: UnitID): UnitID | null
  getUnits(canonicalUnit: UnitID): readonly UnitID[]
}`,relatedTypes:[`type:0f21087d8121a715`]},"type:00eb284a8363d8e2":{declaration:`export interface UseVirtualizerOptions<
  State,
  ID extends StableID,
  Measurement,
  Mutation
> {
  readonly state: Ref<State>
  readonly strategy: VirtualLayoutStrategy<State, ID, Measurement, Mutation>
  readonly scrollport?: ShallowRef<VirtualScrollport | null | undefined>
  readonly surface?: ShallowRef<HTMLElement | null | undefined>
  readonly overscan?: MaybeRefOrGetter<number | Partial<VirtualInsets> | undefined>
  readonly viewportInsets?: MaybeRefOrGetter<
    number | Partial<VirtualInsets> | undefined
  >
  readonly initialViewport?: VirtualRect
  readonly measure?: VirtualMeasurementResolver<State, ID, Measurement>
  readonly measureBatch?: VirtualMeasurementBatchResolver<State, ID, Measurement>
  readonly measureItems?: MaybeRefOrGetter<boolean | undefined>
  readonly readViewport?: VirtualViewportReader
  readonly writeScroll?: VirtualScrollWriter
  readonly environment?: VirtualizerEnvironment
  readonly onPlanChange?: (plan: VirtualLayoutPlan<ID>) => void
  readonly onStateChange?: (state: State) => void
  readonly onError?: VirtualizerErrorHandler
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:d0c650a01ff143f7`,`type:15d3a60f73e19c76`,`type:5c8c758235d116fa`,`type:e50848138b9bf81f`,`type:81d87565cc097ee6`,`type:a5d638d1c26eef29`,`type:a0f98c7928640e18`,`type:5438b3037efe4ee1`,`type:52aea13dc7eea6a8`,`type:1cc9dc4b3e03ab8a`,`type:ab873b3fd4a17587`],typeSummary:`{ state, strategy, scrollport?, surface?, overscan?, viewportInsets?, initialViewport?, measure?, … }`},"type:974776c644b6a1ce":{declaration:`export interface UseVirtualizerReturn<
  State,
  ID extends StableID,
  Measurement,
  Mutation
> {
  readonly scrollport: ShallowRef<VirtualScrollport | null | undefined>
  readonly surface: ShallowRef<HTMLElement | null | undefined>
  readonly plan: ShallowRef<VirtualLayoutPlan<ID> | null>
  readonly connection: ShallowRef<
    VirtualizerConnection<State, ID, Measurement, Mutation> | undefined
  >
  registerFrame(element: HTMLElement): () => void
  registerItem(element: HTMLElement, id: ID): () => void
  measure(
    measurements: readonly Measurement[]
  ): VirtualizerOperationResult<VirtualLayoutMutation<State>>
  mutate(
    mutation: Mutation,
    options?: VirtualizerMutationOptions
  ): VirtualizerOperationResult<VirtualLayoutMutation<State>>
  scrollTo(
    id: ID,
    alignment?: VirtualScrollAlignment
  ): VirtualizerOperationResult<VirtualPoint>
  refresh(): void
  refreshItemMeasurements(): void
  flush(): VirtualizerOperationResult<VirtualLayoutPlan<ID>>
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:15d3a60f73e19c76`,`type:1cc9dc4b3e03ab8a`,`type:b86e49211825f08e`,`type:1474feecd2dd0624`,`type:ca80e4d4ab734d64`,`type:39fe99fc12e4cec9`,`type:c509a3e87ce25e0d`,`type:4033ad359d8d074b`],typeSummary:`{ scrollport, surface, plan, connection, registerFrame(), registerItem(), measure(), mutate(), … }`},"type:3e7613fd470607ed":{declaration:`interface UseChartStateOptions<ID extends StableID> {
  readonly limits?: ChartLimits
  readonly activeDatum?: ChartWritableRef<ID | null>
  readonly defaultActiveDatum?: ID | null
  readonly cursor?: ChartWritableRef<ID | null>
  readonly defaultCursor?: ID | null
  readonly selection?: ChartWritableRef<ChartSelection<ID>>
  readonly defaultSelection?: ChartSelection<ID>
  readonly view?: ChartWritableRef<ChartViewState<ID> | null>
  readonly defaultView?: ChartViewState<ID> | null
  readonly onActiveDatumChange?: (value: ID | null) => void
  readonly onCursorChange?: (value: ID | null) => void
  readonly onSelectionChange?: (value: ChartSelection<ID>) => void
  readonly onViewChange?: (value: ChartViewState<ID> | null) => void
  readonly onCommand?: (command: ChartCommand<ID>) => void
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:c56b5ae7303dbd7c`,`type:56a15fb1fc8db876`,`type:a206f89c320da679`,`type:fd29b2e7bf9b487c`,`type:3fa74029e5f5d2b0`],typeSummary:`{ limits?, activeDatum?, defaultActiveDatum?, cursor?, defaultCursor?, selection?, defaultSelection?, view?, … }`},"type:726f39142729ff44":{declaration:`interface UploadActions<T extends FileMetadata, Receipt> {
  start(): Result<FileUploadSnapshot<T, Receipt>, FileUploadHostErrorCode>
  cancel(): Result<FileUploadSnapshot<T, Receipt>, FileUploadHostErrorCode>
  reset(): Result<FileUploadSnapshot<T, Receipt>, FileUploadHostErrorCode>
}`,relatedTypes:[`type:36de60440893dd9f`,`type:d92f39c85a24b151`,`type:321c6897b62b3c90`,`type:46d616f63e811b40`]},"type:0f21087d8121a715":{declaration:`export type UnitID = string`,relatedTypes:[]},"type:eff7a51ba21d1e8d":{declaration:`export interface UnitDefinition {
  readonly id: UnitID
  readonly symbol: string
  readonly aliases?: readonly string[]
  readonly dimension: Dimension
  readonly scale: UnitScalar
  readonly offset?: UnitScalar
}`,relatedTypes:[`type:0f21087d8121a715`,`type:217b3f9d1e2f7e61`,`type:b9fbc281cfa5058b`]},"type:5164ecb59ce99699":{declaration:`export interface UnitExpression {
  readonly source: string
  readonly dimension: Dimension
  readonly scale: UnitScalar
  readonly offset?: UnitScalar
  readonly resolvedUnit: UnitID | null
  readonly factors: readonly UnitExpressionFactor[]
}`,relatedTypes:[`type:217b3f9d1e2f7e61`,`type:b9fbc281cfa5058b`,`type:0f21087d8121a715`,`type:9c3f68f9cb285c6c`]},"type:e1988c32272bb7a1":{declaration:`export interface UnitConversionOptions {
  readonly precision?: number
  readonly rounding?: DecimalRounding
}`,relatedTypes:[`type:0b44cb5fca317d9d`]},"type:3ff970bc75fc220b":{declaration:`export interface UnitConversion {
  readonly value: string
  readonly from: UnitID
  readonly to: UnitID
}`,relatedTypes:[`type:0f21087d8121a715`]},"type:17c48fd223d55b83":{declaration:`export interface UnitExpressionConversion {
  readonly value: string
  readonly from: UnitExpression
  readonly to: UnitID
}`,relatedTypes:[`type:5164ecb59ce99699`,`type:0f21087d8121a715`]},"type:b9fbc281cfa5058b":{declaration:`export type UnitScalar = string | UnitRatio`,relatedTypes:[`type:5e35bd04822bbf12`]},"type:9c3f68f9cb285c6c":{declaration:`export interface UnitExpressionFactor {
  readonly unit: UnitID
  readonly exponent: number
}`,relatedTypes:[`type:0f21087d8121a715`]},"type:5e35bd04822bbf12":{declaration:`export interface UnitRatio {
  readonly numerator: string
  readonly denominator: string
}`,relatedTypes:[]}}})))()}n();export{t as default};