<a id="readme-top"></a>

<div align="center">

# 리드마스터 영어학원 브랜드 웹사이트

**부천 옥길동의 문해력 중심 영어·국어논술 학원, 리드마스터의 반응형 브랜드 웹사이트입니다.**

[![Live](https://img.shields.io/badge/demo-live-brightgreen)](https://website-one-orcin-65.vercel.app)
![Static](https://img.shields.io/badge/stack-HTML%20%2F%20CSS%20%2F%20JS-blue)
![Vercel](https://img.shields.io/badge/deploy-Vercel-black?logo=vercel)

[English](./README.md) · **한국어**

[사이트 바로가기](https://website-one-orcin-65.vercel.app)

</div>

---

## ✨ 페이지 구성

| 섹션 id | 내용 |
|---|---|
| `section-change` | 브랜드 메시지: 끝까지 읽는 아이가 시험도 끝까지 풀어냅니다 |
| `section-evidence` | 학습과학 연구와 옥길권 9개교 18개 시험 434문항 분석 근거 |
| `section-programs` | 읽기 수준별 배정과 4단계 로드맵 (READ START · BUILD · LOGIC · MASTER) |
| `section-reviews` | 후기 원칙 (가상 후기를 만들지 않음) |
| `section-contact` | 입학 문해력 진단 신청 |

브랜드 정보(이름, 지점, 태그라인, 소개)는 [`website.json`](./website.json)에 모아 두었습니다.

## 🚀 빠른 시작

```bash
git clone https://github.com/Reasonofmoon/website.git
cd website
npm start        # `npx serve .` 실행
```

빌드 단계가 없습니다. 사이트는 `index.html`, `styles.css`, `script.js`로 되어 있고 이미지는 `assets/`에 있습니다.

## ☁️ 배포

정적 사이트로 Vercel에 배포합니다. [`vercel.json`](./vercel.json)에서 깔끔한 URL(clean URLs)과 `/assets/*` 장기 캐시를 설정합니다.

> [!NOTE]
> `.vercelignore`가 해시 이름의 리소스 폴더 두 개(`9Er5bELrhIx3Au_ruqHOck/`, `bMVd8Xl6PJb73_NKdae4qQ/`)와 `*.zip` 파일을 배포에서 제외합니다.

<details>
<summary><b>폴더 구조</b></summary>

```text
website/
├── index.html      # 원페이지 사이트
├── styles.css
├── script.js
├── assets/         # 사이트에 쓰는 교실 사진
├── website.json    # 브랜드 프로필 데이터
├── vercel.json     # clean URL + 에셋 캐시
└── package.json    # `npm start` → 정적 서버
```

</details>

<div align="center">

<a href="#readme-top">⬆ 맨 위로</a>

</div>
