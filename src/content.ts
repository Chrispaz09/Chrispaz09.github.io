export const profile = {
  name: 'Christian Paz',
  role: 'Software Engineer',
  github: 'https://github.com/Chrispaz09',
  // Add your public professional email, LinkedIn and resume URL before publishing if desired.
  email: 'paz.christian.d@gmail.com',
  linkedin: 'http://linkedin.com/in/christian-paz/'
};

export const projects = [
  { id: 'registration', category: 'Healthcare • Backend', title: 'Outpatient Registration API', intro: 'An event-driven service for processing and making patient registration data available to downstream systems.', stack: ['C#', '.NET', 'Kafka', 'RESTful APIs', 'PostgreSQL', 'GCP'], challenge: 'Process sensitive registration events consistently and validate reliable, usable patient data across services.', contribution: 'Developed components that validate, map and persist patient registration data; configured Kafka consumers and investigated integration errors using Google Cloud logs. Built APIs for downstream services to access', focus: 'Data integrity, domain validation and independent service deployment.' },
  { id: 'dmv', category: 'Government • Modernization', title: 'DMV Modernization', intro: 'Modernized legacy PowerBuilder workflows using Blazor and .NET while preserving familiar business processes.', stack: ['.NET', 'Blazor WASM', 'C#'], challenge: 'Replace legacy technology without disrupting existing business workflows.', contribution: 'Developed full stack features and supported end-to-end validation of modernized workflows, using AI-assisted investigation.', focus: 'Maintainability, reusable UI and continuity for end users.' },
  { id: 'ehr', category: 'Healthcare • Full stack', title: 'ROSI Healthcare Application', intro: 'Built enterprise workflow configurations for hospital and facility forms and clinical abstraction.', stack: ['Blazor', 'C#', '.NET', 'SQL'], challenge: 'Support complex data entry and reconciliation within a unified application.', contribution: 'Worked on duplicate-record reconciliation, reusable components, versioned forms and escalation workflows, and built efficient retrieval services.', focus: 'Accurate clinical data and consistent user experiences.' },
  { id: 'insurance', category: 'Insurance • Full stack', title: 'Policy Processing Platform', intro: 'Consolidated insurance administration workflows and automated manual processing.', stack: ['ASP.NET Core', 'Razor', 'SQL Server'], challenge: 'Reduce scattered administrative processes and recurring manual work.', contribution: 'Co-led full-stack development of a unified platform for policy intake and queuing; automated a workflow into a nightly batch.', focus: 'Reduced manual workload by more than five hours per week.' },
];

export const stack = [
  { title: 'Backend', skills: ['C#', '.NET', 'ASP.NET Core', 'RESTful APIs', 'Entity Framework Core', 'Auth', 'Logging'] },
  { title: 'Frontend', skills: ['Blazor Server / WASM', 'React', 'TypeScript', 'Razor', 'JavaScript', 'Node.js'] },
  { title: 'Data & messaging', skills: ['SQL Server', 'Kafka', 'PostgreSQL', 'Google Cloud logs'] },
  { title: 'Engineering', skills: ['Clean Architecture', 'SOLID', 'xUnit', 'Moq', 'GitHub Actions', 'Azure DevOps'] },
  { title: 'AI Development', skills: ['Claude Code', 'Codex', 'Github Copilot']}
];
