# Swiper 네비게이션 버튼 비활성화(Disabled) 상태 통합 구현 계획

포트폴리오 전체의 Swiper 슬라이더(메인 프로젝트 2종 및 상세 페이지 결과 슬라이더)에서 현재 뷰포트 기준 모든 슬라이드가 화면에 노출되거나 첫/마지막 슬라이드에 도달한 경우 `PREV`/`NEXT` 버튼을 일관되게 비활성화(`disabled`) 상태로 전환하는 UX 개선 계획입니다.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> 아래 결정 사항은 사전 질의를 통해 확정된 사용자 선택을 반영합니다.

- **Confirmed Decision 1 — 전체 슬라이드 노출 시 버튼 처리**: 모든 슬라이드가 한 화면에 보일 때 버튼 영역을 숨기지 않고, `PREV`/`NEXT` 버튼을 `disabled` 상태로 명확히 구분해 표시합니다.
- **Confirmed Decision 2 — 적용 범위 및 경계(Boundary) 동작**: 메인 페이지 프로젝트 캐러셀과 프로젝트 상세 페이지 슬라이더 전체에 동일 규칙을 적용하며, 슬라이드가 넘쳐 이동 가능할 때도 첫 페이지에서는 `PREV`, 마지막 페이지에서는 `NEXT`를 비활성화합니다.

---

## 1. Overview & Core Concept

- **What It Does**: 각 Swiper 인스턴스의 잠금 상태(`isLocked`, 즉 현재 뷰포트의 `slidesPerView × rows` 안에 전체 슬라이드가 모두 수용되는지 여부)와 경계 상태(`isBeginning`, `isEnd`)를 실시간으로 동기화하여 네비게이션 버튼의 활성/비활성 상태를 제어합니다.
- **Target Audience / Persona**: 데스크탑·태블릿·모바일 환경에서 포트폴리오를 열람하는 채용 담당자 및 클라이언트.
- **Key Value**: 현재 화면에서 더 넘길 슬라이드가 있는지 없는지를 버튼 상태만으로 즉시 인지할 수 있어, 클릭해도 반응이 없는 혼란(Dead-click UX)을 제거합니다.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **데스크탑(1024px 이상) 진입**: 3열 × 2행 그리드(최대 6개 동시 노출)에 6개 이하 프로젝트가 모두 표시되므로 `PREV`와 `NEXT` 버튼이 모두 비활성화 상태로 렌더링됩니다.
  2. **태블릿/모바일 리사이징 또는 전환**: 화면 폭이 좁아져 1회 노출 슬라이드 수가 줄어들면 Swiper `breakpoint`/`resize` 이벤트에 따라 `NEXT` 버튼이 즉시 활성화됩니다.
  3. **슬라이드 탐색 및 경계 도달**: 첫 번째 페이지에서는 `PREV`가 비활성화되고 `NEXT`만 활성화되며, 중간 페이지에서는 양쪽 모두 활성화, 마지막 페이지 도달 시 `NEXT`가 비활성화됩니다.
  4. **상세 페이지 결과 슬라이더**: 모바일/데스크탑/배너 결과 슬라이더에서도 동일하게 첫 장(`PREV` 비활성화)과 마지막 장(`NEXT` 비활성화) 경계를 반영합니다.

- **Visual Identity & Theme**:
  - 기존 포트폴리오의 다크 캔버스(`#0a0a0a`~`#191919`), 네온 민트 포인트(`#c6f5f4`), 1px 헤어라인 보더 스타일을 그대로 유지합니다.
  - **활성(Enabled) 상태**: 기존과 동일한 선명한 흰색 텍스트/보더 및 호버 시 네온 민트 배경 전환 + 마그네틱 버튼 반응.
  - **비활성(Disabled) 상태**: 투명도(`opacity: 0.28`)와 보더 명도(`rgba(255, 255, 255, 0.25)`)를 낮추어 시각적으로 비활성임을 명확히 구분하고, 호버 시 네온 하이라이트 및 커서 반응(`cursor: not-allowed`)을 차단합니다.
  - **접근성 & 레이아웃 규율**: 네이티브 HTML `disabled` 속성과 `aria-disabled`를 함께 부여하고, 버튼 텍스트는 단일 라인을 유지하며 모바일 터치 영역(`40px+`) 기준을 준수합니다.

