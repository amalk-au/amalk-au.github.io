# Updating Project Details

Project information is stored in a JSON file. Each object in the array represents an individual project displayed on the portfolio website.

To add, update, or remove a project, edit the corresponding JSON object while maintaining the existing data structure.

## Project Structure

| Field             | Description                                                                      |
| ----------------- | -------------------------------------------------------------------------------- |
| `id`              | Unique numeric identifier for the project.                                       |
| `title`           | Project name.                                                                    |
| `description`     | Brief overview of the project, its purpose, and key features.                    |
| `technologies`    | Technologies used, categorised into `frontend`, `backend`, and `tools`.          |
| `devops`          | Deployment and infrastructure details, including `hosting`, `cloud`, and `ciCd`. |
| `media`           | Project visuals, including `thumbnail`, `screenshots`, and `video`.              |
| `links`           | Project URLs, including `github`, `live`, and `writeup`.                         |
| `displaySettings` | Controls how the project appears on the portfolio.                               |

## Display Settings

| Field          | Description                                            |
| -------------- | ------------------------------------------------------ |
| `category`     | Project category (e.g. Full Stack, Frontend, Backend). |
| `isVisible`    | `true` to display the project; `false` to hide it.     |
| `featured`     | `true` to highlight the project as featured.           |
| `displayOrder` | Determines the project's display order (ascending).    |

## Updating Guidelines

- **Add a project:** Copy an existing project object, update its details, and assign a unique `id`.

- **Update a project:** Locate the project using its `id` and modify the required fields.

- **Remove a project:** Delete its entire object from the JSON array.

- **Technologies:** Add technologies to the appropriate arrays. Use `null` when a category has no applicable values.

- **Media:** Update image paths and video URLs as required. Keep thumbnail paths relative to the project structure.

- **Links:** Provide valid URLs for available resources. Use `null` for unavailable links.

- **Visibility:** Set `isVisible` to `false` instead of deleting a project you want to temporarily hide.

- **Ordering:** Adjust `displayOrder` to control the sequence in which projects appear.

## Important Notes

1.  Maintain valid JSON syntax. Use double quotes for property names and string values.

2.  Separate array elements and object properties with commas.

3.  Do not add trailing commas.

4.  Keep property names consistent with the existing structure.

5.  Ensure every project has a unique `id`.

6.  Use `null` rather than an empty string for unavailable optional values.

7.  When adding images, ensure the referenced files exist at the specified paths.

**Tip:** Use a JSON validator before committing changes to catch syntax errors.

## New Project Template

Copy the following template, replace the placeholder values with your project details, and add the object to the existing JSON array.

```
{
  "id": 4,
  "title": "Project Title",
  "description": "A brief description of the project, its purpose, and key features.",

  "technologies": {
    "frontend": ["React", "JavaScript", "CSS"],
    "backend": ["Node.js", "Express.js", "PostgreSQL"],
    "tools": ["Postman", "Git"]
  },

  "devops": {
    "hosting": ["Frontend: Hosting Provider", "Backend: Hosting Provider"],
    "cloud": null,
    "ciCd": null
  },

  "media": {
    "thumbnail": "./assets/images/projects/project-thumbnail.png",
    "screenshots": null,
    "video": null
  },

  "links": {
    "github": "https://github.com/username/repository",
    "live": "https://example.com",
    "writeup": null
  },

  "displaySettings": {
    "category": "Full Stack",
    "isVisible": true,
    "featured": false,
    "displayOrder": 4
  }
}
```

### Template Notes

- `**id**`**:** Assign a unique ID that does not already exist.

- `**title**`**:** Use the project's display name.

- `**description**`**:** Keep the description concise and highlight the project's purpose and functionality.

- `**technologies**`**:** List the technologies under their respective categories.

- `**devops**`**:** Specify hosting providers, cloud services, and CI/CD tools where applicable.

- `**media**`**:** Provide the thumbnail image path, screenshots, and video where available.

- `**links**`**:** Include the GitHub repository, live application, and project write-up URLs where available.

- `**displaySettings**`**:** Configure the project category, visibility, featured status, and display order.

**Important:** Update `displayOrder` to match the existing projects. Use `null` for optional fields that are not applicable.
