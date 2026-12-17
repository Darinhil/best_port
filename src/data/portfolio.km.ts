import type { JourneyItem, ProjectItem, ServiceItem, TestimonialItem } from './portfolio';

// Khmer overrides for the visible text in portfolio.ts, keyed by item id.
// Names, URLs, images, and technology names stay shared with the English data.

export const PROFILE_KM = {
  role: 'អ្នកអភិវឌ្ឍន៍គេហទំព័រ',
  location: 'ភ្នំពេញ, កម្ពុជា',
  availability: 'ស្វែងរកការងារពេញម៉ោង',
  description:
    'ខ្ញុំបង្កើតចំណុចប្រទាក់ស្អាត REST APIs ដែលអាចទុកចិត្តបាន និងកម្មវិធីគេហទំព័រ Full Stack ដែលដោះស្រាយបញ្ហាពិតៗ។',
  educationDegree: 'បរិញ្ញាបត្ររង ផ្នែកសរសេរកម្មវិធីគេហទំព័រ',
  educationPeriod: '2025 – បច្ចុប្បន្ន',
  heroImageAlt: 'Tha Darinhil ឈរនៅមុខរូបចម្លាក់ថ្មបុរាណខ្មែរ ក្នុងសារមន្ទីរ',
  heroImage2Alt: 'Tha Darinhil ពាក់អាវបាល់ទាត់ PN លេខ 68 ពណ៌ខៀវខ្ចី នៅខាងក្រៅទីលានកីឡា',
  heroImage3Alt: 'Tha Darinhil ពាក់អាវរងាខ្មៅ ក្នុងព្រិល ដោយមានខ្លាខ្មៅដេកលើស្មា',
  heroImage4Alt: 'រូបថតផ្លូវការរបស់ Tha Darinhil ពាក់ឈុតខ្មៅ អាវសពណ៌ស និងក្រវ៉ាត់ខ្មៅ',
};

export const PROJECTS_KM: Record<
  string,
  Pick<ProjectItem, 'year' | 'role' | 'shortDescription' | 'architectureHighlights' | 'imageAlt'>
