import{t as e}from"./DlJc-OQ_.js";var t;function n(){return(n=e((()=>{t={feed:{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`revision`,type:`number | undefined`,description:`목록 요청을 처리한 뒤 갱신합니다. 실패 후 동일한 목록으로 돌아갈 때도 대기 상태를 해제할 수 있습니다.`,guideNote:{guide:`feed`,name:`revision`}},{name:`request-generation`,type:`number | undefined`,description:`응답을 적용할 때 요청에서 받은 번호를 전달합니다. 같은 요청으로 추가한 이전 기록의 스크롤 위치를 복원합니다.`,guideNote:{guide:`feed`,name:`request-generation`}},{name:`default-highlighted-value`,type:`string | null | undefined`,description:`강조 항목을 외부에서 제어하지 않을 때 처음 강조할 값을 지정합니다.`},{name:`set-size`,type:`number | undefined`,description:`전체 피드의 항목 수입니다.`,guideNote:{guide:`feed`,name:`set-size`}},{name:`get-position`,type:`((id: string) => number) | undefined`,description:`항목 id의 전체 피드 내 위치를 반환합니다.`,guideNote:{guide:`feed`,name:`get-position`}},{name:`scrollport`,type:`HTMLElement | null | undefined`,description:"이전 기록을 앞에 붙일 때 기준 항목을 같은 위치에 유지할 스크롤 컨테이너입니다. 지정하지 않으면 기준 항목에서 가장 가까운 스크롤 영역을 찾고, `null`을 넘기면 위치를 보정하지 않습니다.",guideNote:{guide:`feed`,name:`scrollport`}},{name:`@highlight`,eventName:`highlight`,type:`(_value: string | null) => any`,description:"키보드나 포인터로 강조한 항목의 값을 전달합니다. 강조가 해제되면 `null`을 받습니다."},{name:`@request-window`,eventName:`requestWindow`,type:`(
  _direction: CollectionWindowDirection,
  _anchor: string | null,
  _revision: number,
  _requestGeneration: number
) => any`,description:`현재 목록의 앞이나 뒤 항목이 필요할 때 방향, 기준 항목, 리비전, 요청 번호를 차례로 전달합니다.`,relatedTypes:[`type:6e8a5f36a598d4b8`],guideNote:{guide:`feed`,name:`@request-window`},typeSummary:`(_direction: CollectionWindowDirection, _anchor: string | null, _revision: number, _requestGeneration: number) => any`},{name:`items`,type:`readonly (string | Activity)[]`,required:!0,description:`활동의 id와 제목을 지정합니다. icon은 항목 제목 앞에 표시합니다.`,relatedTypes:[`type:6ae19b2d3df622d7`],guideNote:{guide:`feed`,name:`items`}},{name:`#default`,type:`(props: FeedRootSlotProps) => VNodeChild`,relatedTypes:[`type:6b4ebc212ba0cdd2`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#item`,type:`(state: { item: Activity }) => VNodeChild`,relatedTypes:[`type:6ae19b2d3df622d7`],description:`각 피드 항목의 데이터와 상태를 받아 내용을 렌더링합니다.`}],methods:[]},"feed-item":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`value`,type:`string`,required:!0,description:`이 요소를 연결할 피드 항목의 식별자를 지정합니다.`},{name:`#default`,type:`(props: FeedItemSlotProps) => VNodeChild`,relatedTypes:[`type:9d3c11073c42297a`],description:`루트에 등록된 값 하나를 표시하고 상호작용을 연결합니다.`}],methods:[]},"feed-load-earlier":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: FeedRootSlotProps) => VNodeChild`,relatedTypes:[`type:6b4ebc212ba0cdd2`],description:`현재 범위보다 앞에 표시할 항목을 요청하는 버튼입니다.`}],methods:[]},"feed-load-newer":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`#default`,type:`(props: FeedRootSlotProps) => VNodeChild`,relatedTypes:[`type:6b4ebc212ba0cdd2`],description:`현재 범위보다 뒤에 표시할 항목을 요청하는 버튼입니다.`}],methods:[]},"field-clear":{members:[{name:`label`,type:`string | undefined`,description:`필드에서 제공한 지우기 버튼 이름을 덮어씁니다.`,guideNote:{guide:`cascade-select`,name:`FieldClear label`}},{name:`text`,type:`boolean | undefined`,description:`지우기 아이콘 옆에 이름도 표시합니다.`,guideNote:{guide:`cascade-select`,name:`FieldClear text`}},{name:`footer`,type:`boolean | undefined`,description:`지우기 버튼을 하단 배치용 컨테이너로 감쌉니다.`,guideNote:{guide:`cascade-select`,name:`FieldClear footer`}}],methods:[]},"file-input":{members:[{name:`id`,type:`string | undefined`,description:`컴포넌트 요소를 외부에서 참조할 때 사용할 id를 지정합니다.`},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`model-value`,type:`readonly File[] | undefined`,description:`선택한 파일 배열을 읽고 변경합니다.`,guideNote:{guide:`file-input`,name:`v-model`,example:`file-input-events`}},{name:`default-value`,type:`readonly File[] | undefined`,description:`값을 외부에서 제어하지 않을 때 사용할 초기값입니다.`},{name:`name`,type:`string | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`clearable`,type:`boolean | undefined`,description:"선택을 비우는 버튼을 표시합니다. 기본값은 `true`입니다.",guideNote:{guide:`file-input`,name:`clearable`}},{name:`clear-label`,type:`string | undefined`,description:`지우기 버튼의 접근성 이름을 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`입력과 선택을 비활성화합니다. 네이티브 입력은 <kbd>Tab</kbd> 순서에서 빠집니다.`,guideNote:{guide:`file-input`,name:`disabled`}},{name:`readonly`,type:`boolean | undefined`,description:`값을 유지하고 사용자 조작으로 변경되는 것을 막습니다. 읽기와 탐색은 계속 지원합니다.`,guideNote:{guide:`file-input`,name:`readonly`}},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`hint`,type:`string | undefined`,description:`파일 선택 영역에 파일 형식이나 용량 제한을 안내할 때 사용합니다.`,guideNote:{guide:`file-input`,name:`hint`}},{name:`picker-label`,type:`string | undefined`,description:`파일을 고르는 버튼에 표시할 이름입니다. 기본 문구는 파일 선택입니다.`,guideNote:{guide:`file-input`,name:`picker-label`}},{name:`variant`,type:`"compact" | "card" | undefined`,description:"`compact`는 일반 입력 높이로, `card`는 넓은 카드로 표시합니다. 두 레이아웃 모두 파일을 끌어 놓거나 붙여넣을 수 있습니다.",guideNote:{guide:`file-input`,name:`variant`}},{name:`preview`,type:`boolean | undefined`,description:`선택한 이미지의 썸네일을 표시합니다.`,guideNote:{guide:`file-input`,name:`preview`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:"다른 입력과 같은 `sm`, `md`, `lg` 크기를 지정합니다. 기본값은 `md`입니다.",guideNote:{guide:`file-input`,name:`size`}},{name:`accept`,type:`string | undefined`,description:`허용할 파일 확장자나 MIME 타입을 지정합니다.`,guideNote:{guide:`file-input`,name:`accept`}},{name:`multiple`,type:`boolean | undefined`,description:`여러 파일을 고를 수 있게 합니다.`,guideNote:{guide:`file-input`,name:`multiple`}},{name:`max-files`,type:`number | undefined`,description:`첨부할 수 있는 최대 파일 수입니다.`,guideNote:{guide:`file-input`,name:`max-files`}},{name:`max-file-size`,type:`number | undefined`,description:`파일 하나의 최대 바이트 수입니다.`,guideNote:{guide:`file-input`,name:`max-file-size`}},{name:`max-total-size`,type:`number | undefined`,description:`첨부한 파일을 합한 최대 바이트 수입니다.`,guideNote:{guide:`file-input`,name:`max-total-size`}},{name:`max-accept-code-units`,type:`number | undefined`,description:`파일 형식 제한 문자열에서 처리할 UTF-16 코드 단위의 상한을 지정합니다.`},{name:`max-metadata-code-units`,type:`number | undefined`,description:`파일 메타데이터에서 처리할 UTF-16 코드 단위의 상한을 지정합니다.`},{name:`@change`,eventName:`change`,type:`(files: readonly File[], source: FileInputChangeSource) => any`,description:`정책을 통과한 파일 목록과 입력 출처를 받습니다.`,relatedTypes:[`file-input-change-source`],guideNote:{guide:`file-input`,name:`@change`,example:`file-input-events`}},{name:`@drag-change`,eventName:`dragChange`,type:`(dragging: boolean, cause: FileInputDragCause) => any`,description:"파일 드래그가 선택 영역에 들어오거나 끝나면 드래그 여부와 사유(`enter`, `leave`, `drop`, `unavailable`)를 차례로 받습니다.",relatedTypes:[`file-input-drag-cause`],guideNote:{guide:`file-input`,name:`@drag-change`,example:`file-input-events`}},{name:`@reject`,eventName:`reject`,type:`(error: SectileError<FileInputErrorCode>) => any`,description:`선택이 정책에 의해 거절되면 오류를 받습니다.`,relatedTypes:[`type:cf4337478b28377d`,`type:fc31af9829a485aa`],guideNote:{guide:`file-input`,name:`@reject`,example:`file-input-events`}},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(files: readonly File[]) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`#default`,type:`(state: FileInputSlotProps) => unknown`,relatedTypes:[`type:7c51153cab58300a`],description:`파일 상태를 받아 네이티브 입력, 선택 영역과 목록을 직접 구성합니다.`,guideNote:{guide:`file-input`,name:`#default`}},{name:`#picker`,type:`(state: FileInputSlotProps) => unknown`,relatedTypes:[`type:7c51153cab58300a`],description:`선택 버튼을 하나 전달하면 파일 선택, 드롭, 붙여넣기가 연결됩니다. files와 dragging으로 버튼 표시를 바꿀 수 있습니다.`,guideNote:{guide:`file-input`,name:`#picker`,example:`file-input-custom-picker`}},{name:`#file-name`,type:`(state: { file: File }) => unknown`,description:`선택, 지우기, 미리보기는 그대로 제공하며 파일 이름을 표시할 내용을 file로부터 구성합니다.`,guideNote:{guide:`file-input`,name:`#file-name`}}],methods:[{name:`open`,type:`() => boolean`,description:`팝업이나 패널의 열림 상태를 외부에서 연결합니다.`},{name:`focus`,type:`() => boolean`,description:`노출된 컨트롤에 프로그래밍 방식으로 포커스를 옮깁니다.`},{name:`clear`,type:`() => boolean`,description:`선택한 파일을 모두 비우고 조작이 적용됐는지 반환합니다.`},{name:`selectFiles`,type:`(files: ArrayLike<File>) => boolean`,description:`전달한 파일을 검증해 입력에 선택하고 조작이 적용됐는지 반환합니다.`},{name:`removeFile`,type:`(index: number) => boolean`,description:`선택한 파일 중 지정한 위치의 파일을 하나 제거하고 조작이 적용됐는지 반환합니다.`},{name:`refresh`,type:`() => boolean`,description:`현재 네이티브 파일 입력의 선택 상태를 다시 읽습니다.`}]},"file-input-change-source":{declaration:`export type FileInputChangeSource =
  'input' | 'drop' | 'paste' | 'remove' | 'clear' | 'reset' | 'programmatic'`,type:`FileInputChangeSource`,relatedTypes:[]},"file-input-drag-cause":{declaration:`export type FileInputDragCause = 'enter' | 'leave' | 'drop' | 'unavailable'`,type:`FileInputDragCause`,description:"Why the drop target started or stopped holding a file drag; `unavailable` means it can no longer accept one.",relatedTypes:[]},"file-list":{members:[{name:`items`,type:`readonly Item[]`,required:!0,description:"서로 다른 `id`와 파일명 `name`을 전달합니다. 기본적으로 빈 배열이면 목록 영역을 숨깁니다. `size`는 바이트, `modifiedAt`은 ISO 8601 날짜나 타임스탬프입니다. `contentType`은 미리보기 형식을 정하고, `thumbnailUrl`은 썸네일에 사용합니다.",guideNote:{guide:`file-list`,name:`items`,example:`file-list-dynamic`}},{name:`layout`,type:`"grid" | "list" | undefined`,description:"`list`는 한 줄씩, `grid`는 가용 너비에 맞춘 격자로 배치합니다.",guideNote:{guide:`file-list`,name:`layout`,example:`basic-example`,default:`list`}},{name:`label`,type:`string | undefined`,description:`보조 기술에 목록의 이름을 전달합니다.`,guideNote:{guide:`file-list`,name:`label`,default:`파일 목록`}},{name:`empty-label`,type:`string | undefined`,description:`파일이 없을 때 표시할 안내 문구를 지정합니다.`,guideNote:{guide:`file-list`,name:`emptyLabel`}},{name:`#actions`,type:`(scope: { item: Item }) => unknown`,description:"`item`을 받아 파일별 버튼을 추가합니다. 다운로드 버튼 옆에 표시됩니다.",guideNote:{guide:`file-list`,name:`#actions`,example:`file-list-actions`}},{name:`#metadata`,type:`(scope: { item: Item }) => unknown`,description:"`item`을 받아 파일 형식, 용량, 수정일 뒤에 표시할 정보를 추가합니다.",guideNote:{guide:`file-list`,name:`#metadata`}},{name:`#empty`,type:`() => unknown`,description:"파일이 없을 때 표시할 콘텐츠입니다. `emptyLabel`보다 우선합니다.",guideNote:{guide:`file-list`,name:`#empty`}}],methods:[]},"file-list-item":{declaration:`export interface FileListItem {
  /** Stable identity within the list. */
  id: string
  name: string
  contentType?: string
  /** File size in bytes. */
  size?: number
  /** ISO 8601 date or timestamp. */
  modifiedAt?: string
  thumbnailUrl?: string
  /** Resource to open from the thumbnail. Text resources must be readable by browser fetch. */
  previewUrl?: string
  /** A link to the original file or a server-provided attachment. */
  downloadUrl?: string
}`,type:`FileListItem`,relatedTypes:[],typeSummary:`{ id, name, contentType?, size?, modifiedAt?, thumbnailUrl?, previewUrl?, downloadUrl? }`},"file-upload":{members:[{name:`file`,type:`File | null | undefined`,description:`부모에서 고른 파일을 연결합니다. 생략하면 컴포넌트의 기본 선택 버튼으로 파일을 고릅니다.`,guideNote:{guide:`file-upload`,name:`file`,example:`basic-example`}},{name:`adapter`,type:`FileUploadAdapter<File, Receipt>`,required:!0,description:"파일을 받아 `{ result }`를 반환하는 `FileUploadAdapter`를 전달합니다. 전송 방식은 앱이 정하며, 취소하면 어댑터의 AbortSignal이 중단됩니다.",relatedTypes:[`file-upload-adapter`],guideNote:{guide:`file-upload`,name:`adapter`,example:`basic-example`}},{name:`auto-start`,type:`boolean | undefined`,description:`편집 가능한 상태에서 파일을 연결하면 어댑터를 바로 실행합니다.`,guideNote:{guide:`file-upload`,name:`auto-start`,default:`false`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`파일 행과 안쪽 버튼의 크기를 함께 변경합니다.`,guideNote:{guide:`file-upload`,name:`size`,default:`md`}},{name:`disabled`,type:`boolean | undefined`,description:`업로드, 취소, 교체 조작을 비활성화합니다.`,guideNote:{guide:`file-upload`,name:`disabled`}},{name:`readonly`,type:`boolean | undefined`,description:`연결된 파일과 상태를 읽을 수 있습니다. 업로드, 취소, 교체 조작을 잠급니다.`,guideNote:{guide:`file-upload`,name:`readonly`}},{name:`@file-change`,eventName:`fileChange`,type:`(change: FileUploadFileChange) => any`,description:`선택한 파일이 바뀌면 이전 파일, 현재 파일과 변경 출처를 받습니다.`,relatedTypes:[`file-upload-file-change`]},{name:`@status-change`,eventName:`statusChange`,type:`(change: FileUploadStatusChange<Receipt>) => any`,description:"전송 상태가 바뀌면 이전 상태, 현재 상태, 사유와 파일 및 시도 정보를 받습니다. 성공하면 `detail.receipt`를, 실패하면 `detail.failure`를 받습니다.",relatedTypes:[`file-upload-status-change`]},{name:`#name`,type:`() => unknown`,description:`빈 상태의 안내 문구나 선택한 파일의 이름을 표시하는 영역입니다. 기본 문구는 파일 선택 가능 여부에 따라 달라집니다.`,guideNote:{guide:`file-upload`,name:`#name`}},{name:`#picker`,type:`(state: {
  file: File | null
  disabled: boolean
  readonly: boolean
}) => unknown`,description:"파일 선택과 교체 버튼을 직접 구성합니다. `file`, `disabled`, `readonly`를 받습니다. 선택하기 전의 `file`은 `null`입니다.",guideNote:{guide:`file-upload`,name:`#picker`}},{name:`#status`,type:`(state: {
  status?: 'queued' | 'canceled' | 'uploading' | 'failed' | 'succeeded' | undefined
}) => unknown`,description:"현재 전송 상태를 받아 행 안의 문구를 구성합니다. 전송 상태가 준비되기 전에는 `status`가 `undefined`입니다.",guideNote:{guide:`file-upload`,name:`#status`,example:`file-upload-retry`}},{name:`#upload`,type:`(state: {
  status?: 'queued' | 'canceled' | 'uploading' | 'failed' | 'succeeded' | undefined
}) => unknown`,description:`업로드를 시작하는 동작과 상태를 받아 시작 버튼을 구성합니다.`},{name:`#cancel`,type:`() => unknown`,description:`업로드를 중단하는 동작과 상태를 받아 취소 버튼을 구성합니다.`}],methods:[]},"file-upload-adapter":{declaration:`export type FileUploadAdapter<
  T extends FileMetadata = FileMetadata,
  Receipt = unknown
> = (request: FileUploadRequest<T>) => FileUploadTask<Receipt>`,type:`FileUploadAdapter<T, Receipt>`,relatedTypes:[`type:36de60440893dd9f`,`file-upload-request`,`type:dd03dbcf20aa45e5`]},"file-upload-file-change":{declaration:`export interface FileUploadFileChange extends StateChange<
  File | null,
  'picker' | 'prop'
> {}`,type:`FileUploadFileChange`,relatedTypes:[`state-change`]},"file-upload-queue":{members:[{name:`items`,type:`readonly FileUploadItem<ID, File>[]`,required:!0,description:`파일별 ID를 유지해 전송 상태를 이어갑니다. 목록 준비에 실패하면 새 전송을 막고 진행 중인 전송은 취소할 수 있습니다.`,relatedTypes:[`type:de274fd51761f73a`],guideNote:{guide:`file-upload-queue`,name:`items`}},{name:`adapter`,type:`FileUploadAdapter<File, Receipt>`,required:!0,description:`각 파일을 전송할 어댑터입니다.`,relatedTypes:[`file-upload-adapter`],guideNote:{guide:`file-upload-queue`,name:`adapter`}},{name:`concurrency`,type:`number | undefined`,description:`동시에 실행할 수 있는 전송 수입니다. 1이면 한 파일씩 처리합니다.`,guideNote:{guide:`file-upload-queue`,name:`concurrency`,default:`3`}},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`label`,type:`string | undefined`,description:`보조 기술에 대기열의 이름을 전달합니다.`,guideNote:{guide:`file-upload-queue`,name:`label`}},{name:`disabled`,type:`boolean | undefined`,description:`대기열의 전송 버튼을 비활성화합니다.`,guideNote:{guide:`file-upload-queue`,name:`disabled`}},{name:`readonly`,type:`boolean | undefined`,description:`파일 목록과 진행 상태를 읽고 전송과 취소를 잠급니다.`,guideNote:{guide:`file-upload-queue`,name:`readonly`}},{name:`@item-status-change`,eventName:`itemStatusChange`,type:`(change: FileUploadQueueItemStatusChange<ID, Receipt>) => any`,description:`대기열 항목의 전송 상태가 바뀌면 항목 ID, 시도 정보, 이전 상태, 현재 상태와 결과를 받습니다.`,relatedTypes:[`file-upload-queue-item-status-change`]}],methods:[{name:`start`,type:`(
  ids?: readonly ID[] | undefined
) => Result<FileUploadGroupSnapshot<ID>, FileUploadGroupErrorCode> | undefined`,relatedTypes:[`type:d92f39c85a24b151`,`type:91ddb91986a2a917`,`type:0b4814c06414746c`],description:`ref에서 지정한 파일을 전송합니다. ID를 생략하면 대기열 전체에 적용합니다.`,guideNote:{guide:`file-upload-queue`,name:`start(ids?)`}},{name:`cancel`,type:`(
  ids?: readonly ID[] | undefined
) => Result<FileUploadGroupSnapshot<ID>, FileUploadGroupErrorCode> | undefined`,relatedTypes:[`type:d92f39c85a24b151`,`type:91ddb91986a2a917`,`type:0b4814c06414746c`],description:`ref에서 지정한 파일의 전송을 취소합니다. ID를 생략하면 대기열 전체에 적용합니다.`,guideNote:{guide:`file-upload-queue`,name:`cancel(ids?)`}},{name:`reset`,type:`() =>
  Result<FileUploadGroupSnapshot<ID>, FileUploadGroupErrorCode> | undefined`,relatedTypes:[`type:d92f39c85a24b151`,`type:91ddb91986a2a917`,`type:0b4814c06414746c`],description:`진행 중이거나 대기 중인 전송이 없을 때 대기열 상태를 초기화합니다.`,guideNote:{guide:`file-upload-queue`,name:`reset()`}},{name:`getItem`,type:`(id: ID) => FileUploadItemSnapshot<File, Receipt> | undefined`,relatedTypes:[`type:b5a1834077db341b`],description:`파일 하나의 진행률과 완료 결과를 읽습니다.`,guideNote:{guide:`file-upload-queue`,name:`getItem(id)`}}]},"file-upload-queue-item-status-change":{declaration:`export type FileUploadQueueItemStatusChange<
  ID extends string = string,
  Receipt = unknown
> = FileUploadStatusChange<Receipt> & {
  readonly detail: {
    readonly id: ID
  }
}`,type:`FileUploadQueueItemStatusChange<ID, Receipt>`,relatedTypes:[`file-upload-status-change`]},"file-upload-request":{declaration:`export interface FileUploadRequest<T extends FileMetadata = FileMetadata> {
  readonly file: T
  readonly attempt: FileUploadAttempt
  readonly signal: AbortSignal
  readonly reportProgress: (
    progress: FileUploadProgressInput
  ) => Result<void, FileUploadHostErrorCode>
}`,type:`FileUploadRequest<T>`,relatedTypes:[`type:36de60440893dd9f`,`type:c7561880fc0a05f0`,`type:83691175c9d51744`,`type:d92f39c85a24b151`,`type:46d616f63e811b40`]},"file-upload-status-change":{declaration:`export type FileUploadStatusChange<Receipt = unknown> =
  StateChange<UploadStatus> & {
    readonly detail: UploadDetail
  } & (
      | {
          readonly current: null
          readonly reason: 'released'
        }
      | {
          readonly current: 'queued'
          readonly reason: 'queued' | 'reset'
        }
      | {
          readonly current: 'uploading'
          readonly reason: 'started'
          readonly detail: {
            readonly attempt: FileUploadAttempt
          }
        }
      | {
          readonly current: 'succeeded'
          readonly reason: 'succeeded'
          readonly detail: {
            readonly receipt: Receipt
          }
        }
      | {
          readonly current: 'failed'
          readonly reason: 'failed'
          readonly detail: {
            readonly failure: {
              readonly stage: 'admission' | 'transfer' | 'unknown'
              readonly cause: unknown
            }
          }
        }
      | {
          readonly current: 'canceled'
          readonly reason: 'canceled'
        }
    )`,type:`FileUploadStatusChange<Receipt>`,relatedTypes:[`state-change`,`type:902286e8186654f9`,`type:dd45cd2d52546294`,`type:c7561880fc0a05f0`],typeSummary:`StateChange<UploadStatus> & { detail } & ({ current: null, reason: 'released' } | { current: 'queued', reason: 'queued' | 'reset' } | { current: 'uploading', reason: 'started', detail } | { current: 'succeeded', reason: 'succeeded', detail } | …)`},form:{members:[{name:`issues`,type:`readonly FormIssueInput[] | undefined`,description:`폼의 오류 목록에 반영할 검증 결과를 전달합니다.`,relatedTypes:[`type:4a2fd7eaa191885e`]},{name:`schema`,type:`FormSchema<Input, Output> | undefined`,description:`필드 값을 검증하고 지원하는 스키마 변환을 제출 데이터에 적용합니다.`,relatedTypes:[`type:d4782749d27775f8`],guideNote:{guide:`form`,name:`schema`,example:`form-schema`}},{name:`validate`,type:`FormValidateHandler<Input> | undefined`,description:`폼 값을 검증하고 찾은 문제를 반환하는 함수를 지정합니다.`,relatedTypes:[`type:56676e1799a4b460`]},{name:`validate-on`,type:`readonly FormInteractionValidationTrigger[] | undefined`,description:`사용자 입력 중 검증을 처음 실행할 상호작용을 지정합니다.`,relatedTypes:[`type:75519db2eb983086`]},{name:`revalidate-on`,type:`readonly FormInteractionValidationTrigger[] | undefined`,description:`검증을 마친 값을 다시 검사할 상호작용을 지정합니다.`,relatedTypes:[`type:75519db2eb983086`]},{name:`map-submit-error`,type:`FormSubmitErrorMapper | undefined`,description:`제출 시 발생한 오류를 폼에서 표시할 문제로 변환합니다.`,relatedTypes:[`type:ce4b3ecda09dfd90`]},{name:`layout`,type:`"horizontal" | "vertical" | undefined`,description:"`horizontal`은 한 줄 라벨과 입력을 두 열에 배치합니다. 폼 너비가 좁아지면 라벨이 입력 위로 이동합니다. 내용에 맞춰 너비를 정하는 팝오버에서는 라벨 열이 보이는 너비로 열립니다. `--opus-form-label-width`로 라벨 열 너비를 조절할 수 있습니다.",guideNote:{guide:`form`,name:`layout`,example:`form-layout`,default:`vertical`}},{name:`submit`,type:`FormSubmissionHandler<Output> | undefined`,description:"검증이 통과하면 제출 이벤트를 받습니다. `values`에서 검증한 값을 읽고, 처리 결과를 반환하거나 `reinitialize`로 제출 후 상태를 정할 수 있습니다.",relatedTypes:[`form-submission-handler`],guideNote:{guide:`form`,name:`submit`,example:`form-submit`}},{name:`@diagnostics-change`,eventName:`diagnosticsChange`,type:`(diagnostics: readonly FormCompositionDiagnostic[]) => any`,description:"필드나 컨트롤의 연결 상태가 달라지면 구성 진단 목록을 전달합니다. 각 진단의 `code`, `fieldId`, `message`로 문제를 찾을 수 있습니다.",relatedTypes:[`form-composition-diagnostic`],guideNote:{guide:`form`,name:`@diagnostics-change`,example:`form-composition-diagnostics`}},{name:`@reset`,eventName:`reset`,type:`() => any`,description:`폼을 초기화할 때 호출합니다. 외부에서 관리하는 결과나 입력 상태를 함께 되돌릴 수 있습니다.`,guideNote:{guide:`form`,name:`@reset`,example:`FormReset`}},{name:`@state-change`,eventName:`stateChange`,type:`(state: FormState) => any`,description:`검증과 제출을 포함한 폼 상태가 바뀌면 새 상태를 받습니다.`,relatedTypes:[`form-state`],guideNote:{guide:`form`,name:`@state-change`,example:`form-server-error`}},{name:`@submit`,eventName:`submit`,type:`(event: SubmitEvent) => any`,description:"폼에서 발생한 DOM `SubmitEvent`를 전달합니다. `defineFormHandlers`의 `events.submit`으로 연결할 수 있습니다.",guideNote:{guide:`form`,name:`@submit`}},{name:`#default`,type:`(state: FormRootSlotProps) => unknown`,relatedTypes:[`type:9572df566cff6ef3`],description:`필드, 오류 요약, 제출과 초기화 버튼을 한 폼으로 조합합니다.`,guideNote:{guide:`form`,name:`#default`,example:`form-actions`}}],methods:[]},"form-composition-diagnostic":{declaration:`export interface FormCompositionDiagnostic {
  readonly code: FormCompositionDiagnosticCode
  readonly fieldId: string
  readonly message: string
}`,type:`FormCompositionDiagnostic`,description:`Developer-facing details for a mounted FormField that could not compose its control.`,relatedTypes:[`form-composition-diagnostic-code`]},"form-composition-diagnostic-code":{declaration:`export type FormCompositionDiagnosticCode =
  | 'invalid-field-path'
  | 'multiple-controls'
  | 'unmounted-control'
  | 'missing-native-target'
  | 'multiple-native-controls'
  | 'invalid-submission-path'`,type:`FormCompositionDiagnosticCode`,relatedTypes:[]},"form-control":{members:[{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`required`,type:`boolean | undefined`,description:`값을 입력하거나 선택해야 한다는 제약을 적용합니다.`},{name:`get-value`,type:`(() => unknown) | undefined`,description:`사용자 정의 입력의 현재 값을 읽어 폼에 전달하는 함수를 지정합니다.`,guideNote:{guide:`form`,name:`Control get-value`,example:`FormControl`}},{name:`reset`,type:`(() => void) | undefined`,description:`폼을 초기화할 때 사용자 정의 입력의 값을 되돌리는 함수를 지정합니다.`,guideNote:{guide:`form`,name:`Control reset`,example:`FormControl`}},{name:`prepare-submission`,type:`(() => void) | undefined`,description:`폼이 제출할 값을 수집하기 전에 컨트롤 상태를 정리하는 함수를 등록합니다.`},{name:`#default`,type:`(flags: FormFieldDefaults) => unknown`,relatedTypes:[`form-control-flags`],description:`부모 필드에서 상속한 입력 상태를 받습니다. 연결할 입력 요소를 배치합니다.`,guideNote:{guide:`form`,name:`Control #default`,example:`FormControl`}}],methods:[]},"form-control-flags":{declaration:`export interface FormControlFlags {
  readonly disabled: boolean
  readonly readonly: boolean
  readonly required: boolean
}`,type:`FormFieldDefaults`,relatedTypes:[]},"form-control-registration":{declaration:`export interface FormControlRegistration {
  readonly element: FormElementSource
  readonly semanticControl?: FormElementSource
  readonly focusTarget?: FormElementSource
  readonly validationTarget?: FormElementSource
  readonly submissions?: FormSubmissionSource
  readonly labelMode?: FormLabelMode
  readonly capabilities?: FormControlCapabilities
  readonly explicit?: readonly FormMetadataAttribute[]
  readonly reset?: () => void
  readonly prepareSubmission?: (() => void) | undefined
  readonly getValue?: (() => unknown) | undefined
  readonly isValueEqual?:
    ((current: unknown, baseline: unknown) => boolean) | undefined
}`,type:`FormControlRegistration`,relatedTypes:[`type:99a394de55d9bc1c`,`type:ce54ff4d852d9e6c`,`type:4e073803fe3ace99`,`type:083603496d7626ad`,`type:b88d58ce0c31ffac`],typeSummary:`{ element, semanticControl?, focusTarget?, validationTarget?, submissions?, labelMode?, capabilities?, explicit?, … }`},"form-field":{members:[{name:`label-mode`,type:`"legend" | "for" | "labelledby" | undefined`,description:"레이블을 단일 입력의 `for`, 접근성 참조 또는 필드셋의 `legend`로 연결합니다."},{name:`id`,type:`string | undefined`,description:`컴포넌트 요소를 외부에서 참조할 때 사용할 id를 지정합니다.`},{name:`name`,type:`Path | undefined`,description:`제출 객체에서 사용할 필드 키입니다. 같은 필드 안에 라벨과 입력을 배치합니다.`,relatedTypes:[`type:5fbc0387b411bfab`],guideNote:{guide:`form`,name:`Field name`,example:`FormField`}},{name:`form`,type:`string | undefined`,description:`입력을 연결할 폼의 id입니다.`,guideNote:{guide:`form`,name:`Field form`}},{name:`required`,type:`boolean | undefined`,description:`라벨에 필수 표시를 추가합니다. PIN은 모든 자리, 다중 선택은 한 개 이상의 값이 필요합니다.`,guideNote:{guide:`form`,name:`Field required`,example:`composite-fields`}},{name:`disabled`,type:`boolean | undefined`,description:`하위 입력을 비활성화합니다. FormFieldGroup에도 적용할 수 있습니다.`,guideNote:{guide:`form`,name:`Field disabled`}},{name:`readonly`,type:`boolean | undefined`,description:`지정하면 하위 입력이 읽기 전용 상태를 상속합니다. FormFieldGroup에도 적용할 수 있습니다.`,guideNote:{guide:`form`,name:`Field readonly`}},{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`as-child`,type:`boolean | undefined`,description:`첫 자식 요소에 이 컴포넌트의 속성과 동작을 전달합니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`description`,type:`string | undefined`,description:`사용자가 컨트롤이나 팝업의 목적을 이해할 수 있도록 추가 설명을 제공합니다.`},{name:`#default`,type:`(state: FormFieldSlotProps) => unknown`,relatedTypes:[`type:901066ee3cc3e48a`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#label`,type:`(state: FormFieldSlotProps) => unknown`,relatedTypes:[`type:901066ee3cc3e48a`],description:`입력과 연결된 라벨의 내용을 직접 구성합니다.`,guideNote:{guide:`form`,name:`Field #label`}},{name:`#description`,type:`(state: FormFieldSlotProps) => unknown`,relatedTypes:[`type:901066ee3cc3e48a`],description:`입력 방법이나 조건 등 입력에 연결할 보충 설명을 구성합니다.`,guideNote:{guide:`form`,name:`Field #description`}},{name:`#message`,type:`(state: FormFieldSlotProps) => unknown`,relatedTypes:[`type:901066ee3cc3e48a`],description:`필드의 검증 메시지 영역에 표시할 내용을 구성합니다.`,guideNote:{guide:`form`,name:`Field #message`}}],methods:[]},"form-field-group":{members:[{name:`id`,type:`string | undefined`,description:`컴포넌트 요소를 외부에서 참조할 때 사용할 id를 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`readonly`,type:`boolean | undefined`,description:`현재 값을 읽을 수 있게 두고 사용자 조작에 의한 변경을 막습니다.`},{name:`required`,type:`boolean | undefined`,description:`폼을 제출할 때 값을 입력해야 한다는 제약을 지정합니다.`},{name:`name`,type:`Path | undefined`,description:`폼에서 제출한 값을 읽을 키를 지정합니다.`,relatedTypes:[`type:5fbc0387b411bfab`]},{name:`form`,type:`string | undefined`,description:`필드가 속할 폼의 id를 지정합니다. 필드와 폼이 DOM에서 떨어져 있을 때 사용할 수 있습니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`description`,type:`string | undefined`,description:`사용자가 컨트롤이나 팝업의 목적을 이해할 수 있도록 추가 설명을 제공합니다.`},{name:`model-value`,type:`Value`,required:!0,description:`서로 관련된 입력의 값을 하나의 객체로 관리합니다. 기본 슬롯의 field(key)로 이름과 모델 바인딩을 함께 연결할 수 있습니다.`,guideNote:{guide:`form`,name:`Field Group v-model`,example:`FormFieldGroup`}},{name:`@update:model-value`,eventName:`update:modelValue`,type:`(value: Value) => any`,description:`컴포넌트의 모델 값이 바뀌면 새 값을 전달합니다.`},{name:`#default`,type:`(
  state: FormFieldSlotProps & {
    field: <Part extends Extract<keyof Value, string>>(
      key: Part
    ) => {
      modelValue: Value[Part]
      'onUpdate:modelValue': (value: Value[Part]) => void
    } & { name?: string | undefined }
    bindModel: <Part extends Extract<keyof Value, string>>(
      key: Part
    ) => {
      modelValue: Value[Part]
      'onUpdate:modelValue': (value: Value[Part]) => void
    }
  }
) => unknown`,relatedTypes:[`type:901066ee3cc3e48a`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`,typeSummary:`(state: FormFieldSlotProps & { field(), bindModel() }) => unknown`},{name:`#label`,type:`(state: FormFieldSlotProps) => unknown`,relatedTypes:[`type:901066ee3cc3e48a`],description:`기본 레이블을 대신할 이름이나 콘텐츠를 렌더링합니다.`},{name:`#description`,type:`(state: FormFieldSlotProps) => unknown`,relatedTypes:[`type:901066ee3cc3e48a`],description:`동작이나 입력에 필요한 추가 설명을 렌더링합니다.`},{name:`#message`,type:`(state: FormFieldSlotProps) => unknown`,relatedTypes:[`type:901066ee3cc3e48a`],description:`필드 상태를 받아 메시지 또는 오류 설명을 렌더링합니다.`}],methods:[]},"form-field-selector":{members:[{name:`id`,type:`string`,required:!0,description:`상태를 구독할 폼 필드의 식별자를 지정합니다.`},{name:`select`,type:`FormFieldSelectorFunction<Selected>`,required:!0,description:`폼이나 필드 상태에서 구독할 부분을 고르는 함수를 지정합니다.`,relatedTypes:[`type:72c7f98c7cf2bb9b`]},{name:`equals`,type:`((previous: Selected, next: Selected) => boolean) | undefined`,description:`이전 구독값과 새 구독값이 같은지 비교하는 함수를 지정합니다.`},{name:`#default`,type:`(props: { readonly selected: Selected }) => VNodeChild`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"form-reset":{members:[{name:`icon`,type:`Component | undefined`,description:`텍스트와 함께 표시할 아이콘을 지정합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`id`,type:`string | undefined`,description:`컴포넌트 요소를 외부에서 참조할 때 사용할 id를 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`action`,type:`ActionBinding | undefined`,description:`컨트롤을 실행할 때 호출할 동작을 지정합니다.`,relatedTypes:[`action-binding`]},{name:`block`,type:`boolean | undefined`,description:`컨트롤이 부모의 가로 공간을 채웁니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`trailing-icon`,type:`Component | undefined`,description:`레이블 뒤에 표시할 아이콘을 지정합니다.`},{name:`variant`,type:`"ghost" | "outline" | "soft" | "solid" | undefined`,description:`컴포넌트의 시각적 강조 방식을 선택합니다.`},{name:`layout`,type:`ButtonLayout | undefined`,description:`버튼의 텍스트와 아이콘 배치 방식을 지정합니다.`,relatedTypes:[`button-layout`]},{name:`href`,type:`string | undefined`,description:`링크가 이동할 URL을 지정합니다.`},{name:`to`,type:`LinkDestination | undefined`,description:`이동할 내부 라우트의 경로나 위치 객체를 지정합니다.`,relatedTypes:[`type:00d819cd5eb6c4fd`]},{name:`target`,type:`string | undefined`,description:`링크를 열 탐색 컨텍스트를 지정합니다.`},{name:`rel`,type:`string | undefined`,description:`현재 문서와 링크 대상의 관계를 지정합니다.`},{name:`download`,type:`string | boolean | undefined`,description:`링크 대상으로 이동하는 대신 해당 리소스의 다운로드를 요청합니다.`},{name:`external`,type:`boolean | undefined`,description:`목적지를 외부 링크로 처리합니다.`},{name:`prefetch`,type:`boolean | undefined`,description:`내부 목적지로 이동하기 전에 라우트 리소스를 미리 불러올지 지정합니다.`},{name:`prefetch-on`,type:`PrefetchTrigger | Partial<Record<PrefetchTrigger, boolean>> | undefined`,description:`내부 목적지의 라우트 리소스를 미리 불러올 조건을 지정합니다.`,relatedTypes:[`type:2123fe32ae08a093`]},{name:`no-prefetch`,type:`boolean | undefined`,description:`내부 목적지의 라우트 리소스를 미리 불러오는 동작을 끕니다.`},{name:`#leading`,type:`(props: {}) => any`,description:`가로 배치의 시작 쪽에 콘텐츠나 동작을 배치합니다.`},{name:`#default`,type:`(props: {}) => any`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#trailing`,type:`(props: {}) => any`,description:`가로 배치의 끝 쪽에 콘텐츠나 동작을 배치합니다.`}],methods:[]},"form-selector":{members:[{name:`select`,type:`FormSelectorFunction<Selected>`,required:!0,description:`폼이나 필드 상태에서 구독할 부분을 고르는 함수를 지정합니다.`,relatedTypes:[`type:9f15f1da78040fe2`]},{name:`equals`,type:`((previous: Selected, next: Selected) => boolean) | undefined`,description:`이전 구독값과 새 구독값이 같은지 비교하는 함수를 지정합니다.`},{name:`#default`,type:`(props: { readonly selected: Selected }) => VNodeChild`,description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},"form-state":{declaration:`export interface FormState extends DomainFormState<string> {}`,type:`FormState`,relatedTypes:[`type:c0db6d008b71e922`]},"form-submission-handler":{declaration:`export type FormSubmissionHandler<Values extends object> = FormSubmitHandler<Values>`,type:`FormSubmissionHandler<Values>`,description:`검증된 값과 제출 제어 객체를 담은 제출 이벤트를 받아 처리합니다. 성공 결과나 표시할 오류를 반환할 수 있습니다.`,relatedTypes:[`type:a615624c3fc09c6a`]},"form-submission-registration":{declaration:`export interface FormSubmissionRegistration {
  readonly element: FormElementSource<FormControlSubmissionElement>
  readonly relativeName?: FormControlRelativePath
  readonly capabilities?: FormSubmissionCapabilities
  readonly explicit?: readonly FormMetadataAttribute[]
}`,type:`FormSubmissionRegistration`,relatedTypes:[`type:99a394de55d9bc1c`,`type:92460a74576dc29f`,`type:0bb35fd93da2f20b`,`type:2a0b1acec0a61269`,`type:b88d58ce0c31ffac`]},"form-submit":{members:[{name:`icon`,type:`Component | undefined`,description:`텍스트와 함께 표시할 아이콘을 지정합니다.`},{name:`size`,type:`"lg" | "md" | "sm" | undefined`,description:`컴포넌트의 크기를 선택합니다.`},{name:`id`,type:`string | undefined`,description:`컴포넌트 요소를 외부에서 참조할 때 사용할 id를 지정합니다.`},{name:`disabled`,type:`boolean | undefined`,description:`사용자가 컨트롤을 조작하지 못하도록 비활성화합니다.`},{name:`action`,type:`ActionBinding | undefined`,description:`컨트롤을 실행할 때 호출할 동작을 지정합니다.`,relatedTypes:[`action-binding`]},{name:`block`,type:`boolean | undefined`,description:`컨트롤이 부모의 가로 공간을 채웁니다.`},{name:`label`,type:`string | undefined`,description:`컨트롤이나 항목을 식별할 이름을 지정합니다.`},{name:`trailing-icon`,type:`Component | undefined`,description:`레이블 뒤에 표시할 아이콘을 지정합니다.`},{name:`variant`,type:`"ghost" | "outline" | "soft" | "solid" | undefined`,description:`컴포넌트의 시각적 강조 방식을 선택합니다.`},{name:`layout`,type:`ButtonLayout | undefined`,description:`버튼의 텍스트와 아이콘 배치 방식을 지정합니다.`,relatedTypes:[`button-layout`]},{name:`href`,type:`string | undefined`,description:`링크가 이동할 URL을 지정합니다.`},{name:`to`,type:`LinkDestination | undefined`,description:`이동할 내부 라우트의 경로나 위치 객체를 지정합니다.`,relatedTypes:[`type:00d819cd5eb6c4fd`]},{name:`target`,type:`string | undefined`,description:`링크를 열 탐색 컨텍스트를 지정합니다.`},{name:`rel`,type:`string | undefined`,description:`현재 문서와 링크 대상의 관계를 지정합니다.`},{name:`download`,type:`string | boolean | undefined`,description:`링크 대상으로 이동하는 대신 해당 리소스의 다운로드를 요청합니다.`},{name:`external`,type:`boolean | undefined`,description:`목적지를 외부 링크로 처리합니다.`},{name:`prefetch`,type:`boolean | undefined`,description:`내부 목적지로 이동하기 전에 라우트 리소스를 미리 불러올지 지정합니다.`},{name:`prefetch-on`,type:`PrefetchTrigger | Partial<Record<PrefetchTrigger, boolean>> | undefined`,description:`내부 목적지의 라우트 리소스를 미리 불러올 조건을 지정합니다.`,relatedTypes:[`type:2123fe32ae08a093`]},{name:`no-prefetch`,type:`boolean | undefined`,description:`내부 목적지의 라우트 리소스를 미리 불러오는 동작을 끕니다.`},{name:`#default`,type:`(state: FormSubmitSlotProps) => unknown`,relatedTypes:[`type:4b866583c5e9a5af`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`},{name:`#leading`,type:`(state: FormSubmitSlotProps) => unknown`,relatedTypes:[`type:4b866583c5e9a5af`],description:`가로 배치의 시작 쪽에 콘텐츠나 동작을 배치합니다.`},{name:`#trailing`,type:`(state: FormSubmitSlotProps) => unknown`,relatedTypes:[`type:4b866583c5e9a5af`],description:`가로 배치의 끝 쪽에 콘텐츠나 동작을 배치합니다.`}],methods:[]},"form-submit-event":{declaration:`export interface FormSubmitEvent<Values extends object = Record<string, unknown>> {
  readonly formData: FormData
  readonly values: FormValues<Values>
  readonly submitter: HTMLElement | null
  readonly state: FormState
  readonly reinitialize: (options?: FormReinitializeOptions) => void
  readonly nativeEvent: SubmitEvent
  readonly defaultPrevented: boolean
  preventDefault(): void
  stopPropagation(): void
  stopImmediatePropagation(): void
}`,type:`FormSubmitEvent<Values>`,description:`검증된 값과 브라우저 제출 이벤트를 전달하고, 제출을 제어할 수 있는 메서드를 제공합니다.`,relatedTypes:[`type:d36f0eb8c1b77d8f`,`form-state`,`type:aac44cfe9821d68f`],typeSummary:`{ formData, values, submitter, state, reinitialize(), nativeEvent, defaultPrevented, preventDefault(), … }`},"form-summary":{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`기본 요소 대신 렌더링할 HTML 태그나 Vue 컴포넌트를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`]},{name:`force-present`,type:`boolean | undefined`,description:`현재 표시 조건과 무관하게 해당 요소를 DOM에 유지합니다.`},{name:`#default`,type:`(state: FormSummarySlotProps) => unknown`,relatedTypes:[`type:995ccc63a518c678`],description:`컴포넌트의 기본 콘텐츠를 렌더링합니다.`}],methods:[]},fullscreen:{members:[{name:`as`,type:`PrimitiveAs | undefined`,description:`전체 화면으로 전환할 요소를 지정합니다.`,relatedTypes:[`type:8933574f9c5ef02f`],guideNote:{guide:`fullscreen`,name:`as`}},{name:`as-child`,type:`boolean | undefined`,description:`기본 슬롯에 배치한 단일 컨테이너를 전체 화면 전환 대상으로 사용합니다.`,guideNote:{guide:`fullscreen`,name:`as-child`}},{name:`disabled`,type:`boolean | undefined`,description:`요소의 전체 화면 연결을 비활성화합니다.`,guideNote:{guide:`fullscreen`,name:`disabled`}},{name:`@active-change`,eventName:`activeChange`,type:`(change: FullscreenActiveChange) => any`,description:`브라우저에서 대상 요소의 실제 전체 화면 활성 여부가 바뀌면 이전 값, 현재 값과 사유를 받습니다.`,relatedTypes:[`fullscreen-active-change`]},{name:`#default`,type:`(
  state: FullscreenControls & {
    snapshot: FullscreenSnapshot | undefined
    error: FullscreenErrorCode | undefined
  }
) => unknown`,relatedTypes:[`type:0eebc5f5515310cd`,`fullscreen-snapshot`,`fullscreen-error-code`],description:`snapshot과 error로 상태를 읽습니다. enter()는 클릭 같은 사용자 동작에서 호출하며, enter()와 exit()의 결과를 확인할 수 있습니다.`,guideNote:{guide:`fullscreen`,name:`#default`},typeSummary:`(state: FullscreenControls & { snapshot, error }) => unknown`}],methods:[]},"fullscreen-active-change":{declaration:`export interface FullscreenActiveChange extends StateChange<boolean, 'browser'> {}`,type:`FullscreenActiveChange`,relatedTypes:[`state-change`]},"fullscreen-error-code":{declaration:`export type FullscreenErrorCode =
  | 'dom.fullscreen-invalid'
  | 'dom.fullscreen-unavailable'
  | 'dom.fullscreen-disposed'
  | 'dom.fullscreen-pending'
  | 'dom.fullscreen-not-owner'
  | 'dom.fullscreen-failed'
  | 'dom.fullscreen-reentrant'`,type:`FullscreenErrorCode`,relatedTypes:[],typeSummary:`'dom.fullscreen-invalid' | 'dom.fullscreen-unavailable' | 'dom.fullscreen-disposed' | 'dom.fullscreen-pending' | …`},"fullscreen-options":{declaration:`export interface FullscreenOptions {
  readonly element: Readonly<Ref<HTMLElement | null>>
  readonly active?: Readonly<Ref<boolean>>
}`,type:`UseFullscreenOptions`,relatedTypes:[]},"fullscreen-snapshot":{declaration:`export interface FullscreenSnapshot {
  readonly connected: boolean
  /** Capability/connection admission, not a guarantee of transient activation or native success. */
  readonly available: boolean
  readonly active: boolean
  readonly pending: FullscreenOperation | null
}`,type:`FullscreenSnapshot`,relatedTypes:[`type:c24fb43543ca14b3`]},"type:a698a9dfbece4ed5":{declaration:`export type FieldOf<Datum, Value> = {
  [Key in keyof Datum]-?: Datum[Key] extends Value ? Key : never
}[keyof Datum] &
  string`,relatedTypes:[]},"type:93e1b6a804401cf9":{declaration:`type FlowLinkTo<ID> = ChartFlowLink & {
  readonly source: ID
  readonly target: ID
}`,relatedTypes:[`type:c6b469f1908190ca`]},"type:6b4ebc212ba0cdd2":{declaration:`export interface FeedRootSlotProps {
  readonly highlightedValue: string | null
  readonly pending: FeedDirection | null
  readonly revision: number
  readonly requestGeneration: number
  readonly disabled: boolean
}`,relatedTypes:[`type:43f13c396b049841`]},"type:9d3c11073c42297a":{declaration:`export interface FeedItemSlotProps extends FeedRootSlotProps {
  readonly value: string
  readonly highlighted: boolean
}`,relatedTypes:[`type:6b4ebc212ba0cdd2`]},"type:fc31af9829a485aa":{declaration:`export type FileInputErrorCode =
  | CoreErrorCode
  | FilePolicyErrorCode
  | NativeFileListErrorCode
  | 'dom.file-input-inactive'
  | 'dom.file-input-directory-rejected'
  | 'dom.file-input-drop-invalid'
  | 'dom.file-input-index-invalid'`,relatedTypes:[`type:8d008efdafedd382`,`type:fd8fb5de5b6e6cc8`,`type:849041f03c42974a`],typeSummary:`CoreErrorCode | FilePolicyErrorCode | NativeFileListErrorCode | 'dom.file-input-inactive' | …`},"type:7c51153cab58300a":{declaration:`export interface FileInputSlotProps {
  readonly files: readonly File[]
  /** Undefined until the native owner admits a nonempty authored selection. */
  readonly totalSize: number | undefined
  readonly ready: boolean
  readonly disabled: boolean
  readonly readonly: boolean
  readonly required: boolean
  readonly faulted: boolean
  readonly error: SectileError<FileInputErrorCode> | undefined
  /** A file drag the input would accept is held over the dropzone. */
  readonly dragging: boolean
}`,relatedTypes:[`type:cf4337478b28377d`,`type:fc31af9829a485aa`],typeSummary:`{ files, totalSize, ready, disabled, readonly, required, faulted, error, … }`},"type:36de60440893dd9f":{declaration:`export interface FileMetadata {
  readonly name: string
  readonly size: number
  readonly type: string
}`,description:`Renderer-neutral metadata; native File objects satisfy this contract.`,relatedTypes:[]},"type:dd03dbcf20aa45e5":{declaration:`export interface FileUploadTask<Receipt> {
  readonly result: PromiseLike<Receipt>
  /** Synchronous task-resource release, called exactly once after return. */
  readonly dispose?: () => void
}`,relatedTypes:[]},"type:c7561880fc0a05f0":{declaration:`export interface FileUploadAttempt {
  readonly [attemptBrand]: true
}`,description:`Identity belongs to one start, not a filename, row index or retry count.`,relatedTypes:[],typeSummary:`{ … }`},"type:83691175c9d51744":{declaration:`export interface FileUploadProgressInput {
  readonly loaded: number
  readonly total?: number
}`,relatedTypes:[]},"type:46d616f63e811b40":{declaration:`export type FileUploadHostErrorCode =
  | CoreErrorCode
  | FileUploadErrorCode
  | 'dom.file-upload-invalid'
  | 'dom.file-upload-unavailable'
  | 'dom.file-upload-inactive'
  | 'dom.file-upload-busy'`,relatedTypes:[`type:8d008efdafedd382`,`type:414adcc86912aa4e`]},"type:de274fd51761f73a":{declaration:`export interface FileUploadItem<
  ID extends StableID = StableID,
  T extends FileMetadata = FileMetadata
> {
  readonly id: ID
  readonly file: T
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:36de60440893dd9f`]},"type:91ddb91986a2a917":{declaration:`export type FileUploadGroupSnapshot<ID extends StableID = StableID> =
  RevisionSnapshot<FileUploadGroupState<ID>>`,relatedTypes:[`type:a807f85bc3d02e54`,`type:884b64a1fb0a6785`,`type:90c392fdc8d56d93`]},"type:0b4814c06414746c":{declaration:`export type FileUploadGroupErrorCode =
  | FileUploadHostErrorCode
  | 'dom.file-upload-group-invalid'
  | 'dom.file-upload-group-inactive'
  | 'dom.file-upload-group-busy'
  | 'dom.file-upload-item-missing'
  | 'dom.file-upload-concurrency-active'`,relatedTypes:[`type:46d616f63e811b40`],typeSummary:`FileUploadHostErrorCode | 'dom.file-upload-group-invalid' | 'dom.file-upload-group-inactive' | 'dom.file-upload-group-busy' | …`},"type:b5a1834077db341b":{declaration:`export type FileUploadItemSnapshot<
  T extends FileMetadata = FileMetadata,
  Receipt = unknown
> = RevisionSnapshot<FileUploadState<T, Receipt>>`,relatedTypes:[`type:36de60440893dd9f`,`type:884b64a1fb0a6785`,`type:b89caae45c92869b`]},"type:4a2fd7eaa191885e":{declaration:`export interface FormIssueInput {
  readonly id?: string
  readonly message: string
  readonly path?: FormFieldPath
  readonly relatedPaths?: readonly FormFieldPath[]
}`,relatedTypes:[`type:5fbc0387b411bfab`]},"type:d4782749d27775f8":{declaration:`export type FormSchema<
  Input extends object = Record<string, unknown>,
  Output extends object = Input
> = StandardSchemaV1<FormValues<Input>, FormValues<Output>>`,description:`Form 필드의 입력을 검증하는 스키마입니다. 검증에 성공하면 스키마의 출력값을 제출에 사용합니다.`,relatedTypes:[`type:470b8e9ec173fce0`,`type:d36f0eb8c1b77d8f`]},"type:56676e1799a4b460":{declaration:`export type FormValidateHandler<Values extends object = Record<string, unknown>> = (
  values: FormValues<Values>,
  context: FormValidateContext
) => FormValidationResult | PromiseLike<FormValidationResult>`,relatedTypes:[`type:d36f0eb8c1b77d8f`,`type:8e860077b7604e9c`,`type:6ef6706b2eb8ac11`]},"type:75519db2eb983086":{declaration:`export type FormInteractionValidationTrigger = Exclude<
  FormValidationTrigger,
  'submit'
>`,relatedTypes:[`type:858fd7190b3170e2`]},"type:ce4b3ecda09dfd90":{declaration:`export type FormSubmitErrorMapper = (
  reason: unknown
) => FormSubmissionFailure | undefined`,relatedTypes:[`type:8a5b121b2e8685d3`]},"type:9572df566cff6ef3":{declaration:`export interface FormRootSlotProps {
  readonly state: FormState
  readonly validation: FormState['validation']
  readonly submission: FormState['submission']
  readonly valid: boolean
  readonly touched: boolean
  readonly dirty: boolean
  readonly submitted: boolean
  readonly submitCount: number
  readonly submitStarted: FormSubmitStartedAction
  readonly submitSucceeded: FormSubmitSucceededAction
  readonly submitFailed: FormSubmitFailedAction
  readonly replaceIssues: FormReplaceIssuesAction
  readonly reinitialize: FormReinitializeAction
  readonly reset: FormResetAction
}`,relatedTypes:[`form-state`,`type:05ee55e1f8e87593`,`type:834a751e3d9afc53`,`type:201b682d185fb1b8`,`type:a80cc8619a4fe4ff`,`type:dfcee43d91bc5746`,`type:437e477539e9a8de`],typeSummary:`{ state, validation, submission, valid, touched, dirty, submitted, submitCount, … }`},"type:99a394de55d9bc1c":{declaration:`export type FormElementSource<ElementType extends HTMLElement = HTMLElement> =
  Readonly<ShallowRef<ElementType | null | undefined>> | (() => ElementType | null)`,relatedTypes:[]},"type:ce54ff4d852d9e6c":{declaration:`export type FormSubmissionSource =
  | readonly FormSubmissionRegistration[]
  | (() => readonly FormSubmissionRegistration[])`,relatedTypes:[`form-submission-registration`]},"type:4e073803fe3ace99":{declaration:`export type FormLabelMode = 'for' | 'labelledby' | 'legend'`,relatedTypes:[]},"type:083603496d7626ad":{declaration:`export interface FormControlCapabilities {
  readonly id?: boolean
  readonly name?: boolean
  readonly form?: boolean
  readonly describedBy?: boolean
  readonly invalid?: boolean
  readonly labelledBy?: boolean
  readonly required?: boolean
  readonly disabled?: boolean
  readonly readonly?: boolean
}`,relatedTypes:[],typeSummary:`{ id?, name?, form?, describedBy?, invalid?, labelledBy?, required?, disabled?, … }`},"type:b88d58ce0c31ffac":{declaration:`export type FormMetadataAttribute =
  | 'id'
  | 'name'
  | 'form'
  | 'required'
  | 'disabled'
  | 'readonly'
  | 'aria-describedby'
  | 'aria-errormessage'
  | 'aria-invalid'
  | 'aria-labelledby'
  | 'aria-disabled'
  | 'aria-required'
  | 'aria-readonly'`,relatedTypes:[],typeSummary:`'id' | 'name' | 'form' | 'required' | …`},"type:92460a74576dc29f":{declaration:`export type FormControlSubmissionElement =
  HTMLButtonElement | HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement`,relatedTypes:[]},"type:0bb35fd93da2f20b":{declaration:`export type FormControlRelativePath =
  FormControlPathSegment | readonly FormControlPathSegment[]`,relatedTypes:[`type:2ad8cd17bc7ff737`]},"type:2a0b1acec0a61269":{declaration:`export interface FormSubmissionCapabilities {
  readonly name?: boolean
  readonly form?: boolean
  readonly required?: boolean
  readonly disabled?: boolean
  readonly readonly?: boolean
}`,relatedTypes:[]},"type:d36f0eb8c1b77d8f":{declaration:`export type FormValues<Shape extends object = Record<string, unknown>> =
  Readonly<Shape>`,description:`폼의 입력값이나 출력값 객체를 읽기 전용으로 다룹니다.`,relatedTypes:[]},"type:a615624c3fc09c6a":{declaration:`export type FormSubmitHandler<Values extends object = Record<string, unknown>> = (
  event: FormSubmitEvent<Values>
) => FormSubmitResult | PromiseLike<FormSubmitResult>`,description:`검증된 제출 이벤트를 받아 동기 또는 비동기로 제출 결과를 반환합니다.`,relatedTypes:[`form-submit-event`,`type:e4d55b157f52a563`]},"type:38aede9e14d734ec":{declaration:`type FormHandlerOptions<Values extends object, Events extends object> = {
  submit: FormSubmissionHandler<Values>
  events?: FormEvents & Events
}`,description:"검증을 마친 값을 처리하는 `submit`과 Form의 Vue 이벤트를 받는 `events`를 담습니다.",relatedTypes:[`form-submission-handler`,`type:a1e0eed473e2262a`]},"type:0b392b9abb54530a":{declaration:`type FormValues<Schema> = [Schema] extends [FormSchema<object, infer Output>]
  ? Output
  : Record<string, unknown>`,description:"스키마가 제공되면 검증 후 반환하는 출력 타입을 사용합니다. 스키마가 생략될 수 있으면 필드값은 `unknown`입니다.",relatedTypes:[`type:d4782749d27775f8`]},"type:5fe0e0bd27b14902":{declaration:`type FormHandlerBinding<Schema> = {
  schema: Schema
  bindings: ListenerBindings<FormEvents> & {
    submit: FormSubmissionHandler<FormValues<Schema>>
  }
}`,description:"Form의 `:schema`와 `v-bind`에 각각 연결할 검증 스키마와 핸들러입니다.",relatedTypes:[`listener-bindings`,`type:a1e0eed473e2262a`,`form-submission-handler`,`type:0b392b9abb54530a`]},"type:901066ee3cc3e48a":{declaration:`export interface FormFieldSlotProps {
  readonly id: string
  readonly controlId: string
  readonly labelId: string
  readonly descriptionId: string
  readonly messageId: string
  readonly describedBy: string
  readonly valid: boolean
  readonly touched: boolean
  readonly dirty: boolean
  readonly issues: readonly FormIssue[]
  readonly relatedIssues: readonly FormIssue[]
  readonly setMeta: (meta: FormFieldMetaInput) => boolean
  readonly replaceIssues: (
    source: FormIssueSource,
    issues: readonly FormIssue[]
  ) => boolean
  readonly upsertIssue: (issue: FormIssue) => boolean
  readonly removeIssue: (issueId: string | number) => boolean
  readonly clearIssues: (source?: FormIssueSource) => boolean
}`,relatedTypes:[`type:e726e5aa0bf23472`,`type:41ccb9363969c16f`,`type:2b4c3f746bc5fecb`],typeSummary:`{ id, controlId, labelId, descriptionId, messageId, describedBy, valid, touched, … }`},"type:4b866583c5e9a5af":{declaration:`export interface FormSubmitSlotProps {
  readonly valid: boolean
  readonly submitting: boolean
  readonly canSubmit: boolean
  readonly submission: FormState['submission']
}`,relatedTypes:[`form-state`]},"type:995ccc63a518c678":{declaration:`export interface FormSummarySlotProps {
  readonly validation: FormState['validation']
  readonly submission: FormState['submission']
  readonly issues: readonly FormIssue[]
  readonly serverIssues: readonly FormIssue[]
  readonly firstIssue: FormIssue | null
  readonly valid: boolean
}`,relatedTypes:[`form-state`,`type:e726e5aa0bf23472`]},"type:9f15f1da78040fe2":{declaration:`export type FormSelectorFunction<Selected> = (state: FormState) => Selected`,relatedTypes:[`form-state`]},"type:72c7f98c7cf2bb9b":{declaration:`export type FormFieldSelectorFunction<Selected> = (
  field: FormFieldState | null
) => Selected`,relatedTypes:[`type:be5590e7b33124ba`]},"type:0eebc5f5515310cd":{declaration:`type FullscreenControls = Pick<UseFullscreenReturn, 'enter' | 'exit'>`,relatedTypes:[`type:0ff2842dbabb1fd1`]},"type:c24fb43543ca14b3":{declaration:`export type FullscreenOperation = 'enter' | 'exit'`,relatedTypes:[]},"type:913beaae044b62a1":{declaration:`export interface FileMessages {
  /** Placeholder and button of a picker without a selected file. */
  readonly chooseFile: string
  /** Picker button of a card that already holds files. */
  readonly chooseAgain: string
  readonly replaceFile: (name: string) => string
  readonly removeFile: (name: string) => string
  /** Clear control of a selection of several files. */
  readonly clearAll: string
  readonly noFileSelected: string
  /** Name of the selected files of a read-only input and of its file list. */
  readonly selectedFiles: string
  readonly selectedCount: (count: number) => string
  /** Description of a read-only file control. */
  readonly readOnly: string
  /** Shown while files are dragged over a picker. */
  readonly dropFiles: string
  /** Instructions of an empty card picker. */
  readonly dropOrPaste: string
  readonly pickerDisabled: string
  readonly errorCountExceeded: string
  readonly errorSizeExceeded: string
  readonly errorTotalSizeExceeded: string
  readonly errorTypeRejected: string
  readonly errorDirectoryRejected: string
  /** Selection error without a more specific message. */
  readonly errorSelection: string
  /** Name of a file list without a \`label\`. */
  readonly list: string
  /** Name shown for a file list item with a blank name. */
  readonly unnamedFile: string
  /** Title of a thumbnail that opens a preview in the page. */
  readonly preview: string
  /** Title of a thumbnail that opens its preview in a new tab. */
  readonly previewNewTab: string
  readonly previewFile: (name: string) => string
  readonly previewFileNewTab: (name: string) => string
  /** Name of the image and video preview of a file list. */
  readonly previews: string
  readonly download: string
  readonly downloadFile: (name: string) => string
  /** Name of the search region of a text preview. */
  readonly textSearchRegion: string
  /** Label and placeholder of the text preview search field. */
  readonly textSearch: string
  /** Name of the match position of a text preview search. */
  readonly searchResults: string
  readonly noMatches: string
  readonly previousResult: string
  readonly nextResult: string
  readonly textLoading: string
  readonly textLoadFailed: string
  /** Shown when a text preview holds only the start of a file. */
  readonly textTruncated: (kibibytes: number) => string
  readonly emptyFile: string
  readonly wrapLines: string
  readonly copy: string
  readonly copied: string
  readonly copyAgain: string
  /** Title of the text preview copy button. */
  readonly copyPreviewText: string
  readonly retry: string
  readonly retryFile: (name: string) => string
  readonly cancel: string
  readonly upload: string
  /** Name of a single file upload control. */
  readonly fileUpload: string
  readonly uploadFailed: string
  readonly uploadProgress: string
  readonly cancelUpload: string
  readonly cancelFileUpload: (name: string) => string
  readonly fileUploadProgress: (name: string) => string
  readonly statusQueued: string
  readonly statusUploading: string
  readonly statusSucceeded: string
  readonly statusFailed: string
  readonly statusCanceled: string
  /** Name of an upload queue without a \`label\`. */
  readonly queue: string
  readonly queueCompleted: (completed: number, total: number) => string
  readonly queueError: string
  readonly queueStart: string
  readonly queueCancel: string
  readonly queueReset: string
}`,relatedTypes:[],typeSummary:`{ chooseFile, chooseAgain, replaceFile(), removeFile(), clearAll, noFileSelected, selectedFiles, selectedCount(), … }`},"type:6286de347ecbd79a":{declaration:`export interface FormMessages {
  /** Marker after the label of a required field. */
  readonly requiredMarker: string
  /** Validation message of a required choice control without a selection. */
  readonly requiredSelection: string
}`,relatedTypes:[]},"type:488b74f81ae06553":{declaration:`export type FieldDigits = readonly [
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
]`,relatedTypes:[]},"type:3869ae1ce3282738":{declaration:`type Fields<Row, Default extends string, Value, Prop extends string = Default> =
  Default extends FieldOf<Row, Value>
    ? {
        readonly [Key in Prop]?: FieldOf<Row, Value>
      }
    : {
        readonly [Key in Prop]: FieldOf<Row, Value>
      }`,relatedTypes:[`type:a698a9dfbece4ed5`],typeSummary:`조건부 타입`},"type:683519d687fd2c7e":{declaration:`interface FillStyle {
  readonly fill?: string
  readonly opacity?: number
}`,relatedTypes:[]},"type:43f13c396b049841":{declaration:`export type FeedDirection = CollectionWindowDirection`,relatedTypes:[`type:6e8a5f36a598d4b8`]},"type:fd8fb5de5b6e6cc8":{declaration:`export type FilePolicyErrorCode =
  | 'form-file-policy-invalid'
  | 'form-file-selection-invalid'
  | 'form-file-count-exceeded'
  | 'form-file-size-exceeded'
  | 'form-file-total-size-exceeded'
  | 'form-file-type-rejected'
  | 'form-file-metadata-ceiling-exceeded'`,relatedTypes:[],typeSummary:`'form-file-policy-invalid' | 'form-file-selection-invalid' | 'form-file-count-exceeded' | 'form-file-size-exceeded' | …`},"type:321c6897b62b3c90":{declaration:`export type FileUploadSnapshot<
  T extends FileMetadata = FileMetadata,
  Receipt = unknown
> = RevisionSnapshot<FileUploadState<T, Receipt> | null>`,relatedTypes:[`type:36de60440893dd9f`,`type:884b64a1fb0a6785`,`type:b89caae45c92869b`]},"type:414adcc86912aa4e":{declaration:`export type FileUploadErrorCode =
  | FilePolicyErrorCode
  | 'form-upload-event-invalid'
  | 'form-upload-transition-rejected'
  | 'form-upload-attempt-stale'
  | 'form-upload-progress-invalid'`,relatedTypes:[`type:fd8fb5de5b6e6cc8`]},"type:90c392fdc8d56d93":{declaration:`export interface FileUploadGroupState<ID extends StableID = StableID> {
  readonly connected: boolean
  readonly ids: readonly ID[]
  readonly concurrency: number
  readonly pending: number
  /** Occupied slots, including synchronous adapter setup. */
  readonly active: number
  readonly counts: FileUploadGroupCounts
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:6a4eac7fcd48d17d`]},"type:b89caae45c92869b":{declaration:`export type FileUploadState<
  T extends FileMetadata = FileMetadata,
  Receipt = unknown
> = FileUploadBase<T, Receipt> &
  (
    | {
        readonly status: 'queued' | 'canceled'
      }
    | {
        readonly status: 'uploading'
        readonly attempt: FileUploadAttempt
      }
    | {
        readonly status: 'succeeded'
        readonly receipt: Receipt
      }
    | {
        readonly status: 'failed'
        readonly error: unknown
      }
  )`,relatedTypes:[`type:36de60440893dd9f`,`type:b46fcdebe34c9cd1`,`type:c7561880fc0a05f0`],typeSummary:`FileUploadBase<T, Receipt> & ({ status: 'queued' | 'canceled' } | { status: 'uploading', attempt } | { status: 'succeeded', receipt } | { status: 'failed', error })`},"type:8e860077b7604e9c":{declaration:`export interface FormValidateContext {
  readonly trigger: FormValidationTrigger
  readonly intent: FormValidationIntent
  readonly changedFieldId: string | null
  readonly signal: AbortSignal
}`,relatedTypes:[`type:858fd7190b3170e2`,`type:f0a8db991b628d27`]},"type:6ef6706b2eb8ac11":{declaration:`export interface FormValidationResult {
  readonly issues?: readonly FormValidationIssue[]
}`,relatedTypes:[`type:766636d0db26e0cd`]},"type:05ee55e1f8e87593":{declaration:`export type FormSubmitStartedAction = () => number | null`,relatedTypes:[]},"type:834a751e3d9afc53":{declaration:`export type FormSubmitSucceededAction = (generation: number) => boolean`,relatedTypes:[]},"type:201b682d185fb1b8":{declaration:`export type FormSubmitFailedAction = (
  generation: number,
  result: {
    readonly failure?: FormSubmissionFailure
    readonly issues?: readonly FormIssue[]
  }
) => boolean`,relatedTypes:[`type:8a5b121b2e8685d3`,`type:e726e5aa0bf23472`]},"type:a80cc8619a4fe4ff":{declaration:`export type FormReplaceIssuesAction = (
  source: FormIssueSource,
  issues: readonly FormIssue[]
) => boolean`,relatedTypes:[`type:2b4c3f746bc5fecb`,`type:e726e5aa0bf23472`]},"type:dfcee43d91bc5746":{declaration:`export type FormReinitializeAction = (options?: FormReinitializeOptions) => void`,relatedTypes:[`type:aac44cfe9821d68f`]},"type:437e477539e9a8de":{declaration:`export type FormResetAction = () => void`,relatedTypes:[]},"type:2ad8cd17bc7ff737":{declaration:`export type FormControlPathSegment = string | number`,relatedTypes:[]},"type:2a7cfbe81fb3e9a5":{declaration:`export interface Field<ID extends StableID = StableID> {
  readonly id: ID
  readonly name: string | null
  readonly touched: boolean
  readonly dirty: boolean
  readonly valid: boolean
  readonly issues: readonly Issue<ID>[]
  readonly relatedIssues: readonly Issue<ID>[]
}`,relatedTypes:[`type:a807f85bc3d02e54`,`type:f78522851d4a0de7`]},"type:e4d55b157f52a563":{declaration:`export type FormSubmitResult =
  | void
  | {
      readonly ok: true
    }
  | {
      readonly ok: false
      readonly failure?: FormSubmissionFailure
      readonly issues?: readonly FormSubmitIssue[]
    }`,description:"반환값을 생략하거나 `ok`로 제출 성공 여부를 알립니다. 실패 시 표시할 오류를 함께 전달할 수 있습니다.",relatedTypes:[`type:8a5b121b2e8685d3`,`type:b41ae3dfd56bbd44`]},"type:a1e0eed473e2262a":{declaration:`type FormEvents = ComponentHandlers<typeof UIForm>`,description:`네이티브 제출과 초기화 알림을 받는 Form의 Vue 이벤트 핸들러입니다.`,relatedTypes:[`component-handlers`]},"type:e726e5aa0bf23472":{declaration:`export interface FormIssue extends DomainFormIssue<string> {}`,relatedTypes:[`type:f78522851d4a0de7`]},"type:41ccb9363969c16f":{declaration:`export interface FormFieldMetaInput extends DomainFormFieldMetaInput {}`,relatedTypes:[`type:75febce99a9a95ab`]},"type:be5590e7b33124ba":{declaration:`export interface FormFieldState extends DomainFormFieldState<string> {}`,relatedTypes:[`type:2a7cfbe81fb3e9a5`]},"type:467a9f932086b1b6":{declaration:`type FullscreenMethods = Pick<FullscreenConnection, 'enter' | 'exit' | 'refresh'>`,relatedTypes:[`type:0ed5efa7979eac61`]},"type:21654c62225d4007":{declaration:`type FunctionProps<Component> = Component extends (
  props: infer Props,
  ...args: never[]
) => unknown
  ? Props
  : never`,relatedTypes:[]},"type:6a4eac7fcd48d17d":{declaration:`export type FileUploadGroupCounts = Readonly<
  Record<FileUploadState['status'], number>
>`,relatedTypes:[`type:b89caae45c92869b`]},"type:b46fcdebe34c9cd1":{declaration:`interface FileUploadBase<
  T extends FileMetadata,
  Receipt
> extends FileUploadProgress {
  readonly file: T
  /** Type-only: narrowing an active state must retain its future receipt type. */
  readonly [receiptType]?: Receipt
}`,relatedTypes:[`type:36de60440893dd9f`,`type:659413f5f01d4338`],typeSummary:`{ file }`},"type:766636d0db26e0cd":{declaration:`export interface FormValidationIssue {
  readonly message: string
  readonly path?: FormFieldPath
  readonly relatedPaths?: readonly FormFieldPath[]
}`,relatedTypes:[`type:5fbc0387b411bfab`]},"type:b41ae3dfd56bbd44":{declaration:`export type FormSubmitIssue = FormIssueInput`,relatedTypes:[`type:4a2fd7eaa191885e`]},"type:75febce99a9a95ab":{declaration:`export interface FieldMeta {
  readonly name?: string | null
  readonly touched?: boolean
  readonly dirty?: boolean
}`,relatedTypes:[]},"type:0ed5efa7979eac61":{declaration:`export interface FullscreenConnection {
  getSnapshot(): FullscreenSnapshot
  refresh(): Result<void, FullscreenErrorCode>
  /** Invokes the native method before returning, preserving caller activation. */
  enter(): Promise<Result<void, FullscreenErrorCode>>
  /** Refuses to exit when another element owns fullscreen. */
  exit(): Promise<Result<void, FullscreenErrorCode>>
  /** Revokes observation/settlement, not native fullscreen or an in-flight browser request. */
  disconnect(): void
}`,relatedTypes:[`fullscreen-snapshot`,`type:d92f39c85a24b151`,`fullscreen-error-code`],typeSummary:`{ getSnapshot(), refresh(), enter(), exit(), disconnect() }`},"type:659413f5f01d4338":{declaration:`export interface FileUploadProgress {
  readonly loaded: number
  /** Unknown until the adapter reports a total; never inferred from file.size. */
  readonly total: number | null
}`,relatedTypes:[]},"type:082f7f39491adc4d":{declaration:`interface FailureResult {
  readonly issues: readonly Issue[]
}`,description:"검증에서 발견한 문제를 `issues`로 전달합니다.",relatedTypes:[`type:a04a1826d1d6b44e`]}}})))()}n();export{t as default};