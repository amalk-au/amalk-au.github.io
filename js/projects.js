/**
 * Loads project data, filters visible projects,
 * sorts them by display order, and renders them.
 *
 * @param {HTMLElement} container - The projects container element.
 * @returns {Promise<void>}
 */
export async function loadProjects(container) {
  if (!container) {
    console.error('Projects container not found.');
    return;
  }

  try {
    const response = await fetch('./data/projects.json');

    if (!response.ok) {
      throw new Error(`Failed to load projects: ${response.status}`);
    }

    const projects = await response.json();

    if (!Array.isArray(projects)) {
      throw new Error('Invalid projects data: expected an array.');
    }

    const visibleProjects = projects
      .filter((project) => project.displaySettings?.isVisible)
      .sort(
        (a, b) =>
          a.displaySettings.displayOrder - b.displaySettings.displayOrder,
      );

    renderProjects(container, visibleProjects);
  } catch (error) {
    console.error('Error loading projects:', error);

    container.textContent = 'Unable to load projects. Please try again later.';
  }
}

/**
 * Renders project cards inside the provided container.
 *
 * @param {HTMLElement} container - The projects container element.
 * @param {Array} projects - The filtered and sorted projects.
 */
function renderProjects(container, projects) {
  container.replaceChildren();

  if (projects.length === 0) {
    container.textContent = 'No projects available.';
    return;
  }

  projects.forEach((project) => {
    const card = createProjectCard(project);
    container.appendChild(card);
  });
}

/**
 * Creates a project card element.
 *
 * @param {Object} project - Project data from projects.json.
 * @returns {HTMLElement} The generated project card.
 */
function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card';

  // Project image
  const image = document.createElement('img');
  image.className = 'project-thumbnail';
  image.src = project.media?.thumbnail || './assets/icons/favicon.png';
  image.alt = `${project.title} project preview`;
  image.loading = 'lazy';

  image.onerror = () => {
    image.src = './assets/icons/favicon.png';
    image.onerror = null;
  };

  card.appendChild(image);

  // Project content
  const content = document.createElement('div');
  content.className = 'project-content';

  // Frontend, Backend, Fullstack Category
  const category = document.createElement('span');
  category.className = 'project-category';
  category.textContent = project.displaySettings?.category || 'Project';
  content.appendChild(category);

  // Title
  const title = document.createElement('h3');
  title.textContent = project.title;
  content.appendChild(title);

  // Description
  const description = document.createElement('p');
  description.className = 'project-description';
  description.textContent = project.description;
  content.appendChild(description);

  // Technologies and DevOps
  content.appendChild(
    createTagSection('Technology Stack', project.technologies),
  );
  content.appendChild(createTagSection('Hosting', project.devops));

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

/**
 * Creates a section containing technology or DevOps tags.
 *
 * @param {string} title - The section heading.
 * @param {Object} categories - Categorized items to display.
 * @returns {HTMLElement} The generated tag section.
 */
function createTagSection(title, categories) {
  const section = document.createElement('div');
  section.className = 'project-tags-section';

  const heading = document.createElement('h4');
  heading.textContent = title;
  section.appendChild(heading);

  const tagsContainer = document.createElement('div');
  tagsContainer.className = 'project-tags';

  if (
    categories &&
    typeof categories === 'object' &&
    !Array.isArray(categories)
  ) {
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

/**
 * Adds a project link to the provided container.
 *
 * @param {HTMLElement} container - The links container.
 * @param {string} label - The link's display text.
 * @param {string} url - The destination URL.
 */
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