> = {
  'anime-shop': {
    year: 'តុលា 2025',
    role: 'អ្នកអភិវឌ្ឍន៍ Frontend',
    shortDescription:
      'ហាងអនឡាញសម្រាប់របស់ប្រមូលអានីមេ ដែលផ្តោតលើទូរស័ព្ទមុន មានកន្ត្រកទំនិញ ម៉ូដងងឹត និងចលនារលូន។',
    architectureHighlights: [
      'បង្កើតកន្ត្រកទំនិញរអិលចេញ ដែលអាចបន្ថែម និងដកទំនិញ បង្ហាញតម្លៃសរុប និងការជូនដំណឹង។',
      'បន្ថែមប៊ូតុងប្តូរម៉ូដងងឹត ដែលស្គាល់ការកំណត់ប្រព័ន្ធ និងចងចាំជម្រើសរបស់អ្នកទស្សនា។',
      'បង្កើតផ្នែកដែលអាចប្រើឡើងវិញ សម្រាប់ hero ការផ្សព្វផ្សាយ ប្រភេទទំនិញ និងផលិតផលពិសេស ជាមួយ grid បត់បែន។',
    ],
    imageAlt: 'ហាង Best Anime Shop បង្ហាញប្រភេទពេញនិយម និងរបស់ប្រមូលអានីមេពិសេស',
  },
  'uiux-masterclass': {
    year: 'កក្កដា 2026',
    role: 'អ្នកអភិវឌ្ឍន៍ Frontend',
    shortDescription:
      'កំណត់ត្រាការរចនា UI/UX ពី A ដល់ Z បែបអន្តរកម្ម ជាមួយ widget ដែលអាចសាកល្បងបាន និងការតាមដានវឌ្ឍនភាពមេរៀន។',
    architectureHighlights: [
      'បង្កើតមេរៀនចំនួនប្រាំបួន ដែលមេរៀននីមួយៗមានប៊ូតុង “សម្គាល់ថាបានស្ទាត់” ភ្ជាប់ទៅរបារវឌ្ឍនភាព។',
      'បង្កប់ widget UI/UX ដែលអាចសាកល្បងផ្ទាល់ក្នុងកំណត់ត្រា ដើម្បីឱ្យទ្រឹស្តីអាចអនុវត្តជាក់ស្តែង។',
      'រៀបចំមាតិកាជាផ្នែក រៀន ឧបករណ៍ ច្បាប់ និងគណនី ជាមួយរបារផ្ទាំងសម្រាប់ទូរស័ព្ទ។',
    ],
    imageAlt: 'UI/UX Masterclass Notes បង្ហាញវឌ្ឍនភាពមេរៀន និងសេចក្តីផ្តើមកំណត់ត្រាអន្តរកម្មពី A ដល់ Z',
  },
  'event-registration-system': {
    year: 'កញ្ញា 2026',
    role: 'ប្រធានក្រុម និងអ្នកអភិវឌ្ឍន៍ Full Stack',
    shortDescription:
      'វេទិកាព្រឹត្តិការណ៍ ដែលមានការចុះឈ្មោះអ្នកចូលរួម QR pass ផ្ទាល់ខ្លួន និងការចុះវត្តមានដោយបុគ្គលិក បង្កើតដោយ Laravel 12 និង Vue 3។',
    architectureHighlights: [
      'ផ្តល់ QR pass ផ្ទាល់ខ្លួនដល់អ្នកចូលរួមម្នាក់ៗ ដែលប្រើជាសំបុត្រចុះវត្តមាន និងមិនដែលបង្ហាញជាសាធារណៈ។',
      'បង្កើតសិទ្ធិបុគ្គលិកតាមតួនាទី៖ Master Admin មើលឃើញគ្រប់ព្រឹត្តិការណ៍ បុគ្គលិកផ្សេងទៀតមើលឃើញតែព្រឹត្តិការណ៍ដែលខ្លួនបង្កើត។',
      'កំណត់ចំនួនសំណើសម្រាប់ការចូល ការចុះឈ្មោះ និងការប្តូរពាក្យសម្ងាត់ ហើយសរសេរ feature tests សម្រាប់ auth ការចុះឈ្មោះ និងការចុះវត្តមាន។',
    ],
    imageAlt: 'ផ្ទាំងគ្រប់គ្រង Event Registration System បង្ហាញចំនួនព្រឹត្តិការណ៍ អ្នកចូលរួម ការចុះឈ្មោះ និងការចុះវត្តមាន',
  },
  'student-leave-management': {
    year: 'កក្កដា 2026',
    role: 'អ្នកអភិវឌ្ឍន៍ Full Stack',
    shortDescription:
      'វេទិកាស្នើសុំ និងអនុម័តច្បាប់ឈប់សម្រាក ដំណើរការដោយ RESTful CRUD APIs និងការតាមដានប្រវត្តិរបស់និស្សិតដែលបត់បែនតាមឧបករណ៍។',
    architectureHighlights: [
      'អភិវឌ្ឍលំហូរការងារ CRUD ពេញលេញ សម្រាប់គ្រប់គ្រងសំណើច្បាប់របស់និស្សិត និងប្រភេទច្បាប់ដែលអាចកំណត់បាន។',
      'បង្កើត REST APIs ស្អាត សម្រាប់បង្កើត កែប្រែ ច្រោះ និងទាញយកកំណត់ត្រាច្បាប់។',
      'រចនាទំព័រដាក់សំណើ និងការតាមដានប្រវត្តិច្បាប់ដែលច្បាស់លាស់ និងបត់បែនតាមគ្រប់ឧបករណ៍។',
    ],
    imageAlt: 'គម្របប្រព័ន្ធគ្រប់គ្រងច្បាប់ឈប់សម្រាករបស់និស្សិត ជាមួយប្រតិទិនច្បាប់ឈប់សម្រាក បង្ហាញថ្ងៃដែលបានអនុម័ត និងកំពុងរង់ចាំ',
  },
  'mr-fixer': {
    year: 'មេសា 2026',
    role: 'អ្នកអភិវឌ្ឍន៍ Full Stack និងអ្នកតេស្ត QA',
    shortDescription:
      'វេទិកាកក់សេវាជួសជុលផ្ទះ ដែលបង្កើតជាក្រុម សម្រាប់ទុយោទឹក អគ្គិសនី ការសម្អាត និងការថែទាំ។',
    architectureHighlights: [
      'អនុវត្តមុខងារកក់សេវាកម្ម ដោយប្រើ React.js, Node.js, MySQL និង Redis។',
      'ធ្វើការជាទាំងអ្នកអភិវឌ្ឍន៍ និងអ្នកតេស្ត QA—ផ្ទៀងផ្ទាត់ករណីពិសេស និងចម្លើយ API តាមរយៈ Postman។',
      'សហការយ៉ាងរលូនជាមួយសមាជិកក្រុម តាមរយៈ Jira sprint boards, Figma, Git និង GitHub។',
    ],
    imageAlt: 'កាតចំណងជើង Mr. Fixer៖ វេទិកាកក់សេវាជួសជុលផ្ទះ បង្កើតដោយ React.js, Node.js, MySQL និង Redis',
  },
  'expense-tracker': {
    year: 'មករា 2026',
    role: 'ប្រធានក្រុម និងអ្នកអភិវឌ្ឍន៍ Frontend',
    shortDescription:
      'កម្មវិធីតាមដានការចំណាយប្រចាំថ្ងៃ ដែលបង្កើតជាក្រុម ដឹកនាំចាប់ពីការរៀបចំផែនការ ការបែងចែកការងារ រហូតដល់ការប្រគល់កូដ JavaScript ស្អាត។',
    architectureHighlights: [
      'ដឹកនាំក្រុមវិស្វកម្មពីដើមដល់ចប់ ដោយប្រើ HTML5, CSS3 និង JavaScript ជាម៉ូឌុល។',
      'គ្រប់គ្រងការរៀបចំផែនការគម្រោង កំណត់ពេលវេលា និងការត្រៀមដំណាក់កាលនីមួយៗ។',
      'បែងចែកការងារយ៉ាងច្បាស់លាស់ដល់សមាជិកក្រុម និងរក្សាលំហូរការងារ Git ឱ្យមានរបៀបរៀបរយ។',
    ],
    imageAlt: 'ផ្ទាំងគ្រប់គ្រង Income and Expense Tracker បង្ហាញសមតុល្យ ចំណូល ចំណាយ ការសន្សំ និងក្រាហ្វតាមប្រភេទ និងប្រចាំខែ',
  },
};

