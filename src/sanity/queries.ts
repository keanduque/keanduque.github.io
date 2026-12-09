export const PORTFOLIO_QUERY = `
{
  "hero": *[_type == "hero" && _id == "hero"][0] {
    intro,
    firstName,
    lastName,
    role,
    description,
    buttonText
  },

  "about": *[_type == "about" && _id == "about"][0] {
    title,
    paragraphs,
    avatar,
    avatarAlt
  },

  "expertise": *[_type == "expertise"]
    | order(order asc, _id asc) {
      _id,
      title,
      description,
      order
    },

  "skills": *[_type == "skillGroup"]
    | order(order asc, _id asc) {
      _id,
      title,
      "skills": coalesce(skills, []),
      order
    },

  "projects": *[_type == "project" && featured != false]
    | order(order asc, _id asc) {
      _id,
      title,
      company,
      category,
      status,
      description,
      "features": coalesce(features, []),
      "technologies": coalesce(technologies, []),
      image,
      imagePath,
      website,
      github,
      githubLabel,
      featured,
      order
    },

  "experience": *[_type == "experience"]
    | order(order asc, _id asc) {
      _id,
      company,
      role,
      period,
      location,
      "highlights": coalesce(highlights, []),
      order
    },

  "journey": *[_type == "journey"]
    | order(order asc, _id asc) {
      _id,
      country,
      subtitle,
      title,
      description,
      order
    },

  "contact": *[_type == "contact" && _id == "contact"][0] {
    title,
    description,
    email,
    phone,
    location,
    github,
    linkedin,
    behance,
    instagram,
    website
  }
}
`;
