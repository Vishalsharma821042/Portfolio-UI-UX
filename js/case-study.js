/* ============================================
   VISHAL KUMAR — CASE STUDY SYSTEM
   Full project case studies with dynamic content
   ============================================ */

const caseStudyData = {
  project1: {
    title: 'SGVU College Website Redesign',
    subtitle: 'Redesigning the university digital experience',
    role: 'UI/UX Designer',
    timeline: 'Jan 2025 – Mar 2025',
    tools: 'Figma, Photoshop',
    platform: 'Web (Responsive)',
    heroTitle: 'SGVU Website',
    overview: 'Redesigned the Suresh Gyan Vihar University website with a modern, responsive interface to improve accessibility, navigation, and overall user experience for students, faculty, and prospective applicants.',
    problem: 'The existing SGVU website suffered from outdated visual design, poor navigation structure, lack of mobile responsiveness, and difficulty in finding essential information. Students frequently complained about the inability to access academic resources efficiently, and prospective students found the admission process confusing.',
    goals: [
      'Create a modern, visually appealing interface that reflects the university\'s brand',
      'Improve navigation and information architecture for all user groups',
      'Ensure full responsiveness across all devices',
      'Streamline the online enquiry and admission process',
      'Integrate a student dashboard for academic management'
    ],
    uxSections: [
      {
        title: 'Research',
        desc: `
          <p>Conducted user research to gather insights from key user groups: prospective students, current students, faculty members, and administrative staff. Through 20+ qualitative interviews and online surveys, we identified critical friction points.</p>
          <div class="cs-grid-2">
            <div class="cs-card">
              <h4>Prospective Students</h4>
              <p>Primary goal is to find course eligibility and fee structures. Frustrated by nested navigation and hidden fees.</p>
            </div>
            <div class="cs-card">
              <h4>Current Students</h4>
              <p>Need instant access to the LMS portal, exam results, and schedules. Frustrated by slow mobile speeds and clutter.</p>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Competitive Analysis',
        desc: `
          <p>Analyzed 5 competitor university websites to evaluate layout patterns, user onboarding, and search navigation models.</p>
          <div class="cs-table-wrapper">
            <table class="cs-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>SGVU (Old)</th>
                  <th>Competitors</th>
                  <th>Redesign Approach</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Admission Funnel</td>
                  <td>Confusing multi-step forms</td>
                  <td>Standardized wizard checkout</td>
                  <td><strong>Integrated 3-step application wizard</strong></td>
                </tr>
                <tr>
                  <td>Mobile Responsiveness</td>
                  <td>Broken layouts, non-responsive menus</td>
                  <td>Mobile-first responsive fluid grids</td>
                  <td><strong>Fully fluid layout, optimized touch targets</strong></td>
                </tr>
                <tr>
                  <td>Navigation Hierarchy</td>
                  <td>Over 150 legacy pages in main navigation</td>
                  <td>Clean mega-menus (5 categories)</td>
                  <td><strong>Restructured card sorting navigation</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Empathy Map',
        desc: `
          <p>Constructed detailed empathy maps for primary personas to align the design decisions around their emotional states and tasks.</p>
          <div class="cs-empathy-grid">
            <div class="cs-empathy-card">
              <h4>What they THINK & FEEL</h4>
              <ul>
                <li>"Is this university accredited and recognized?"</li>
                <li>Anxious about admission requirements and deadlines.</li>
                <li>Desires a modern learning environment.</li>
              </ul>
            </div>
            <div class="cs-empathy-card">
              <h4>What they SAY & DO</h4>
              <ul>
                <li>Searches for fee schedules and course catalogs.</li>
                <li>Compares program highlights with competitor sites.</li>
                <li>Asks alumni on social channels about campus life.</li>
              </ul>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'User Journey',
        desc: `
          <p>Mapped out the end-to-end path a prospective student takes from discovery to online course inquiry submission.</p>
          <div class="cs-journey-flow">
            <div class="cs-journey-step">
              <span class="cs-journey-num">1</span>
              <div class="cs-journey-info">
                <h4>Discovery</h4>
                <p>Land on homepage via organic search or social referral. Need quick confirmation of courses offered.</p>
              </div>
            </div>
            <div class="cs-journey-step">
              <span class="cs-journey-num">2</span>
              <div class="cs-journey-info">
                <h4>Evaluation</h4>
                <p>Browse course criteria, admission steps, and fees. Structured info prevents cognitive overload.</p>
              </div>
            </div>
            <div class="cs-journey-step">
              <span class="cs-journey-num">3</span>
              <div class="cs-journey-info">
                <h4>Application</h4>
                <p>Fill out the redesigned 3-step admission form. Smooth input forms minimize application abandonment.</p>
              </div>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Information Architecture',
        desc: `
          <p>Restructured the university's complex site architecture by simplifying a convoluted multi-level navigation system containing over 150 legacy pages. We conducted card-sorting exercises to reorganize links into intuitive main navigation pillars (Academics, Admissions, Campus Life, About Us, Research) and designed a sitemap that reduced navigation depth to a maximum of 3 levels.</p>
        `,
        img: 'assets/images/sgvu-library.png',
        imgWidth: '214px',
        scroll: true,
        caption: 'Restructured Information Architecture exemplified in the clean services and resources layout of the "House of Wisdom" portal.'
      },
      {
        title: 'User Flow',
        desc: `
          <p>Streamlined the student admission and enrollment flows. The previous flow required navigating through nested external forms, leading to high drop-off rates. The redesigned user flow integrates a unified step-by-step wizard directly within the portal. We designed a clear, visual Admission Procedure path that guides users dynamically based on their program levels (Graduation or Post-Graduation).</p>
          <div class="cs-flow-diagram">
            <div class="cs-flow-node highlight">Enter Homepage</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node">Select Program</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node">Check Eligibility</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node highlight">Submit Application</div>
          </div>
        `,
        img: 'assets/images/sgvu-admission.png',
        imgWidth: '335px',
        scroll: true,
        caption: 'Redesigned Admission Procedure page outlining the structured, step-by-step graduation and post-graduation enrollment flows.'
      },
      {
        title: 'Wireframes',
        desc: `
          <p>Created low and mid-fidelity interactive wireframes to establish the content layout, visual hierarchy, and component spacing. We focused on card-based designs, sticky quick-access navigation tabs, and prominent Call-to-Actions (CTAs) for key tasks. These prototypes were optimized for touch target sizes to ensure smooth navigation on mobile viewports.</p>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Usability Testing',
        desc: `
          <p>Tested mid-fidelity prototypes with 10 active students and 5 prospective applicants. The tasks included finding the fee structure, submitting a mock inquiry, and accessing student grades. Usability metrics showed a 45% reduction in task completion times. Feedback also highlighted a need for clearer visual cues on terms and privacy agreements, which we incorporated in our subsequent iterations.</p>
        `,
        img: 'assets/images/sgvu-privacy.png',
        imgWidth: '507px',
        scroll: true,
        caption: 'Redesigned Privacy Policy page with collapsible accordions, providing clear, transparent answers to students\' data privacy questions.'
      },
      {
        title: 'Design Iterations',
        desc: `
          <p>Iterated on UI design patterns based on usability feedback. We refined the homepage layouts and program navigation cards. We replaced complex list directories with clean grid cards containing high-contrast typography, custom iconography, and micro-animations to improve searchability. The home dashboard layout was adjusted to offer quick-action widgets for the most frequent tasks, like Course Lookup and Portal Login.</p>
        `,
        img: 'assets/images/sgvu-home.png',
        imgWidth: '168px',
        scroll: true,
        caption: 'Iterative redesign of the SGVU homepage and program dashboard, integrating key admission CTAs and a clean visual overview.'
      },
      {
        title: 'Final Screens',
        desc: `
          <p>The final high-fidelity screens present a polished, premium, and unified digital identity for SGVU. We introduced a modern color palette featuring deep university blue, clean slate gray, and crisp white spaces. We developed a comprehensive component library with responsive cards, dynamic search selectors, interactive tabs, maps, and responsive sliders. This ensures a consistent, high-performance experience across mobile, tablet, and desktop screens.</p>
        `,
        images: [
          { src: 'assets/images/sgvu-home.png', width: '168px', scroll: true, caption: 'Redesigned Homepage & Admission Landing' },
          { src: 'assets/images/sgvu-admission.png', width: '335px', scroll: true, caption: 'Redesigned Admission Procedure Flow' },
          { src: 'assets/images/sgvu-library.png', width: '214px', scroll: true, caption: 'Redesigned "House of Wisdom" Library Page' },
          { src: 'assets/images/sgvu-contact.png', width: '480px', scroll: true, caption: 'Redesigned Contact Us & Map Page' },
          { src: 'assets/images/sgvu-privacy.png', width: '507px', scroll: true, caption: 'Redesigned Privacy Policy Collapsible Accordion' }
        ]
      }
    ],
    results: [
      { value: '40%', label: 'Faster Navigation' },
      { value: '60%', label: 'More Mobile Users' },
      { value: '35%', label: 'More Enquiries' }
    ],
    lessons: [
      'University stakeholders have diverse needs — balancing them requires careful prioritization',
      'Card sorting sessions revealed completely different mental models between students and administrators',
      'Progressive disclosure works well for content-heavy educational websites'
    ]
  },

  project2: {
    title: 'Atheno',
    subtitle: 'Graphic Design Learning Platform',
    role: 'UI/UX Designer',
    timeline: 'Mar 2025 – May 2025',
    tools: 'Figma, Illustrator, Protopie',
    platform: 'Web & Mobile',
    heroTitle: 'Atheno',
    overview: 'Designed an interactive e-learning platform specifically for Graphic Design students, featuring structured courses, quizzes, practical assignments, progress tracking, and certificate generation.',
    problem: 'Aspiring graphic designers struggle to find structured, comprehensive learning paths online. Most resources are scattered across YouTube, blogs, and random courses. There\'s no single platform that combines video lessons, practice projects, quizzes, and portfolio-building in a cohesive learning experience.',
    goals: [
      'Create a structured learning path from beginner to advanced graphic design',
      'Provide interactive assignments with real-world design briefs',
      'Build a community-driven feedback system for peer reviews',
      'Track progress and motivate learners with achievements and certificates',
      'Design an intuitive, beautiful interface that inspires creativity'
    ],
    uxSections: [
      {
        title: 'Research',
        desc: `
          <p>Conducted qualitative interviews with 15 graphic design students to identify learning habits, expectations, and primary pain points. The research highlighted that learners struggle with unstructured study paths and the absence of high-quality peer review loops.</p>
          <div class="cs-grid-2">
            <div class="cs-card">
              <h4>Key Insight 1: Lack of Structure</h4>
              <p>75% of respondents complained that scattered YouTube tutorials fail to build core design competencies sequentially.</p>
            </div>
            <div class="cs-card">
              <h4>Key Insight 2: Absence of Feedback</h4>
              <p>Users feel isolated without professional feedback. Self-assessment of layout composition or color balance is highly difficult.</p>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Competitive Analysis',
        desc: `
          <p>Benchmarked 10+ e-learning and portfolio platforms. Evaluated their onboarding funnels, progress tracking systems, and peer grading interfaces.</p>
          <div class="cs-table-wrapper">
            <table class="cs-table">
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>Pros</th>
                  <th>Cons</th>
                  <th>Atheno Opportunity</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Coursera</td>
                  <td>Rigorous academic paths, certificates</td>
                  <td>Dry text content, low interactivity</td>
                  <td><strong>Hands-on design canvas challenges</strong></td>
                </tr>
                <tr>
                  <td>Skillshare</td>
                  <td>Vast course catalog, creative instructors</td>
                  <td>No structured curricula, low feedback</td>
                  <td><strong>Sequential paths, peer reviews</strong></td>
                </tr>
                <tr>
                  <td>Behance</td>
                  <td>Rich creative community portfolios</td>
                  <td>No education resources or instruction</td>
                  <td><strong>Integrated course-to-portfolio flow</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Empathy Map',
        desc: `
          <p>Constructed an empathy map for "Ananya" (a junior design student seeking professional skills) to understand her frustrations and design requirements.</p>
          <div class="cs-empathy-grid">
            <div class="cs-empathy-card">
              <h4>What she HEARS & SEES</h4>
              <ul>
                <li>"Designers need strong portfolios to get hired."</li>
                <li>Flooded with design trends on Pinterest/Behance.</li>
                <li>Frustrated by expensive subscriptions.</li>
              </ul>
            </div>
            <div class="cs-empathy-card">
              <h4>What she SAYS & DOES</h4>
              <ul>
                <li>"I wish there was a clear roadmap to learn layout theory."</li>
                <li>Practices UI layouts in Figma but gets stuck on typography.</li>
                <li>Looks for peer review in Discord design servers.</li>
              </ul>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'User Journey',
        desc: `
          <p>Mapped Ananya's user journey from exploring graphic design paths on Atheno to obtaining certification and publishing her portfolio project.</p>
          <div class="cs-journey-flow">
            <div class="cs-journey-step">
              <span class="cs-journey-num">1</span>
              <div class="cs-journey-info">
                <h4>Path Selection</h4>
                <p>Onboards and selects the "Branding & Typography" structured roadmap. System establishes learning goals.</p>
              </div>
            </div>
            <div class="cs-journey-step">
              <span class="cs-journey-num">2</span>
              <div class="cs-journey-info">
                <h4>Interactive Lessons</h4>
                <p>Watches micro-lectures (under 10 mins) and downloads Figma project worksheets directly on the platform.</p>
              </div>
            </div>
            <div class="cs-journey-step">
              <span class="cs-journey-num">3</span>
              <div class="cs-journey-info">
                <h4>Peer Review & Showcase</h4>
                <p>Uploads branding assignments. Earns certificate badges and publishes final work on the Atheno gallery.</p>
              </div>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Information Architecture',
        desc: `
          <p>Designed a sitemap-centric, intuitive dashboard-first site structure to minimize cognitive load. The content is divided into four main hubs: User Dashboard, Course Classroom, Projects Hub, and Portfolio Gallery.</p>
        `,
        img: 'assets/images/atheno-search.png',
        caption: 'Structured sitemap-centric search page displaying course topics, filters, and duration tags.'
      },
      {
        title: 'User Flow',
        desc: `
          <p>Optimized the path of completing a course assignment and submitting it for peer review. Below is the simplified user workflow:</p>
          <div class="cs-flow-diagram">
            <div class="cs-flow-node highlight">Watch Video Lesson</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node">Download Brief</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node">Upload Figma File</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node highlight">Receive Peer Review</div>
          </div>
        `,
        img: 'assets/images/atheno-creator.png',
        caption: 'Frictionless course creator workflow, allowing instructors to build and distribute lessons.'
      },
      {
        title: 'Wireframes',
        desc: `
          <p>Created mid-fidelity wireframes verifying layout grids and dashboard navigation for course catalogs and project reviews.</p>
        `,
        img: 'assets/images/atheno-login.png',
        caption: 'Polished login welcome page layout with secure credentials login form.'
      },
      {
        title: 'Usability Testing',
        desc: `
          <p>Tested prototypes with 8 users to refine lesson cards, video controls, and interactive assignment upload zones. Feedbacks revealed that students preferred gamified trackers to remain motivated.</p>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Design Iterations',
        desc: `
          <p>Refined the assignment dashboard, adding gamified elements (badges, progress indicators) to increase course completion rates.</p>
        `,
        img: 'assets/images/atheno-dashboard.png',
        caption: 'High-fidelity Instructor Dashboard with comprehensive charts for Enrolment and Revenue tracking.'
      },
      {
        title: 'Final Screens',
        desc: `
          <p>Developed polished user interfaces using custom typography, rich visual spaces, and responsive layout guidelines.</p>
        `,
        images: [
          { src: 'assets/images/atheno-login.png', caption: 'Welcome & Login Screen' },
          { src: 'assets/images/atheno-dashboard.png', caption: 'Instructor Dashboard Overview' },
          { src: 'assets/images/atheno-search.png', caption: 'Dynamic Course Search & Filters' },
          { src: 'assets/images/atheno-creator.png', caption: 'Instructor Course Creation Center' },
          { src: 'assets/images/atheno-classroom.png', caption: 'Interactive Video Classroom Player' }
        ]
      }
    ],
    results: [
      { value: '85%', label: 'Course Completion' },
      { value: '4.8', label: 'User Satisfaction' },
      { value: '92%', label: 'Would Recommend' }
    ],
    lessons: [
      'Gamification elements significantly boost engagement in educational platforms',
      'Short, focused lessons (under 10 minutes) have much higher completion rates',
      'Peer review features need careful moderation to maintain quality'
    ]
  },

  project3: {
    title: 'Vyera',
    subtitle: 'Shopping Application',
    role: 'UI/UX Designer',
    timeline: 'May 2025 – Jul 2025',
    tools: 'Figma, Photoshop',
    platform: 'Mobile (iOS & Android)',
    heroTitle: 'Vyera',
    overview: 'Designed a modern shopping experience with personalized recommendations, secure checkout, intuitive navigation, and responsive layouts that make online shopping delightful and efficient.',
    problem: 'Users often experience friction in e-commerce apps: complex checkout flows, irrelevant product recommendations, poor search functionality, and inconsistent visual experiences across devices. These issues lead to high cart abandonment rates and low user retention.',
    goals: [
      'Reduce checkout flow to 3 steps or fewer',
      'Implement AI-driven personalized product recommendations',
      'Create an intuitive search experience with smart filters',
      'Design a wishlist system that encourages purchase conversion',
      'Ensure consistent experience across iOS and Android'
    ],
    uxSections: [
      {
        title: 'Research',
        desc: `
          <p>Conducted usability tests and online surveys with 12 shopping app users to identify pain points in checkout friction and cart abandonment. The results confirmed that hidden shipping fees and forced registration represent the largest points of friction.</p>
          <div class="cs-grid-2">
            <div class="cs-card">
              <h4>Friction 1: Checkout Steps</h4>
              <p>65% of checkout flow drop-offs occur due to mandatory account creation and repetitive form-filling pages.</p>
            </div>
            <div class="cs-card">
              <h4>Friction 2: Bad Recommendations</h4>
              <p>Users complain that e-commerce home screens are cluttered with irrelevant products, slowing down discovery.</p>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Competitive Analysis',
        desc: `
          <p>Benchmark-tested top e-commerce applications (Amazon, Myntra, AJIO) to analyze checkout steps, search algorithms, and wishlist conversion.</p>
          <div class="cs-table-wrapper">
            <table class="cs-table">
              <thead>
                <tr>
                  <th>App</th>
                  <th>Checkout Steps</th>
                  <th>Personalization</th>
                  <th>Visual Noise</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Amazon</td>
                  <td>4 steps (high load)</td>
                  <td>Strong lookup matching</td>
                  <td>Very high, cluttered interface</td>
                </tr>
                <tr>
                  <td>Myntra</td>
                  <td>3 steps (optimized)</td>
                  <td>Fashion-focused recommendation</td>
                  <td>Moderate banner ads</td>
                </tr>
                <tr>
                  <td>Vyera Redesign</td>
                  <td><strong>2 steps (Guest option)</strong></td>
                  <td><strong>AI-driven soft layout matches</strong></td>
                  <td><strong>Clean, premium minimal cards</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Empathy Map',
        desc: `
          <p>Mapped thoughts, feelings, and behaviors of fashion-focused shoppers (Sneha) and busy professionals (Arjun).</p>
          <div class="cs-empathy-grid">
            <div class="cs-empathy-card">
              <h4>What they THINK & FEEL</h4>
              <ul>
                <li>"Is this discount deal genuine?"</li>
                <li>Anxious about sizing accuracy and return shipping.</li>
                <li>Desires immediate confirmation of order status.</li>
              </ul>
            </div>
            <div class="cs-empathy-card">
              <h4>What they SAY & DO</h4>
              <ul>
                <li>"I hate filling out my address information every time."</li>
                <li>Sorts products by price and reviews.</li>
                <li>Uses cart as a temporary wishlist container.</li>
              </ul>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'User Journey',
        desc: `
          <p>Created detailed user journey maps from product search and filtering to checkout completion, tracking friction at each phase.</p>
          <div class="cs-journey-flow">
            <div class="cs-journey-step">
              <span class="cs-journey-num">1</span>
              <div class="cs-journey-info">
                <h4>Search & Filter</h4>
                <p>Enters app, uses smart filters to check size and material. Clean tags minimize filter complexity.</p>
              </div>
            </div>
            <div class="cs-journey-step">
              <span class="cs-journey-num">2</span>
              <div class="cs-journey-info">
                <h4>Cart Addition</h4>
                <p>Adds product to cart. Interface provides clear summary of fees, taxes, and shipping upfront.</p>
              </div>
            </div>
            <div class="cs-journey-step">
              <span class="cs-journey-num">3</span>
              <div class="cs-journey-info">
                <h4>Checkout Completion</h4>
                <p>Completes order in 2 taps using saved checkout configurations and card details.</p>
              </div>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Information Architecture',
        desc: `
          <p>Redesigned product categorization and filter navigation menus to ensure users find items in 3 taps or fewer.</p>
        `,
        img: 'assets/images/vyera-search.png',
        imgWidth: '382px',
        scroll: true,
        caption: 'Restructured catalog search layout with responsive grid listings and side filters.'
      },
      {
        title: 'User Flow',
        desc: `
          <p>Designed a streamlined checkout flow, reducing the process from 7 steps to 3 quick steps (Cart -> Shipping & Payment -> Confirmation).</p>
          <div class="cs-flow-diagram">
            <div class="cs-flow-node highlight">Review Cart</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node">Add Shipping Address</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node">Select Payment</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node highlight">Order Success Screen</div>
          </div>
        `,
        img: 'assets/images/vyera-detail.png',
        caption: 'Product details page detailing customer reviews summary and ratings bars.'
      },
      {
        title: 'Wireframes',
        desc: `
          <p>Created high-fidelity mobile wireframes to structure search inputs, filter overlays, and product detail cards.</p>
        `,
        img: 'assets/images/vyera-dashboard.png',
        caption: 'Seller Dashboard layout featuring orders table list and categories metrics.'
      },
      {
        title: 'Usability Testing',
        desc: `
          <p>Tested checkout mockups with 10 participants, identifying and removing payment method input bottlenecks.</p>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Design Iterations',
        desc: `
          <p>Iterated on payment confirmation layouts and wishlist indicators to increase user confidence and purchase conversions.</p>
        `,
        img: 'assets/images/vyera-edit.png',
        caption: 'High-fidelity product edit panel detailing reviews statistics and sizing grids.'
      },
      {
        title: 'Final Screens',
        desc: `
          <p>Designed high-fidelity mobile screens using a clean, modern aesthetic, soft borders, and spacious product listings.</p>
        `,
        images: [
          { src: 'assets/images/vyera-home.png', width: '257px', scroll: true, caption: 'Vyre E-commerce Homepage Mockup' },
          { src: 'assets/images/vyera-search.png', width: '382px', scroll: true, caption: 'Catalog Search Grid & Filters' },
          { src: 'assets/images/vyera-detail.png', caption: 'Customer Ratings & Reviews Details' },
          { src: 'assets/images/vyera-dashboard.png', caption: 'Vyre Shop Seller Dashboard' },
          { src: 'assets/images/vyera-edit.png', caption: 'Product Catalog Management Console' }
        ]
      }
    ],
    results: [
      { value: '25%', label: 'Less Cart Abandonment' },
      { value: '3x', label: 'Faster Checkout' },
      { value: '45%', label: 'More Engagement' }
    ],
    lessons: [
      'Guest checkout option is essential — forced account creation causes significant drop-off',
      'Product image quality and consistency are the #1 factor in purchase decisions',
      'Microinteractions in the cart and wishlist significantly improve emotional engagement'
    ]
  },

  project4: {
    title: 'Medicore',
    subtitle: 'Healthcare Learning Platform',
    role: 'UI/UX Designer',
    timeline: 'Jun 2025 – Aug 2025',
    tools: 'Figma, Illustrator, Protopie',
    platform: 'Web & Tablet',
    heroTitle: 'Medicore',
    overview: 'Designed a healthcare education platform with interactive learning modules, medical case studies, quizzes, anatomy lessons, and progress tracking for medical students and healthcare professionals.',
    problem: 'Medical education is traditionally reliant on dense textbooks and limited clinical exposure. Students struggle to visualize complex medical concepts, access updated case studies, or test their knowledge in interactive ways. Existing platforms are either too expensive or lack structured, curriculum-aligned content.',
    goals: [
      'Create engaging visual learning modules for complex medical topics',
      'Provide interactive case studies that simulate real clinical scenarios',
      'Build a comprehensive quiz system aligned with medical exam patterns',
      'Enable progress tracking with analytics for weak area identification',
      'Design an accessible interface usable in clinical settings (tablets)'
    ],
    uxSections: [
      {
        title: 'Research',
        desc: `
          <p>Conducted interviews with 10 medical students and healthcare professionals to evaluate current learning methods. Gathered qualitative insights regarding knowledge retention gaps, clinical rounds preparation, and workspace constraints.</p>
          <div class="cs-grid-2">
            <div class="cs-card">
              <h4>Friction 1: High Stress Rounds</h4>
              <p>Residents have under 1 minute to pull up ward inventories and patient files during physical rounds.</p>
            </div>
            <div class="cs-card">
              <h4>Friction 2: Dry Textbooks</h4>
              <p>Traditional study tools rely on heavy text descriptions instead of interactive anatomical reference mockups.</p>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Competitive Analysis',
        desc: `
          <p>This competitive analysis evaluates key design patterns, navigation structures, and interface features against industry standards. The comparison highlights opportunities to streamline workflows and reduce cognitive load by establishing clean information hierarchy and highly responsive layouts.</p>
          <div class="cs-table-wrapper">
            <table class="cs-table">
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>UI Density</th>
                  <th>Visuals</th>
                  <th>Clinical Lookup speed</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Osmosis</td>
                  <td>High (cluttered cards)</td>
                  <td>2D illustration charts</td>
                  <td>Slow sitemap navigation</td>
                </tr>
                <tr>
                  <td>Amboss</td>
                  <td>Very high (dictionary-like)</td>
                  <td>Static text listings</td>
                  <td>Moderate search filters</td>
                </tr>
                <tr>
                  <td>MediCore Redesign</td>
                  <td><strong>Low (optimized)</strong></td>
                  <td><strong>Interactive layouts</strong></td>
                  <td><strong>Instant search (&lt; 2s lookup)</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Empathy Map',
        desc: `
          <p>Constructed empathy maps for medical personas to map what they say, think, do, and feel. This highlighted key stressors during rotations and their emotional reliance on quick reference lookup.</p>
          <div class="cs-empathy-grid">
            <div class="cs-empathy-card">
              <h4>What they THINK & FEEL</h4>
              <ul>
                <li>"I need to verify patient details before prescribing."</li>
                <li>Overwhelmed by work shifts.</li>
                <li>Desires a clean, fast dashboard on rounds.</li>
              </ul>
            </div>
            <div class="cs-empathy-card">
              <h4>What they SAY & DO</h4>
              <ul>
                <li>"Where is the inventory status for ward stock?"</li>
                <li>Pulls patient reports under high pressure.</li>
                <li>Carries multiple tablets to check clinical notes.</li>
              </ul>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'User Journey',
        desc: `
          <p>Mapped end-to-end paths from exam prep anxiety to real-time clinical round lookup. Pinpointed key opportunities for progressive information disclosure and structured learning prompts.</p>
          <div class="cs-journey-flow">
            <div class="cs-journey-step">
              <span class="cs-journey-num">1</span>
              <div class="cs-journey-info">
                <h4>Ward Log</h4>
                <p>Medical resident logs into mobile dashboard to check daily round schedules and ward assignments.</p>
              </div>
            </div>
            <div class="cs-journey-step">
              <span class="cs-journey-num">2</span>
              <div class="cs-journey-info">
                <h4>Patient Vitals Lookup</h4>
                <p>Pulls patient file on tablet during bedside check. System renders chart updates immediately.</p>
              </div>
            </div>
            <div class="cs-journey-step">
              <span class="cs-journey-num">3</span>
              <div class="cs-journey-info">
                <h4>Inventory Verification</h4>
                <p>Checks stock quantities for required medication. Submits request in 2 clicks.</p>
              </div>
            </div>
          </div>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'Information Architecture',
        desc: `
          <p>Designed a clear dashboard-centric IA structure based on open card-sorting tests. Separated student dashboard elements from administrative toolsets and inventory lists for minimized cognitive load.</p>
        `,
        img: null,
        caption: ''
      },
      {
        title: 'User Flow',
        desc: `
          <p>Optimized task completion flows for checking patient records, logging vitals, and updating ward stock. Reduced the steps to checkout/submit data from 7 tasks down to 3 quick taps.</p>
          <div class="cs-flow-diagram">
            <div class="cs-flow-node highlight">Check Ward Stock</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node">Specify Quantity</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node">Verify Role Access</div>
            <div class="cs-flow-arrow">→</div>
            <div class="cs-flow-node highlight">Submit Replenish Order</div>
          </div>
        `,
        img: 'assets/images/medicore-inventory.png',
        caption: 'Inventory Management dashboard outlining medical items list and stock management filters.'
      },
      {
        title: 'Wireframes',
        desc: `
          <p>Created low-fidelity and mid-fidelity interactive wireframes to validate layout grid structures. Placed components strategically for optimal single-hand tablet usage in fast-paced hospital wards.</p>
        `,
        img: 'assets/images/medicore-welcome.png',
        caption: 'Medicore Welcome page split screen for roles selection (Patient, Staff, Admin).'
      },
      {
        title: 'Usability Testing',
        desc: `
          <p>Conducted usability testing sessions with 8 active medical students to measure task success rates and system usability. Iterated on custom sidebar visibility and input verification checks based on round feedback.</p>
        `,
        img: 'assets/images/medicore-profile.png',
        caption: 'Nurse/Staff Schedule & Profile Dashboard displaying schedule list, vitals summary, and clinical logs.'
      },
      {
        title: 'Design Iterations',
        desc: `
          <p>Refined the visual patterns for doctor lookups and appointment booking layouts. Replaced the flat layout with segmented controls and geographic proximity filters to increase overall booking completion rates.</p>
        `,
        img: 'assets/images/medicore-dashboard.png',
        caption: 'Primary Doctor Dashboard tracking appointments calendar list and patient vitals charts.'
      },
      {
        title: 'Final Screens',
        desc: `
          <p>Developed polished user interfaces using custom teal palettes, clean typography, and spacious grids. Designed highly accessible dashboards tailored to both desktop and tablet environments.</p>
        `,
        images: [
          { src: 'assets/images/medicore-welcome.png', caption: 'Medicore Welcome & Role Selection Screen' },
          { src: 'assets/images/medicore-dashboard.png', caption: 'Medicore Doctor/Staff Dashboard' },
          { src: 'assets/images/medicore-find-doctors.png', caption: 'Patient Portal - Find Trusted Doctors' },
          { src: 'assets/images/medicore-inventory.png', caption: 'Hospital Inventory Management Dashboard' },
          { src: 'assets/images/medicore-profile.png', caption: 'Nurse/Staff Schedule & Profile Dashboard' }
        ]
      }
    ],
    features: ['Medical Courses', 'Video Lessons', 'Case Studies', 'Quizzes', 'Progress Dashboard', 'Healthcare Awareness'],
    images: {
      hifiWireframe: { src: 'assets/images/medicore-welcome.png', alt: 'Medicore Welcome & Role Selection Screen' },
      prototype: { src: 'assets/images/medicore-dashboard.png', alt: 'Medicore Staff Dashboard with Appointments & Patient Records' },
      finalScreens: [
        { src: 'assets/images/medicore-find-doctors.png', alt: 'Medicore Patient Homepage — Find Trusted Doctors' },
        { src: 'assets/images/medicore-inventory.png', alt: 'Medicore Inventory Management Dashboard' }
      ]
    },
    results: [
      { value: '78%', label: 'Better Retention' },
      { value: '4.9', label: 'App Store Rating' },
      { value: '50K+', label: 'Active Learners' }
    ],
    lessons: [
      'Medical content requires extreme accuracy — established a medical review board for content validation',
      'Tablet optimization is critical for clinical environments where students use devices on rounds',
      'Spaced repetition algorithms significantly improve long-term knowledge retention'
    ]
  }
};


/* === Initialize Case Study System === */
document.addEventListener('DOMContentLoaded', () => {
  initCaseStudyTriggers();
  initCaseStudyClose();
  initLightbox();
});

function initCaseStudyTriggers() {
  document.querySelectorAll('[data-case-study]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const projectKey = trigger.getAttribute('data-case-study');
      openCaseStudy(projectKey);
    });
  });
}

function initCaseStudyClose() {
  const overlay = document.querySelector('.case-study-overlay');
  const closeBtn = document.querySelector('.case-study-close');

  if (!overlay) return;

  closeBtn?.addEventListener('click', closeCaseStudy);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeCaseStudy();
    }
  });
}

function openCaseStudy(projectKey) {
  const data = caseStudyData[projectKey];
  if (!data) return;

  const overlay = document.querySelector('.case-study-overlay');
  const content = document.querySelector('.case-study-content');

  if (!overlay || !content) return;

  content.innerHTML = renderCaseStudy(data);
  overlay.classList.add('active');
  document.body.classList.add('case-study-open');
  
  // Setup lightbox triggers for newly rendered case study content
  setupCaseStudyLightbox();

  // Scroll overlay to top
  overlay.scrollTop = 0;
}

function closeCaseStudy() {
  const overlay = document.querySelector('.case-study-overlay');
  overlay?.classList.remove('active');
  document.body.classList.remove('case-study-open');
}

function getCsHeroBgClass(heroTitle) {
  switch (heroTitle) {
    case 'SGVU Website': return 'sgvu-brand-bg';
    case 'Atheno': return 'atheno-brand-bg';
    case 'Vyera': return 'vyre-brand-bg';
    case 'Medicore': return 'medicore-brand-bg';
    default: return 'shimmer';
  }
}

function renderCsHeroContent(heroTitle) {
  switch (heroTitle) {
    case 'SGVU Website':
      return `<img src="assets/images/svgu.png" alt="Suresh Gyan Vihar University" class="sgvu-cover-img">`;

    case 'Atheno':
      return `
        <div class="atheno-logo-display cs-atheno-logo">
          <svg class="atheno-cap-icon" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,5 95,30 50,55 5,30" fill="white"/>
            <rect x="45" y="30" width="10" height="30" rx="2" fill="white"/>
            <path d="M25 38 L25 58 Q50 72 75 58 L75 38" stroke="white" stroke-width="4" fill="none" stroke-linecap="round"/>
            <rect x="88" y="28" width="4" height="28" rx="2" fill="white"/>
            <circle cx="90" cy="58" r="5" fill="white"/>
          </svg>
          <span class="atheno-logo-text">${heroTitle}</span>
        </div>`;

    case 'Vyera':
      return `
        <div class="vyre-logo-display cs-vyre-logo">
          <svg class="vyre-box-icon" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="30" width="56" height="38" rx="4" stroke="white" stroke-width="3" fill="none"/>
            <path d="M8 22 C8 19.8 9.8 18 12 18 L68 18 C70.2 18 72 19.8 72 22 L72 30 L8 30 Z" stroke="white" stroke-width="3" fill="none"/>
            <line x1="40" y1="18" x2="40" y2="68" stroke="white" stroke-width="3"/>
            <line x1="8" y1="24" x2="72" y2="24" stroke="white" stroke-width="3"/>
            <circle cx="32" cy="46" r="2.5" fill="white"/>
            <circle cx="48" cy="46" r="2.5" fill="white"/>
            <path d="M30 54 Q40 62 50 54" stroke="white" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          </svg>
          <span class="vyre-logo-text">Vyre</span>
        </div>`;

    case 'Medicore':
      return `
        <div class="medicore-logo-display cs-medicore-logo">
          <svg class="medicore-stethoscope-icon" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M28 12 C28 12 24 20 24 28" stroke="white" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M42 12 C42 12 46 20 46 28" stroke="white" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M24 28 C24 42 28 48 35 48" stroke="white" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M46 28 C46 42 42 48 35 48" stroke="white" stroke-width="3" stroke-linecap="round" fill="none"/>
            <line x1="35" y1="48" x2="35" y2="58" stroke="white" stroke-width="3" stroke-linecap="round"/>
            <circle cx="35" cy="63" r="7" stroke="white" stroke-width="3" fill="none"/>
            <circle cx="35" cy="63" r="2.5" fill="white"/>
            <circle cx="28" cy="10" r="3" fill="white"/>
            <circle cx="42" cy="10" r="3" fill="white"/>
          </svg>
          <span class="medicore-logo-text">Medicore</span>
        </div>`;

    default:
      return `
        <div class="pattern-bg"></div>
        <span class="project-title-overlay">${heroTitle}</span>`;
  }
}

function renderCaseStudy(data) {
  return `
    <!-- CS Hero -->
    <div class="cs-hero">
      <div class="cs-hero-image ${getCsHeroBgClass(data.heroTitle)}">
        ${renderCsHeroContent(data.heroTitle)}
      </div>

      <h1 class="cs-project-title">${data.title}</h1>
      <p class="cs-project-subtitle">${data.subtitle}</p>

      <div class="cs-meta">
        <div class="cs-meta-item">
          <div class="cs-meta-label">Role</div>
          <div class="cs-meta-value">${data.role}</div>
        </div>
        <div class="cs-meta-item">
          <div class="cs-meta-label">Timeline</div>
          <div class="cs-meta-value">${data.timeline}</div>
        </div>
        <div class="cs-meta-item">
          <div class="cs-meta-label">Tools</div>
          <div class="cs-meta-value">${data.tools}</div>
        </div>
        <div class="cs-meta-item">
          <div class="cs-meta-label">Platform</div>
          <div class="cs-meta-value">${data.platform}</div>
        </div>
      </div>
    </div>

    <!-- Overview -->
    <div class="cs-section">
      <h2 class="cs-section-title">Project Overview</h2>
      <p>${data.overview}</p>
    </div>

    <!-- Problem -->
    <div class="cs-section">
      <h2 class="cs-section-title">Problem Statement</h2>
      <p>${data.problem}</p>
    </div>

    <!-- Goals -->
    <div class="cs-section">
      <h2 class="cs-section-title">Goals</h2>
      <ul>
        ${data.goals.map(g => `<li>${g}</li>`).join('')}
      </ul>
    </div>

    ${data.uxSections ? `
      <!-- UX Case Study Sections -->
      ${data.uxSections.map(section => `
        <div class="cs-divider-line"></div>
        <div class="cs-section">
          <h2 class="cs-section-title">${section.title}</h2>
          <div class="cs-section-desc">${section.desc}</div>
          
          ${section.images ? `
            <div class="cs-gallery-grid">
              ${section.images.map(image => `
                <div class="cs-premium-img-container">
                  <div class="cs-browser-frame" style="max-width: ${image.width || '100%'};">
                    <div class="cs-browser-header">
                      <span class="dot red"></span>
                      <span class="dot yellow"></span>
                      <span class="dot green"></span>
                    </div>
                    <div class="cs-browser-content">
                      <img src="${image.src}" alt="${image.caption || ''}" class="cs-lightbox-trigger ${image.scroll ? 'scroll-img' : 'short-img'}" loading="lazy">
                    </div>
                  </div>
                  ${image.caption ? `<span class="cs-img-caption">${image.caption}</span>` : ''}
                </div>
              `).join('')}
            </div>
          ` : section.img ? `
            <div class="cs-premium-img-container">
              <div class="cs-browser-frame" style="max-width: ${section.imgWidth || '100%'};">
                <div class="cs-browser-header">
                  <span class="dot red"></span>
                  <span class="dot yellow"></span>
                  <span class="dot green"></span>
                </div>
                <div class="cs-browser-content">
                  <img src="${section.img}" alt="${section.caption || ''}" class="cs-lightbox-trigger ${section.scroll ? 'scroll-img' : 'short-img'}" loading="lazy">
                </div>
              </div>
              ${section.caption ? `<span class="cs-img-caption">${section.caption}</span>` : ''}
            </div>
          ` : ''}
        </div>
      `).join('')}
    ` : `
      <!-- Fallback Case Study Sections -->
      <div class="cs-section">
        <h2 class="cs-section-title">Research & Findings</h2>
        <p>${data.research || 'Conducted background research and competitor comparisons to frame initial product opportunities.'}</p>
      </div>
      
      <div class="cs-section">
        <h2 class="cs-section-title">User Personas</h2>
        <div class="cs-grid-2">
          ${data.personas ? data.personas.map(p => `
            <div class="cs-card">
              <h4>${p.name} — ${p.role}, ${p.age}</h4>
              <p><strong>Goal:</strong> ${p.goal}</p>
              <p><strong>Frustration:</strong> ${p.frustration}</p>
            </div>
          `).join('') : ''}
        </div>
      </div>

      <div class="cs-section">
        <h2 class="cs-section-title">Key Features</h2>
        <ul>
          ${data.features ? data.features.map(f => `<li>${f}</li>`).join('') : ''}
        </ul>
      </div>
    `}



    <!-- Results -->
    <div class="cs-section">
      <h2 class="cs-section-title">Results & Impact</h2>
      <div class="cs-results-grid">
        ${data.results.map(r => `
          <div class="cs-result-card">
            <div class="cs-result-value">${r.value}</div>
            <div class="cs-result-label">${r.label}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Lessons -->
    <div class="cs-section">
      <h2 class="cs-section-title">Lessons Learned</h2>
      <ul>
        ${data.lessons.map(l => `<li>${l}</li>`).join('')}
      </ul>
    </div>

    <!-- Back -->
    <div style="text-align: center; margin-top: var(--space-12);">
      <button class="btn btn-outline" onclick="closeCaseStudy()" style="cursor: pointer;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        Back to Projects
      </button>
    </div>
  `;
}

/* === Lightbox Functionality === */
let lightboxImages = [];
let currentLightboxIndex = 0;

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!lightbox) return;

  // Close lightbox click handlers
  closeBtn?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Prev / Next button handlers
  prevBtn?.addEventListener('click', showPrevImage);
  nextBtn?.addEventListener('click', showNextImage);

  // Keyboard navigation handler
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      showPrevImage();
    } else if (e.key === 'ArrowRight') {
      showNextImage();
    }
  });
}

