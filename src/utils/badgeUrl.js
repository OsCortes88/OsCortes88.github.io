// Builds the shields.io image address for a badge from data/skills.js
export const badgeUrl = ({ name, logo, logoColor, labelColor }) =>
  `https://img.shields.io/badge/-${encodeURIComponent(name.replace(/-/g, "--"))}-1a1b27` +
  `?style=flat&logo=${logo}&logoColor=${logoColor}&labelColor=${labelColor}`;
