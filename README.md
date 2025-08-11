# Figma MCP HTML Generator

Figma MCP(Model Context Protocol)를 사용하여 Figma 디자인을 HTML로 변환하는 프로젝트입니다.

## 🚀 Cursor에서 Figma MCP 설정하기

- Cursor 설정에서 MCP 서버를 추가합니다
```json
{
  "mcpServers": {
    "Figma": {
      "url": "http://127.0.0.1:3845/mcp"
    }
  }
}
```


## 📋 HTML 생성 프롬프트

아래 프롬프트를 사용하여 Figma 디자인을 컴포넌트 기반의 웹사이트로 변환합니다:

---

# Figma-to-Web 변환을 위한 최종 프롬프트 (Component-Based)

## 0. 기본 철학

이 프롬프트는 개별 페이지 생성이 아닌, **재사용 가능한 컴포넌트 기반의 웹사이트**를 구축하는 것을 목표로 합니다. 모든 스타일과 스크립트는 **하나의 공통 파일**에 누적하여 관리합니다.

## 1. 기본 변환 원칙

* **파일 구조**:
    * 각 Figma 프레임에 대해 `[프레임명].html` 파일을 생성합니다.
    * 모든 HTML 파일은 **하나의 공통 CSS 파일(예: `common.css`)**을 링크합니다.
    * 모든 HTML 파일은 **하나의 공통 JavaScript 파일(예: `common.js`)**을 링크합니다.
* **Flexbox 기반의 Auto Layout**: `position: absolute`를 사용한 절대 좌표 레이아웃을 사용하지 마세요. 전체 프레임은 `display: flex; flex-direction: column;`을 기반으로 하여 Figma의 Auto Layout과 동일하게 동작하도록 구현해야 합니다.
* **고정 크기 유지**: 프레임 내의 모든 직계 자식 요소에는 `flex-shrink: 0`을 적용하여 크기가 줄어들지 않고 고유의 크기를 유지하도록 합니다.

## 2. 간격 및 레이아웃 규칙

* **Spacer 전용 간격**: 페이지 내 모든 요소의 **상하 수직 간격**은 오로지 `spacer` 클래스를 가진 div를 통해서만 제어되어야 합니다.
* **마진/패딩 리셋**: `spacer`를 제외한 다른 모든 요소에는 수직 간격을 만드는 `margin`이나 `padding`이 없어야 합니다. 이를 위해 공통 CSS 시작 부분에 전역 스타일 리셋(`* { margin: 0; padding: 0; box-sizing: border-box; }`)을 적용해 주세요.
* **수평 중앙 정렬**: 전체 `.frame` 컨테이너는 `align-items: center;`를 적용하여 자식 요소들을 기본적으로 중앙 정렬합니다.

## 3. 컴포넌트 구현 가이드라인

* **CSS 우선 구현**: 원, 사각형 등 단순한 그래픽 요소는 이미지나 SVG로 추출하지 말고, **CSS로 직접 구현**하여 공통 CSS에 추가해 주세요.
* **이미지 컨테이너 일반화**:
    * **기본 구조**: 모든 이미지 컨테이너는 공통 `.image-container` 클래스를 가집니다.
    * **사이즈별 클래스**: Figma에 나타나는 사이즈별로 클래스를 생성합니다. (예: `.image-container-square` (860x860), `.image-container-rectangle` (750x443), `.image-container-large` (860x796))
    * **사용법**: HTML에서는 기본 클래스와 사이즈 클래스를 함께 사용합니다. (예: `<div class="image-container image-container-square"></div>`)
    * **페이지별 이미지 지정**: 고유 이미지는 `style="background-image: url(...);"` 속성을 이용해 HTML에서 직접 지정합니다.
* **선(Line) 컴포넌트 처리**:
    * **구조**: `line`과 `line-inner`의 2중 `div` 구조를 사용합니다.
    * **스타일**: 바깥쪽 `.line` div는 `width: 0;`과 `position: relative;`를, 안쪽 `.line-inner` div는 `position: absolute;`와 `background-color`를 사용하여 실제 선을 구현합니다.
