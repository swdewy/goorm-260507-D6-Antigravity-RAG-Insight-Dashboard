# 🧠 RAG Insight Dashboard

> **RAG(Retrieval-Augmented Generation) 전체 파이프라인을 시각적으로 확인하는 교육용 웹 애플리케이션**

외부 뉴스 데이터를 수집하여 Chunking → Embedding → VectorDB 저장 → 유사도 검색 → GPT 응답 생성까지의 RAG 전체 흐름을 실시간으로 시각화합니다.

---

## 🏗️ 아키텍처

```
외부 뉴스 데이터 (NewsAPI)
        ↓
  [1] 뉴스 수집 → 기사 목록 반환
        ↓
  [2] Chunking → RecursiveCharacterTextSplitter
        ↓
  [3] Embedding → text-embedding-3-small (1536차원)
        ↓
  [4] VectorDB 저장 → ChromaDB (폴백: In-Memory)
        ↓
  [5] 유사도 검색 → Cosine Similarity Top-K
        ↓
  [6] GPT 응답 생성 → GPT-4o-mini (컨텍스트 주입)
```

---

## 🛠️ 기술 스택

### Frontend
- React 19 + TypeScript
- Vite
- TailwindCSS v4
- Zustand (상태 관리)
- Framer Motion (애니메이션)

### Backend
- Node.js + Express
- OpenAI API (Embeddings, Chat)
- ChromaDB (Vector Store)

---

## 🚀 로컬 실행 방법

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
`.env` 파일에 다음 항목을 입력하세요:
- `OPENAI_API_KEY`
- `NEWS_API_KEY` (선택 사항)

### 3. 백엔드 실행
```bash
npm run server
```

### 4. 프론트엔드 실행
```bash
npm run dev
```

---

## 📁 프로젝트 구조
- `server/`: Express 서버 및 RAG 서비스 로직
- `src/components/rag/`: 단계별 시각화 UI 컴포넌트
- `src/store/`: Zustand 상태 관리
- `src/services/`: API 통신 레이어
