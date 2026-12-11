import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={editable:{members:[{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`id`,type:`string | undefined`,description:`컴포넌트 요소를 외부에서 참조할 때 사용할 id를 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`editable`,name:`disabled`}},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`model-value`,type:`string | undefined`,description:`마지막으로 확정한 텍스트를 연결합니다.`,guideNote:{guide:`editable`,name:`v-model`}},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 표시하고 편집을 막습니다.`,guideNote:{guide:`editable`,name:`readonly`}},{name:`default-value`,type:`string | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(_value: string) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`placeholder`,type:`string | undefined`,description:`값이 없을 때 기본 미리보기와 편집 입력에 표시할 문구입니다.`,guideNote:{guide:`editable`,name:`placeholder`,example:`basic-example`}},{name:`autocomplete`,type:`string | undefined`,description:`브라우저의 자동 완성에 사용할 입력 목적을 지정합니다.`},{name:`submit-on-blur`,type:`boolean | undefined`,description:`입력에서 포커스가 벗어날 때 값을 확정합니다.`,guideNote:{guide:`editable`,name:`submit-on-blur`}},{name:`@update:editing`,eventName:`update:editing`,type:`(_editing: boolean) => any`,description:`읽기와 편집 상태가 전환될 때 새 상태를 전달합니다.`},{name:`show-actions`,type:`boolean | undefined`,description:`편집 중에 저장 및 취소 버튼을 표시합니다.`,guideNote:{guide:`editable`,name:`show-actions`}},{name:`invalid-message`,type:`string | undefined`,description:`초안을 확정할 수 없을 때 편집 입력 아래에 표시할 문구입니다.`,guideNote:{guide:`editable`,name:`invalid-message`}},{name:`normalize`,type:`((draft: string) => string) | undefined`,description:`입력값을 확정하기 전에 정규화하는 함수를 지정합니다.`},{name:`validate`,type:`((draft: string) => boolean) | undefined`,description:`확정할 수 있는 초안인지 판단하는 함수입니다.`,guideNote:{guide:`editable`,name:`validate`}},{name:`allow-empty`,type:`boolean | undefined`,description:`편집 내용을 비운 상태로 저장할 수 있는지 지정합니다.`,guideNote:{guide:`editable`,name:`allow-empty`}}],methods:[]},"type:95af31625651fe7f":{declaration:`type EventOptions<Args extends unknown[]> = {
  onEvent?: (...args: Args) => void
}`,relatedTypes:[]},"type:8c7c4299c88b2b9c":{declaration:`type EventArgs<Source, Name extends string> = ListenerArgs<
  NamedKeysOnly<ComponentProps<ResolveComponent<Source>>>,
  ListenerKey<Name>
>`,relatedTypes:[`type:d23b2afb7ec86c9d`,`type:9c6faa8b9b18ad6f`,`type:f54006e51141b724`,`type:63571478f47b4b1a`,`type:7336dcbf602dcf53`]},"type:edf9df8a766fa84e":{declaration:`type EventBinding<Name extends string, Args extends unknown[], Value> = {
  latest: Readonly<ShallowRef<Value | undefined>>
  bindings: {
    [Key in ListenerKey<Name>]: (...args: Args) => undefined
  }
}`,relatedTypes:[`type:7336dcbf602dcf53`]},"type:3ded5ca2f5cb4b88":{declaration:`type EventValue<Args extends unknown[]> = Args extends [infer Value]
  ? Value
  : Readonly<Args> | (1 extends Args['length'] ? Args[0] : never)`,relatedTypes:[]},"type:14fd7e7bb73e98f5":{declaration:`type EmptyHandlers = Record<PropertyKey, never>`,description:`선언된 이벤트가 없는 컴포넌트는 빈 핸들러 객체를 사용합니다.`,relatedTypes:[]},"type:5e147c51d840d727":{declaration:`export type ExactVariantSlots<Variants, Slot> = {
  [Axis in keyof Variants]: {
    [Value in keyof Variants[Axis]]: Record<
      Exclude<keyof Variants[Axis][Value], Slot>,
      never
    >
  }
}`,relatedTypes:[]},"type:57ba6a794ac46290":{declaration:`type ExactVariantSettings<Slots extends Targets, Variants> = {
  [Axis in keyof Variants]: {
    [Value in keyof Variants[Axis]]: {
      [Slot in keyof Variants[Axis][Value] & keyof Slots]: ExactInputs<
        Variants[Axis][Value][Slot],
        SlotSettings<Slots[Slot]>
      > &
        ExactLocalCss<Slots[Slot], Variants[Axis][Value][Slot]>
    }
  }
}`,relatedTypes:[`type:03fc32bba566672e`,`type:a403856ba6e9a4c4`,`type:76e43be2eb873c6a`,`type:3f424dfe1d2d8a15`],typeSummary:`매핑 타입`},"type:a403856ba6e9a4c4":{declaration:`type ExactInputs<Value, Allowed> = Value &
  Record<Exclude<keyof Value, keyof Allowed>, never>`,relatedTypes:[]},"type:6f1ffd294fc1b0bb":{declaration:`type ExactStyleStates<Slots, State> = {
  [Slot in keyof State & keyof Slots]: ExactInputs<
    State[Slot],
    SlotState<Slots[Slot]>
  >
}`,relatedTypes:[`type:a403856ba6e9a4c4`,`type:776e3941cc7360f6`]},"type:9aebe6173c84ae94":{declaration:`export type Extent =
  | {
      readonly kind: 'exact'
      readonly value: number
    }
  | {
      readonly kind: 'estimated'
      readonly value: number
    }
  | {
      readonly kind: 'unknown'
      readonly fallback: number
    }`,relatedTypes:[]},"type:be29a9fdcdc20455":{declaration:`export interface ExtentIndexOptions {
  readonly maxItems?: number
}`,relatedTypes:[]},"type:65302c03e9c26494":{declaration:`export interface ExtentIndex {
  readonly size: number
  readonly totalExtent: number
  readonly maxItems: number
  extentAt(index: number): Extent | null
  slice(start: number, end: number): readonly Extent[] | null
  offsetAt(index: number): number | null
  indexAtOffset(offset: number): number | null
  locateOffset(offset: number): ExtentLocation | null
  update(updates: readonly ExtentUpdate[]): VirtualResult<ExtentIndex>
  splice(
    start: number,
    deleteCount: number,
    inserted?: readonly Extent[]
  ): VirtualResult<ExtentIndex>
  move(from: number, to: number, count?: number): VirtualResult<ExtentIndex>
}`,relatedTypes:[`type:9aebe6173c84ae94`,`type:8fa314d3d508e847`,`type:d87108c50a7abc49`,`type:283e73dd7f2537de`],typeSummary:`{ size, totalExtent, maxItems, extentAt(), slice(), offsetAt(), indexAtOffset(), locateOffset(), … }`},"type:97221ad639eeb96b":{declaration:`export type ErrorClass =
  | 'construction'
  | 'transition-rejection'
  | 'resource-rejection'
  | 'internal-invariant'`,relatedTypes:[]},"type:3f424dfe1d2d8a15":{declaration:`type ExactLocalCss<Target, Value> = Target extends {
  local: true
}
  ? Value extends {
      css: infer Css
    }
    ? {
        css: ExactInputs<Css, LocalStyle>
      }
    : unknown
  : unknown`,relatedTypes:[`type:a403856ba6e9a4c4`,`type:0515ae4906c74076`]},"type:8fa314d3d508e847":{declaration:`export interface ExtentLocation {
  readonly index: number
  readonly itemOffset: number
  readonly offsetWithin: number
  readonly extent: Extent
}`,relatedTypes:[`type:9aebe6173c84ae94`]},"type:d87108c50a7abc49":{declaration:`export interface ExtentUpdate {
  readonly index: number
  readonly extent: Extent
}`,relatedTypes:[`type:9aebe6173c84ae94`]},"type:a9320debc8d3e6b5":{declaration:"type EventName<Key> = Key extends `on${infer Name}` ? Uncapitalize<Name> : never",relatedTypes:[]},"type:f421f60fcbb9f6e2":{declaration:`export interface Expansion<ID extends StableID = StableID> {
  readonly ids: readonly ID[]
  readonly size: number
  has(id: ID): boolean
}`,relatedTypes:[`type:a807f85bc3d02e54`]}}})))()}n();export{t as default};