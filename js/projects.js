const projectsContainer = document.getElementById('projects-container');

async function loadProjects() {
  try {
    const response = await fetch('./data/projects.json');

    if (!response.ok) {
      throw new Error(`Failed to load projects: ${response.status}`);
    }

    const projects = await response.json();

    console.log(projects);

    const visibleProjects = projects
      .filter((project) => project.displaySettings?.isVisible)
      .sort(
        (a, b) =>
          a.displaySettings.displayOrder - b.displaySettings.displayOrder,
      );

    renderProjects(visibleProjects);
  } catch (error) {
    console.error('Error loading projects:', error);

    projectsContainer.textContent =
      'Unable to load projects. Please try again later.';
  }
}

function renderProjects(projects) {
  projectsContainer.replaceChildren();

  if (projects.length === 0) {
    projectsContainer.textContent = 'No projects available.';
    return;
  }

  projects.forEach((project) => {
    const card = createProjectCard(project);
    projectsContainer.appendChild(card);
  });
}

function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card';

  // Project image
  const image = document.createElement('img');
  image.className = 'project-thumbnail';
  image.src = project.media?.thumbnail || './assets/images/placeholder.png';
  image.alt = `${project.title} project preview`;
  image.loading = 'lazy';

  image.onerror = () => {
    image.src = './assets/images/placeholder.png';
  };

  card.appendChild(image);

  // Project content
  const content = document.createElement('div');
  content.className = 'project-content';

  // Title
  const title = document.createElement('h3');
  title.textContent = project.title;
  content.appendChild(title);

  // Category
  const category = document.createElement('span');
  category.className = 'project-category';
  category.textContent = project.displaySettings?.category || 'Project';
  content.appendChild(category);

  // Description
  const description = document.createElement('p');
  description.className = 'project-description';
  description.textContent = project.description;
  content.appendChild(description);

  // Technologies
  content.appendChild(createTagSection('Technologies', project.technologies));

  // DevOps
  content.appendChild(createTagSection('DevOps', project.devops));

  // Project links
  const links = document.createElement('div');
  links.className = 'project-links';

  addProjectLink(links, 'GitHub', project.links?.github);
  addProjectLink(links, 'Live Demo', project.links?.live);
  addProjectLink(links, 'Write-up', project.links?.writeup);

  content.appendChild(links);

  card.appendChild(content);

  return card;
}

function createTagSection(title, categories) {
  const section = document.createElement('div');
  section.className = 'project-tags-section';

  const heading = document.createElement('h4');
  heading.textContent = title;
  section.appendChild(heading);

  const tagsContainer = document.createElement('div');
  tagsContainer.className = 'project-tags';

  if (categories && typeof categories === 'object') {
    Object.entries(categories).forEach(([category, items]) => {
      if (!Array.isArray(items) || items.length === 0) return;

      items.forEach((item) => {
        const tag = document.createElement('span');
        tag.className = 'project-tag';
        tag.textContent = item;
        tag.title = category;
        tagsContainer.appendChild(tag);
      });
    });
  }

  if (tagsContainer.children.length === 0) {
    return section;
  }

  section.appendChild(tagsContainer);

  return section;
}

function addProjectLink(container, label, url) {
  if (!url) return;

  const link = document.createElement('a');
  link.href = url;
  link.textContent = label;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.className = 'project-link';

  container.appendChild(link);
}

// Load projects when the page is ready
loadProjects();
