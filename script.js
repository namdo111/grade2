const projects = [
  {
    title: "포트폴리오 웹사이트",
    description: "나만의 소개와 프로젝트를 정리한 깔끔한 포트폴리오 사이트입니다.",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://example.com/portfolio",
  },
  {
    title: "Todo 앱",
    description: "메모 추가, 삭제, 필터 기능이 있는 간단한 Todo 애플리케이션입니다.",
    tags: ["JavaScript", "UI", "Responsive"],
    url: "https://example.com/todo",
  },
  {
    title: "반응형 랜딩 페이지",
    description: "데스크톱과 모바일 모두에서 보기 좋은 반응형 랜딩 페이지 제작 예시입니다.",
    tags: ["HTML", "CSS", "Responsive"],
    url: "https://example.com/landing",
  },
  {
    title: "사진 갤러리",
    description: "이미지 카드와 필터 기능이 있는 사진 갤러리 인터페이스입니다.",
    tags: ["JavaScript", "Grid", "UX"],
    url: "https://example.com/gallery",
  },
];

const projectList = document.getElementById("project-list");

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const projectTop = document.createElement("div");
  projectTop.className = "project-top";

  const title = document.createElement("h3");
  title.className = "project-title";
  title.textContent = project.title;

  const link = document.createElement("a");
  link.className = "project-link";
  link.href = project.url;
  link.target = "_blank";
  link.rel = "noreferrer noopener";
  link.textContent = "자세히 보기";

  projectTop.append(title, link);

  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = project.description;

  const tagList = document.createElement("ul");
  tagList.className = "tag-list";
  project.tags.forEach((tag) => {
    const tagItem = document.createElement("li");
    tagItem.textContent = tag;
    tagList.appendChild(tagItem);
  });

  card.append(projectTop, description, tagList);
  return card;
}

function renderProjects() {
  projects.forEach((project) => {
    projectList.appendChild(createProjectCard(project));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
});
