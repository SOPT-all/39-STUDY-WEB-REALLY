# Week5 - State 관리하기(Input, State 구조·공유·재설정, Reducer, Context)

📎 노션 아티클: [Week5 정리 보러가기] (https://app.notion.com/p/5-State-Input-State-Reducer-Context-42904acc5ae0809d9489d6133fb2c69e)

## 소개

React 공식문서 'State 관리하기'의 7개 문서를 정리했습니다.
명령형 대신 선언형으로 UI를 설계하는 5단계, 좋은 state 구조를 고르는 5가지 원칙, 여러 컴포넌트가 같은 state를 쓸 때 공통 부모로 끌어올리는 방법, 렌더 트리의 위치와 key로 state가 보존·초기화되는 원리를 다뤘습니다. 흩어진 state 업데이트 로직을 reducer로 모으는 방법, prop drilling 없이 context로 데이터를 깊게 전달하는 방법, 둘을 합쳐 TasksProvider와 사용자 정의 Hook으로 앱을 확장하는 방법까지 정리했고, 챌린지가 있는 6개 문서에서 1문제씩 풀었습니다.

## 다룬 내용

- State를 통해 Input 다루기
- State 구조 선택하기
- 컴포넌트 간 State 공유하기
- State를 보존하고 초기화하기
- State 로직을 Reducer로 작성하기
- Context를 사용해 데이터를 깊게 전달하기
- Reducer와 Context로 앱 확장하기