export const SERVICES_KM: Record<string, Pick<ServiceItem, 'title'>> = {
  'frontend-development': {
    title: 'ការអភិវឌ្ឍ Frontend',
  },
  'backend-apis': {
    title: 'Backend និង APIs',
  },
  databases: {
    title: 'មូលដ្ឋានទិន្នន័យ',
  },
  'deployment-devops': {
    title: 'Deployment និង DevOps',
  },
  'development-tools': {
    title: 'ឧបករណ៍អភិវឌ្ឍន៍',
  },
  'ui-ux-design': {
    title: 'UI/UX និងការរចនា',
  },
  'project-management': {
    title: 'ការគ្រប់គ្រងគម្រោង',
  },
  'ai-tools': {
    title: 'ឧបករណ៍ AI',
  },
};

export const JOURNEY_KM: Record<string, Pick<JourneyItem, 'stage' | 'date' | 'title' | 'text'>> = {
  start: {
    stage: 'ចាប់ផ្តើម',
    date: '2025',
    title: 'ចូលរៀននៅ Passerelles Numériques Cambodia',
    text: 'ចាប់ផ្តើមកម្មវិធីសិក្សាពីរឆ្នាំ ថ្នាក់បរិញ្ញាបត្ររង ផ្នែកសរសេរកម្មវិធីគេហទំព័រ។',
  },
  'term-1': {
    stage: 'វគ្គ 1',
    date: '2025',
    title: 'មូលដ្ឋានគ្រឹះ',
    text: 'តក្កវិជ្ជា ការរចនា UI និងជំនាញកុំព្យូទ័រមូលដ្ឋាន។',
  },
  'term-2': {
    stage: 'វគ្គ 2',
    date: 'តុលា 2025',
    title: 'ការរចនាគេហទំព័រ និង Git',
    text: 'រៀនក្បួនដោះស្រាយ និងការរចនាគេហទំព័រ ហើយបង្កើតហាងអនឡាញ Anime Shop។',
  },
  'term-3': {
    stage: 'វគ្គ 3',
    date: 'មករា 2026',
    title: 'JavaScript, PHP និងមូលដ្ឋានទិន្នន័យ',
    text: 'ដឹកនាំគម្រោងក្រុម Expense Tracker និងរៀនការគ្រប់គ្រងគម្រោង។',
  },
  vc1: {
    stage: 'VC1',
    date: 'មីនា – មេសា 2026',
    title: 'ក្រុមហ៊ុននិម្មិតទី 1៖ Mr. Fixer',
    text: 'បង្កើត និងតេស្ត QA វេទិកាកក់សេវាជួសជុលផ្ទះ ក្នុងក្រុម agile។',
  },
  'term-4': {
    stage: 'វគ្គ 4',
    date: '2026',
    title: 'OOP, Laravel និង Vue',
    text: 'ឈានទៅរកការសរសេរ backend បែប OOP និង frontend ប្រតិកម្ម។',
  },
  vc2: {
    stage: 'VC2',
    date: 'កក្កដា 2026',
    title: 'ក្រុមហ៊ុននិម្មិតទី 2៖ Student Leave Management System',
    text: 'បង្កើតប្រព័ន្ធស្នើសុំ និងអនុម័តច្បាប់ ជាមួយ Vue, Laravel និង REST APIs។',
  },
  'event-registration': {
    stage: 'គម្រោង',
    date: 'កញ្ញា 2026',
    title: 'ដាក់ឱ្យប្រើប្រាស់ជាផ្លូវការ',
    text: 'ដឹកនាំក្រុមដែលដាក់ដំណើរការ Event Registration System ជាមួយការចុះវត្តមានតាម QR សម្រាប់ព្រឹត្តិការណ៍ពិត។',
  },
  internship: {
    stage: 'កម្មសិក្សា',
    date: 'បច្ចុប្បន្ន',
    title: 'កម្មសិក្សានៅ Live & Learn Cambodia',
    text: 'ធ្វើការជាមួយក្រុមការងារអាជីព និងស្វែងរកការងារពេញម៉ោង។',
  },
  'state-exam': {
    stage: 'ប្រឡងរដ្ឋ',
    date: '2027',
    title: 'ប្រឡងរដ្ឋបញ្ចប់ការសិក្សា',
    text: 'OOP មូលដ្ឋានទិន្នន័យ ភាសាសរសេរកម្មវិធី និងភាសាអង់គ្លេស។',
  },
  finish: {
    stage: 'បញ្ចប់',
    date: '2027',
    title: 'បញ្ចប់ការសិក្សា',
    text: 'បញ្ចប់បរិញ្ញាបត្ររង ផ្នែកសរសេរកម្មវិធីគេហទំព័រ។',
  },
};

// Khmer role and quote for each testimonial, keyed by id; leave a quote out to show the original words
export const TESTIMONIALS_KM: Record<string, Partial<Pick<TestimonialItem, 'role' | 'quote'>>> = {};