* **텍스트 하이라이트/밑줄 처리 (line_text)**:
    * **조건**: 텍스트 너비에 딱 맞게("hug") 표시되어야 하는 하이라이트 배경이 있을 경우 이 규칙을 따릅니다.
    * **HTML 구조**: `.highlight-container` 안에 배경 요소(`.highlight-bg`)를 먼저 배치하고, 그 다음에 텍스트 요소(`span` 등)를 배치합니다.
    * **CSS 스타일**:
        * `.highlight-container`에는 `position: relative;` 와 `display: inline-block;` 을 적용합니다.
        * `.highlight-bg`에는 `position: absolute;` 를 적용하고 `z-index: 0;`으로 설정합니다.
        * 텍스트 요소에는 `z-index`를 명시적으로 부여하지 않아도 자연스럽게 배경 위에 위치하도록 합니다. `position: relative`는 텍스트 위치에 영향을 줄 수 있으므로 사용하지 않습니다.

## 4. 폰트 및 텍스트 처리

* **타이포그래피 시스템**:
    * **기본값**: 모든 텍스트 스타일 클래스는 기본적으로 **`width: 750px;`** 와 **`text-align: center;`** 를 가집니다.
    * **예외 처리**: 만약 특정 텍스트가 왼쪽 정렬이 필요하다면, HTML 태그에 `style="text-align: left;"` 와 같이 인라인 스타일로 명시적으로 지정합니다. 너비가 다른 경우에도 동일하게 처리합니다.
* **정확한 폰트 속성 적용**: Figma에서 사용된 폰트 패밀리, 크기, 굵기, 자간, 색상(`#191919`를 기본 검은색으로 통일)을 공통 CSS에 정확하게 반영해야 합니다.
* **웹 폰트 자동 로드**: 웹 폰트가 사용되었다면, 모든 HTML 파일의 `<head>` 태그 안에 해당 폰트를 불러오는 `<link>` 태그를 반드시 포함시켜 주세요.

## 5. 동적 기능 구현 (JavaScript)

* **공통 스크립트 관리**: 재사용 가능한 JavaScript 함수는 공통 스크립트 파일(`common.js`)에 정의합니다.
* **기능 호출**: 각 HTML 페이지에서는 이 공통 스크립트를 불러온 뒤, 해당 페이지에 필요한 기능만 호출하여 사용합니다.

---

## 📁 프로젝트 구조

```
figma-mcp-test/
├── common.css          # 공통 스타일시트
├── common.js           # 공통 JavaScript
├── editor.css          # 에디터 전용 스타일시트
├── editor.js           # 에디터 전용 JavaScript
├── concept_1.html      # Figma 프레임 1
├── concept_2.html      # Figma 프레임 2
├── concept_3.html      # Figma 프레임 3
├── concept_4.html      # Figma 프레임 4
├── start_thumbnail_2.html
├── fonts/              # 웹 폰트 파일들
└── images/             # 이미지 에셋들
```

### 📝 Editor 파일 설명

- **`editor.css`**: 에디터 인터페이스 전용 스타일시트로, 편집 도구와 컨트롤 요소들의 스타일을 정의합니다.
- **`editor.js`**: 에디터 기능을 담당하는 JavaScript 파일로, 실시간 편집 기능과 사용자 상호작용을 처리합니다.

## 🎯 주요 특징

- **컴포넌트 기반 아키텍처**: 재사용 가능한 컴포넌트로 구성
- **Flexbox 레이아웃**: Figma Auto Layout과 동일한 동작
- **공통 파일 관리**: CSS와 JavaScript를 중앙에서 관리

## 📝 사용 예시

1. Figma에서 디자인 프레임을 선택합니다
2. Cursor에서 Figma MCP 명령을 실행합니다
3. 위의 프롬프트를 사용하여 HTML을 생성합니다
4. 생성된 HTML은 자동으로 `common.css`와 `common.js`를 참조합니다



