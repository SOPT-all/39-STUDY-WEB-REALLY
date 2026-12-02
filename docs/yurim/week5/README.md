# Week5. State 관리하기

> Input/ State 구조·공유·보존과 초기화/ Reducer/ Context/ 앱 확장

Week4에서는 State를 어떻게 업데이트하는지 알아봤다면?  
이번에는 **무엇을 기억하고, 어디에 두고, 누구와 공유할지** 정해보자.

State 관리하다가 나의 상태부터 관리하게 되는 주차 ..  
범위가 꽤 있으니 하나씩 연결해서 가보겠습니다,응응.

## 학습 자료

1. [State를 사용해 Input 다루기](https://ko.react.dev/learn/reacting-to-input-with-state)
2. [State 구조 선택하기](https://ko.react.dev/learn/choosing-the-state-structure)
3. [컴포넌트 간 State 공유하기](https://ko.react.dev/learn/sharing-state-between-components)
4. [State를 보존하고 초기화하기](https://ko.react.dev/learn/preserving-and-resetting-state)
5. [State 로직을 Reducer로 작성하기](https://ko.react.dev/learn/extracting-state-logic-into-a-reducer)
6. [Context를 사용해 데이터를 깊게 전달하기](https://ko.react.dev/learn/passing-data-deeply-with-context)
7. [Reducer와 Context로 앱 확장하기](https://ko.react.dev/learn/scaling-up-with-reducer-and-context)

---

## 1. State를 사용해 Input 다루기

### 리뷰 제출 버튼, 언제 눌릴 수 있어야 할까?

리뷰 폼을 만든다고 해보자?

- 입력 중이면 내용을 수정할 수 있음
- 비어 있으면 제출 버튼을 비활성화
- 제출 중이면 중복 제출을 막음
- 성공하면 완료 화면을 보여줌
- 실패하면 오류를 보여주고 다시 입력받음

React에서는 각 상황의 UI를 State로 표현한다.

```jsx
const [message, setMessage] = useState("");
const [status, setStatus] = useState("typing");
const [error, setError] = useState(null);

const isSubmitting = status === "submitting";
const isEmpty = message.trim().length === 0;
```

`isSubmitting`과 `isEmpty`는 기존 값으로 계산할 수 있다.  
따로 State에 저장할 필요가 ❌❌

### 입력값과 화면 연결하기

아래 코드는 컴포넌트 안에서 사용하는 ex)

```jsx
async function handleSubmit(event) {
  event.preventDefault();

  if (isEmpty || isSubmitting) return;

  setStatus("submitting");
  setError(null);

  try {
    await submitReview(message);
    setStatus("success");
  } catch (error) {
    setError(error.message);
    setStatus("typing");
  }
}

if (status === "success") {
  return <p>리뷰 제출 complete 💅🏽</p>;
}

return (
  <form onSubmit={handleSubmit}>
    <textarea
      value={message}
      onChange={(event) => setMessage(event.target.value)}
      disabled={isSubmitting}
    />
    <button type="submit" disabled={isEmpty || isSubmitting}>
      {isSubmitting ? "제출ing .." : "리뷰 제출"}
    </button>
    {error && <p role="alert">{error}</p>}
  </form>
);
```

`submitReview`는 서버 요청을 수행하는 함수라고 가정했다?

입력 → State 변경 → 해당 State의 JSX 계산.  
요청 성공/ 실패도 State 변경으로 화면에 반영한다.

### UI를 만들기 전에 생각할 순서

1. 가능한 화면 상태를 나열
2. 어떤 사용자 행동이나 요청 결과가 상태를 바꾸는지 찾을 것
3. 필요한 State를 정할 것
4. 계산 가능한 값과 중복된 State를 줄일 것
5. 이벤트 핸들러를 연결

### H황의 한 줄 정리

입력ing/ 제출ing/ 완료 상태의 화면을 먼저 생각해두자.  
버튼만 만들고 나중에 수습하는 HWANG 되지말자구.

---

## 2. State 구조 선택하기

### State 多多? 든든할 줄 알았는데

기억할 값이 늘면 동기화할 일도 늘어난다.

| 원칙                  | 생각해볼 것                            |
| --------------------- | -------------------------------------- |
| 연관된 State 묶기     | 항상 함께 바뀌는 값인가?               |
| 모순 피하기           | 동시에 성립하면 안 되는 상태가 있는가? |
| 불필요한 State 줄이기 | 기존 값으로 계산할 수 있는가?          |
| 중복 줄이기           | 같은 데이터를 여러 곳에 저장했는가?    |
| 깊은 중첩 피하기      | 수정할 때 복사가 너무 길어지는가?      |

### 제출 중이면서 제출 완료? 둘 다 true?

```jsx
const [isSubmitting, setIsSubmitting] = useState(false);
const [isSent, setIsSent] = useState(false);
```

두 값을 따로 바꾸다가 모순된 조합이 생길 수 있다.

```jsx
const [status, setStatus] = useState("typing");
// "typing" / "submitting" / "success"
```

동시에 성립할 수 없는 상태는 하나의 값으로 표현하? 관리하기 easy ~~

### 이름 합치기까지 State가 필요할까?

```jsx
const [firstName, setFirstName] = useState("유림");
const [lastName, setLastName] = useState("HWANG");

const fullName = lastName + firstName;
```

이름을 수정할 때마다 `fullName`까지 업데이트할 필요가 없다.  
렌더링할 때 계산하면 됨.

### 선택한 팀원은 객체 대신 ID로

```jsx
const [members, setMembers] = useState(initialMembers);
const [selectedId, setSelectedId] = useState(1);

const selectedMember = members.find((member) => member.id === selectedId);
```

선택한 객체까지 별도 State에 저장하면 목록 수정 후 선택값과 어긋날 수 있다.  
ID로 찾으면 현재 목록의 데이터를 사용한다.

### Props로 초기화하면 계속 따라갈까?

```jsx
function ReviewInput({ initialMessage }) {
  const [message, setMessage] = useState(initialMessage);
  //...
}
```

초기값은 첫 렌더링에 사용된다.  
이후 `initialMessage` prop이 바뀐다고
`message`가 자동으로 바뀌지는 ❌❌

처음 값만 받아 독립적으로 편집하려는 의도인지 확인할 것 !!

### H황의 한 줄 정리

기억해야 하는 값만 기억하자.  
State에도 짐 정리가 필요함.

---

## 3. 컴포넌트 간 State 공유하기

### 발표 패널은 한 번에 하나만 열어주세요

각 패널이 `isOpen`을 따로 가지면
두 개가 동시에 열릴 수 있다.

하나만 열어야 한다면?  
**가장 가까운 공통 부모로 State를 끌어올린다.**

```jsx
import { useState } from "react";

export default function StudyPanels() {
  const [activeId, setActiveId] = useState("article");

  return (
    <>
      <Panel
        title="아티클"
        isOpen={activeId === "article"}
        onOpen={() => setActiveId("article")}
      >
        이번 주 개념 정리
      </Panel>
      <Panel
        title="실습"
        isOpen={activeId === "practice"}
        onOpen={() => setActiveId("practice")}
      >
        이번 주 챌린지 풀이
      </Panel>
    </>
  );
}

function Panel({ title, isOpen, onOpen, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {isOpen ? (
        <div>{children}</div>
      ) : (
        <button type="button" onClick={onOpen}>
          열기
        </button>
      )}
    </section>
  );
}
```

부모가 `activeId`를 관리하고, 자식은 Props로 받은 값에 따라 표시한다.  
자식의 클릭은 전달받은 함수를 통해 부모에게 변경을 요청한다.

### 제어/ 비제어 컴포넌트

- 중요한 동작을 Props로 제어하면? **제어 컴포넌트**
- 자체 State로 관리하면? **비제어 컴포넌트**

하나의 컴포넌트에도 두 성격이 함께 있을 수 있다.

위 `Panel`의 열림 상태는 부모가 제어한다.  
별도의 내부 State가 필요한 기능까지 전부 부모로 옮길 필요는 ❌❌

### 하나의 정보에는 하나의 관리 주체

공유한다고 같은 State를 각자 복사해두고 맞추려 하면 동기화할 일이 생긴다.  
함께 써야 하는 정보의 관리 주체를 정하고 필요한 곳에 전달하자.

### H황의 한 줄 정리

둘이 함께 바뀌어야 하면 공통 부모에게 맡기자.  
각자 기억하고// 서로 눈치 보는 구조는 이제 그만하는 걸로 해 ..

---

## 4. State를 보존하고 초기화하기

### 같은 컴포넌트면 기억도 무조건 같을까?

React는 **렌더 트리의 위치와 컴포넌트 타입, key**를 기준으로 State를 연결한다.

| 상황                           | State                         |
| ------------------------------ | ----------------------------- |
| 같은 위치에 같은 타입·key 유지 | 보존                          |
| 컴포넌트 제거                  | 해당 State 제거               |
| 같은 위치의 타입 변경          | 해당 하위 트리 초기화         |
| key 변경                       | 새 컴포넌트로 취급하여 초기화 |

JSX 코드가 파일의 어디에 적혔는지보다 **반환된 트리에서의 위치**가 중요.

### Props만 바뀌면 내부 State는?

```jsx
<ReviewDraft reviewerId={selectedId} />
```

같은 위치·타입·key가 유지되면,
리뷰어가 바뀌어도 초안 State는 남을 수 있다.
리뷰어마다 새 초안으로 시작하려면?

```jsx
<ReviewDraft key={selectedId} reviewerId={selectedId} />
```

```jsx
function ReviewDraft({ reviewerId }) {
  const [draft, setDraft] = useState("");

  return (
    <label>
      {reviewerId}님's 리뷰 초안
      <textarea
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />
    </label>
  );
}
```

key가 바뀌면 입력값을 포함한 하위 트리가 새로 만들어진다.

벋, 이전 리뷰어의 초안을 자동 보관해주는 기능은 ❌❌
리뷰어별 초안을 유지하려면 부모 등에 ID별 데이터를 저장해야 한다.

### key는 매 렌더링마다 바꾸면 안 돼?

```jsx
<ReviewDraft key={Math.random()} reviewerId={selectedId} />
```

다시 렌더링될 때마다 새로운 key가 생겨 State가 초기화될 수 있다.  
입력할 때마다 초안 사라지면 당황, 그 잡채.

key는 형제 사이에서 대상을 구분하며,
일반 prop으로 전달되지 않는다.

### 컴포넌트 정의도 바깥에

부모 함수 안에서 자식 컴포넌트 함수를 정의하면 부모 렌더링마다 새 타입이 생길 수 있다.  
자식 State가 의도치 않게 초기화되지 않도록 컴포넌트는 최상위에 정의한다.

### H황의 한 줄 정리

Props가 바뀌는 것과 컴포넌트의 정체성이 바뀌는 것을 구분하자.  
리뷰어는 바뀌었는데 이전 초안이 남는 이유, 여기 있었네요.

---

## 5. State 로직을 Reducer로 작성하기

### 추가/ 완료/ 삭제 핸들러가 점점 길어진다면?

Week4에서는 이벤트 핸들러마다 다음 배열을 만들었다.  
업데이트 종류가 늘어나면 그 로직을 **Reducer 함수로 모은다? 가넝한.**

- 이벤트 핸들러는 **무슨 일이 있었는지** Action을 전달한다.
- Reducer는 **현재 State와 Action**으로 다음 State를 계산한다.

### Real:ly 과제 목록의 규칙 모아보기

아래 함수는 마지막 통합 예제에서도 사용함.

**tasksReducer.js**

```jsx
export default function tasksReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [...tasks, { id: action.id, text: action.text, done: false }];

    case "toggled":
      return tasks.map((task) =>
        task.id === action.id ? { ...task, done: !task.done } : task,
      );

    case "deleted":
      return tasks.filter((task) => task.id !== action.id);

    default:
      throw new Error("알 수 없는 Action: " + action.type);
  }
}
```

컴포넌트에서는 `useReducer`로 연결한다.

```jsx
const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

function handleAdd(text) {
  dispatch({
    type: "added",
    id: crypto.randomUUID(),
    text,
  });
}
```

ID 생성은 이벤트 핸들러에서 하고,
Reducer는 전달받은 정보로 계산한다.

### Action은 사건을 설명하게

```jsx
dispatch({ type: "toggled", id: taskId });
```

`type`은 어떤 사건인지, 나머지 속성은 처리에 필요한 정보다.  
이름은 관례이며 프로젝트에서 일관되게 정하면 된다.

### Reducer에서도 불변성은 계속

기존 배열에 `push`하거나 객체를 직접 수정하면 ❌❌
API 요청/ 타이머 같은 사이드 이펙트도 Reducer 밖에서 처리한다.

`dispatch` 직후 실행 중인 코드의 State가 즉시 바뀌는 것도 아니다.  
Week3의 스냅샷, 아직 함께

### H황의 한 줄 정리

이벤트 핸들러에서 사건을 전달하고,  
Reducer에서 다음 State를 계산하자.

---

## 6. Context를 사용해 데이터를 깊게 전달하기

### 나는 안 쓰는데 전달만 세 번째

```text
StudyPage
└── Layout
    └── Sidebar
        └── MemberBadge
```

`MemberBadge`가 팀원 정보를 쓰는데
중간 컴포넌트들이 전달만 반복하면 **Prop drilling**이 생김.

Context를 쓰면 중간마다 Props를 연결하지 않고 하위 컴포넌트에서 값을 읽을 수 있다.

### 만들고/ 제공하고/ 읽고

```jsx
import { createContext, useContext } from "react";

const StudyContext = createContext("Real:ly");

export default function StudyPage() {
  return (
    <StudyContext.Provider value="Real:ly Week5">
      <MemberBadge />
    </StudyContext.Provider>
  );
}

function MemberBadge() {
  const studyName = useContext(StudyContext);

  return <p>{studyName} 동지s 반갑습네다</p>;
}
```

1. 컴포넌트 밖에서 Context를 만들고
2. Provider로 하위 트리에 값을 제공
3. `useContext`로 읽을 것

실제 트리가 깊어져도 읽는 방식은 SAME

### 가장 가까운 Provider의 값을 읽는다

같은 Context의 Provider가 여러 개면?
소비자 위의 **가장 가까운 Provider**를 찾는다.

Provider가 없으면 `createContext`의 기본값을 사용한다.  
기본값 자체가 State처럼 업데이트되는 것은 ❌❌

컴포넌트에서 호출한 `useContext`는 그 컴포넌트가 반환하는 Provider의 영향을 받지 ❌❌
자신보다 위에 있는 Provider를 찾기 때문임 !!

### Context 넣기 전에 Props도 살펴보기

Props 전달은 데이터 흐름을 보여준다.  
`children`으로 필요한 컴포넌트를 배치하면 전달 단계를 줄일 수도 있다.

Context는 테마/ 현재 계정/ 공통 화면 데이터처럼
여러 하위 컴포넌트에서 필요한 정보를 전달할 때 고려하자.

Provider의 값이 바뀌면 해당 Context를 읽는 컴포넌트도 RE렌더링된다.

### H황의 한 줄 정리

Context는 하위 트리에 정보를 제공하는 방법.  
State를 어디서 관리할지는 따로 정해야 한다.

---

## 7. Reducer와 Context로 앱 확장하기

### 업데이트 규칙도 모았고, 깊이 전달도 배웠다면

**it's time to** 둘을 연결해볼 시간

- `useReducer`는 Provider 컴포넌트에서 State를 관리.
- Context는 과제 목록과 `dispatch`를 하위 트리에 제공.
- 화면은 필요한 값을 읽고 Action을 전달.

목록을 읽는 Context와 Action을 전달하는 Context를 나눠본다.

### TasksContext.js

5번의 `tasksReducer.js`와 같은 폴더에 둔다.

```jsx
import { createContext, useContext, useReducer } from "react";
import tasksReducer from "./tasksReducer.js";

const TasksContext = createContext(null);
const TasksDispatchContext = createContext(null);

const initialTasks = [
  { id: 1, text: "Week5 아티클 작성", done: false },
  { id: 2, text: "동지s PR 리뷰", done: false },
];

export function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

  return (
    <TasksContext.Provider value={tasks}>
      <TasksDispatchContext.Provider value={dispatch}>
        {children}
      </TasksDispatchContext.Provider>
    </TasksContext.Provider>
  );
}

export function useTasks() {
  return useContext(TasksContext);
}

export function useTasksDispatch() {
  return useContext(TasksDispatchContext);
}
```

### App.js

```jsx
import { TasksProvider, useTasks, useTasksDispatch } from "./TasksContext.js";

export default function App() {
  return (
    <TasksProvider>
      <h1>Real:ly 과제 현황</h1>
      <TaskList />
    </TasksProvider>
  );
}

function TaskList() {
  const tasks = useTasks();
  const dispatch = useTasksDispatch();

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <label>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => dispatch({ type: "toggled", id: task.id })}
            />
            {task.text}
          </label>
        </li>
      ))}
    </ul>
  );
}
```

과제 체크 → Action 전달 → Reducer 계산 → 새 State 제공 → 화면 갱신.

여기서 State의 관리 주체는 `TasksProvider`.  
같은 Provider 아래에서는 값을 공유하고, Provider를 각각 배치하면 각자 State를 가진다.

`useTasks`와 `useTasksDispatch`는 Context를 읽는 커스텀 Hook이다.  
이 예제에서는 `TasksProvider` 아래에서 사용한다.

### H황의 한 줄 정리

Reducer로 업데이트 규칙을 모으고, Context로 필요한 곳에 제공하자.  
이제 Props 전달 경로가 길어져도 관리할 방법이 생겼드아 !!

---

## Hwang's SELF questions?

1. **계산 가능한 값도 State에 넣으면 안 되나요?**  
   불필요하게 저장하면 원본과 계산값을 함께 맞춰야 한다.
   기존 Props나 State로 계산할 수 있는지 먼저 확인하자.

2. **공유 State는 무조건 앱 최상단으로 올려요?**  
   함께 사용하는 컴포넌트들의 가장 가까운 공통 부모부터 생각한다.

3. **리뷰어 prop을 바꿨는데 왜 초안이 남아요?**  
   같은 위치에 같은 타입·key가 유지되면 State도 보존될 수 있다.
   초기화가 목적이면 key로 대상을 구분할 수 있다.

4. **Reducer 쓰면 객체를 직접 바꿔도 돼요?**  
   불변성을 지키며 다음 State를 반환해야 한다.
   Immer를 사용하는 경우에는 제공받은 draft를 수정한다.

5. **Context를 쓰면 State가 자동으로 전역 관리돼요?**  
   값을 제공한 Provider 아래에서 공유된다.
   State 자체는 `useState`나 `useReducer` 등을 사용하는 컴포넌트에서 관리한다.

6. **Reducer와 Context는 꼭 같이 써야 해요?**  
   각각 사용할 수 있다.
   업데이트 로직이 복잡하고 여러 하위 컴포넌트가 데이터를 필요로 할 때 함께 고려한다.

---

## 이번 주 흐름 다시 보기

| 고민 ..                                  | 연결되는 개념?       |
| ---------------------------------------- | -------------------- |
| 사용자 행동에 따라 어떤 화면을 보여줄까? | State로 Input 다루기 |
| 무엇을 기억해야 할까?                    | State 구조           |
| 누가 값을 관리해야 할까?                 | State 끌어올리기     |
| 언제 기억을 유지하거나 지울까?           | 위치·타입·key        |
| 업데이트 규칙이 흩어져 있다면?           | Reducer              |
| 깊은 곳까지 같은 정보가 필요하다면?      | Context              |
| 복잡한 화면에서 함께 적용하려면?         | Reducer + Context    |

관리할 방법은 배웠고요.  
과제란 채우기는 직접 해야 하세요,응응. 💅🏽