function setupCaseStudyLightbox() {
  // Select all images inside the case study that should trigger lightbox
  lightboxImages = Array.from(document.querySelectorAll('.cs-lightbox-trigger'));

  lightboxImages.forEach((img, idx) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      openLightbox(idx);
    });
  });

  // Update navigation button visibility
  updateLightboxNavButtons();
}

function openLightbox(index) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  if (!lightbox || !lightboxImg || lightboxImages.length === 0) return;

  currentLightboxIndex = index;
  const activeImg = lightboxImages[currentLightboxIndex];

  lightboxImg.src = activeImg.src;
  lightboxImg.alt = activeImg.alt || '';
  
  // Show image caption / alt text
  if (lightboxCaption) {
    lightboxCaption.textContent = activeImg.getAttribute('alt') || activeImg.getAttribute('title') || '';
  }

  lightbox.classList.add('active');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // Lock body scroll

  updateLightboxNavButtons();
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
  
  // Restore scrolling
  const caseStudyOverlay = document.querySelector('.case-study-overlay');
  if (!caseStudyOverlay || !caseStudyOverlay.classList.contains('active')) {
    document.body.style.overflow = '';
  }
}

function showPrevImage() {
  if (lightboxImages.length <= 1) return;
  
  let newIdx = currentLightboxIndex - 1;
  if (newIdx < 0) {
    newIdx = lightboxImages.length - 1; // loop back to end
  }
  openLightbox(newIdx);
}

function showNextImage() {
  if (lightboxImages.length <= 1) return;

  let newIdx = currentLightboxIndex + 1;
  if (newIdx >= lightboxImages.length) {
    newIdx = 0; // loop back to start
  }
  openLightbox(newIdx);
}

function updateLightboxNavButtons() {
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!prevBtn || !nextBtn) return;

  if (lightboxImages.length <= 1) {
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
  } else {
    prevBtn.style.display = 'flex';
    nextBtn.style.display = 'flex';
  }
}