- **Interactive Feedback & Motion**:
  - 비활성화된 버튼에는 마그네틱 버튼(Magnetic Pull) 효과를 비활성화하여, 클릭할 수 없는 요소가 마우스 커서를 따라 움직이는 잘못된 어포던스를 방지합니다.
  - 상태 전환 시 200ms 이하의 부드러운 opacity/color 트랜지션을 적용합니다.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Swiper 상태 기반 동기화 (`watchOverflow` + 이벤트 구독)**
  - *Chosen Approach*: Swiper의 `watchOverflow: true`와 함께 `onSwiper`, `onSlideChange`, `onBreakpoint`, `onResize`, `onLock`, `onUnlock`, `onUpdate` 콜백에서 `isLocked`, `isBeginning`, `isEnd`를 읽어 상태를 갱신합니다.
  - *Why*: 반응형 브레이크포인트(모바일 1열 / 태블릿 2열 / 데스크탑 3열)가 바뀔 때마다 화면에 보이는 슬라이드 수가 달라지므로, 단순 아이템 개수 비교가 아니라 Swiper 레이아웃 계산 결과(`isLocked`)를 기준으로 삼아야 모든 해상도에서 정확합니다.
  - *Alternatives Considered*: CSS 미디어 쿼리로 특정 뷰포트에서 버튼을 일괄 비활성화하는 방식은 슬라이드 개수(2개 vs 6개 vs 12개) 변화에 대응할 수 없어 제외했습니다.

- **Decision 2 — 비활성 버튼의 마그네틱 효과 차단**
  - *Chosen Approach*: 마그네틱 래퍼 컴포넌트에 `disabled` prop을 추가해 비활성 시 포인터 트래킹을 중단하고 원위치로 고정합니다.
  - *Why*: `disabled` 버튼이 마우스에 반응해 움직이면 클릭 가능한 요소로 오인하게 됩니다.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```text
┌────────────────────────────────────────────────────────────────┐
│                  공통 슬라이더 제어 아키텍처                   │
│                                                                │
│  ┌──────────────────────┐       ┌──────────────────────────┐   │
│  │  Home Carousel       │       │  Detail Result Slider    │   │
│  │  (Grid 1/2/3 x 2행)  │       │  (1열 AutoHeight)        │   │
│  └──────────┬───────────┘       └────────────┬─────────────┘   │
│             │                                │                 │
│             └──────────────┬─────────────────┘                 │
│                            ▼                                   │
│             ┌──────────────────────────────┐                   │
│             │   Swiper Nav State Sync      │                   │
│             │   - isLocked (전체 노출 여부) │                   │
│             │   - isBeginning / isEnd      │                   │
│             └──────────────┬───────────────┘                   │
│                            │                                   │
│            ┌───────────────┴───────────────┐                   │
│            ▼                               ▼                   │
│   ┌─────────────────┐             ┌─────────────────┐          │
│   │ PREV Button     │             │ NEXT Button     │          │
│   │ disabled =      │             │ disabled =      │          │
│   │ locked || begin │             │ locked || end   │          │
│   └────────┬────────┘             └────────┬────────┘          │
│            │                               │                   │
│            └───────────────┬───────────────┘                   │
│                            ▼                                   │
│             ┌──────────────────────────────┐                   │
│             │ Magnetic Wrapper (disabled 시 │                   │
│             │ 포인터 추적 비활성 & 스타일)  │                   │
│             └──────────────────────────────┘                   │
└────────────────────────────────────────────────────────────────┘
```

- **State & Props Mapping**:
  - 슬라이더 네비게이션 상태 객체: `{ isBeginning: boolean, isEnd: boolean, isLocked: boolean }`
  - `canPrev = !navState.isLocked && !navState.isBeginning`
  - `canNext = !navState.isLocked && !navState.isEnd`
  - Grid 모듈 사용 시 1페이지에 모든 아이템이 들어가는 경우 Swiper 내부적으로 `allowSlideNext`/`isEnd` 및 `isLocked`가 갱신되도록 초기화 직후 및 `update`/`breakpoint` 시점에 상태 동기화 핸들러를 호출합니다.
  - `MagneticButton` 컴포넌트는 `disabled` prop을 받아 `disabled === true`일 때 이벤트 리스너를 바인딩하지 않고 변환 좌표를 `(0, 0)`으로 초기화합니다.
