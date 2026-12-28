// All of the site's words live here. Edit this file to change projects, experience or skills.
const TOOLS = [['flutter','Flutter'],['dart','Dart'],['supabase','Supabase'],['python','Python'],['git','Git'],['api','REST APIs'],['slack','Slack'],['vscode','VS Code']];

const SKILLS = {
  'Mobile': ['Cubit','BLoC','Clean Architecture','Dependency Injection','Firebase'],
  'Backend and APIs': ['Java','SQL','AI API Integration'],
  'Integrations and release': ['Nafath','Moyasar','App Store Connect','Google Play Console','CI/CD'],
  'Process and testing': ['Agile Scrum','Code Review','Unit and Widget Testing','Technical Documentation']
};

const STEPS = [
  {when:'2021 – 2025', role:'Computer Science', bold:'Bachelor’s Degree', at:'Jubail Industrial College',
   text:['Where it started. I finished with DermaScan, an AI platform for early skin disease detection.'], tags:['Deep learning','Web']},
  {when:'Jan – May 2025', role:'Digital Transformation', bold:'Intern', at:'Saudi Aramco',
   text:['Turned business requirements into technical specifications, backend architecture and database schemas that automate manual work.','Built the logic for dynamic questionnaires and real-time calculations.'], tags:['Business analysis','Databases']},
  {when:'Aug – Dec 2025', role:'Flutter Mobile and Web', bold:'Bootcamp', at:'Tuwaiq Academy',
   text:['Built scalable apps with Clean Architecture, BLoC and dependency injection.','Connected Supabase, AI services and REST APIs with secure sign-in.'], tags:['Flutter','BLoC','Supabase']},
  {when:'Feb – Jun 2026', role:'Software Engineering', bold:'Intern', at:'Ajras',
   text:['Joined the team behind Ajras and AjrasPay, and was promoted to Software Engineer.'], tags:['Flutter','Agile']},
  {when:'Jul 2026 – Present', role:'Software', bold:'Engineer', at:'Ajras',
   text:['Build and maintain two live Flutter apps on the App Store and Google Play.','Integrate Nafath and Moyasar, write tests and contribute to release automation.'], tags:['Cubit','Nafath','Moyasar','CI/CD']}
];

const AJRAS_WORK = ['Build and maintain the app with Clean Architecture, Cubit and secure REST APIs on a Spring Boot backend.','Write unit and widget tests, and document APIs and technical workflows.','Contribute to CI/CD release automation and structured code reviews.'];

const PROJECTS = [
  {id:'ajras-pay', name:'AjrasPay', ar:'', img:'ajraspay', tag:'Fintech, live app', where:'Ajras', kind:'Fintech app', status:'Live',
   lead:'Merchants apply for Murabaha business financing and follow each request to the end.',
   does:['Apply for business financing and track the request','Countdowns synced with the server','Secure, short-lived document downloads','Arabic and English'],
   mine:AJRAS_WORK, stack:['Flutter','Cubit','Clean Architecture','REST APIs'], store:'https://apps.apple.com/sa/app/ajras-pay/id6783337182'},
  {id:'ajras-app', name:'Ajras', ar:'أجراس', img:'ajras', tag:'Property platform, live app', where:'Ajras', kind:'Property platform', status:'Live',
   lead:'One platform for property listings, tenant management and service requests.',
   does:['Automated property listings','Tenant management and service requests','Workflows that change with each user’s role','Data that stays ready offline'],
   mine:AJRAS_WORK, stack:['Flutter','Cubit','Clean Architecture','REST APIs'], store:'https://apps.apple.com/sa/app/ajras/id6761408900'},
  {id:'rifq', name:'Rifq', ar:'رفق', img:'rifq', tag:'Pet care app', where:'Tuwaiq Academy', kind:'Cross-platform app', status:'Bootcamp project',
   lead:'Connects pet owners with many service providers in one place.',
   does:['Pet health tracking and medical records','Booking for clinic visits and pet hotels','Adoption','AI-assisted guidance'], stack:['Flutter']},
  {id:'wathiq', name:'Wathiq', ar:'وثّق', img:'wathiq', tag:'Property records', where:'ROSHN Hackathon', kind:'Property records', status:'Hackathon project',
   lead:'Moves property records and sales workflows from paper to one smart dashboard.',
   does:['Digitized property records and deeds','Digitized sales workflows','AI-assisted dashboard for data-driven decisions','Smart assistant inside the app']},
  {id:'dermascan', name:'DermaScan', ar:'', img:'dermascan', tag:'AI web platform', where:'Graduation project', kind:'AI web platform', status:'Jubail Industrial College',
   lead:'Helps detect skin diseases early from an image.',
   big:['20,000','curated images trained the model'],
   does:['Early skin disease detection on the web','Powered by a deep learning model'], stack:['Deep learning','Web']},
  {id:'bayyinah', name:'Bayyinah', ar:'بيّنة', img:'bayyinah', tag:'Quran app', where:'Personal project', kind:'Mobile app', status:'Built with Flutter',
   lead:'One verse, its tafsir and its recitation on a single screen.',
   does:['A random verse with its surah and number','Al-Tafsir Al-Muyassar under the verse','Recitation by Mishary Alafasy','Favourites saved on the phone, and sharing','Tafsir simplified by AI, with the original always shown above it'],
   stack:['Flutter','Dart','BLoC','Al Quran Cloud API','Gemini']}
];
