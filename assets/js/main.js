/**
* Template Name: FlexStart
* Template URL: https://bootstrapmade.com/flexstart-bootstrap-startup-template/
* Updated: Nov 01 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /**
   * Service Details Page
   */
  const serviceDetailsPage = document.querySelector('.service-details-page');

  if (serviceDetailsPage) {
    const serviceContent = {
      'custom-software': {
        title: 'Custom Software Development',
        image: 'assets/img/services.jpg',
        description: `
          <p>Custom software development is our primary expertise. TeqMates builds bespoke digital solutions from the ground up to solve complex operational challenges, driving measurable business growth across South India and globally.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>Enterprise Web Platforms:</strong> Scalable, secure web platforms and marketplaces like Kozmocart.</li>
            <li><i class="bi bi-check-circle"></i> <strong>SaaS Product Engineering:</strong> Multi-tenant SaaS architectures like Hosto PMS and eMenu QR.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Custom ERP & Automation:</strong> Tailored internal business systems replacing manual spreadsheets and disconnected tools.</li>
          </ul>
          <p>Our collaborative approach, combined with Agile methodologies, ensures maximum transparency, security, and velocity.</p>
        `
      },
      'mobile-app': {
        title: 'Mobile App Development (iOS & Android)',
        image: 'assets/img/portfolio/pommastore.svg',
        description: `
          <p>We create beautiful, high-performance mobile applications for iOS and Android devices that keep users engaged and drive customer conversions.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>Native iOS & Android Apps:</strong> Built with Swift, Kotlin, Flutter, or React Native for maximum speed and smooth 60fps animations.</li>
            <li><i class="bi bi-check-circle"></i> <strong>E-Commerce Shopping Apps:</strong> Omnichannel retail apps featuring instant 1-click checkout, payment gateways, and order push notifications (like Pommastore).</li>
            <li><i class="bi bi-check-circle"></i> <strong>Hospitality & Staff Apps:</strong> Front-desk, room service, and guest management companion apps.</li>
            <li><i class="bi bi-check-circle"></i> <strong>App Store Deployment:</strong> Complete setup and approval support on Apple App Store and Google Play Store.</li>
          </ul>
        `
      },
      'desktop-app': {
        title: 'Desktop Application Development (Windows & macOS)',
        image: 'assets/img/features.png',
        description: `
          <p>We engineer secure, ultra-reliable desktop applications designed for demanding enterprise workflows, hardware connectivity, and offline-first performance.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>Cross-Platform Desktop Apps:</strong> Built with Electron, .NET, and Qt for Windows, macOS, and Linux.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Hardware & Peripheral Integration:</strong> Seamless connectivity with thermal receipt printers, barcode/QR scanners, weight scales, and cash drawers.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Offline-First Architecture:</strong> Full operational capability without active internet, with background cloud auto-synchronization when back online.</li>
            <li><i class="bi bi-check-circle"></i> <strong>High-Performance Processing:</strong> Local database caching (SQLite, PostgreSQL) for high-speed counter billing and inventory crunching.</li>
          </ul>
        `
      },
      'cloud-solutions': {
        title: 'Cloud-Based Solutions & SaaS Engineering',
        image: 'assets/img/portfolio/hosto.svg',
        description: `
          <p>Empower your organization with highly available, auto-scaling cloud-based solutions built on AWS, Microsoft Azure, and Google Cloud Platform.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>Cloud-Native Architecture:</strong> Modern microservices, serverless functions, and containerized deployments using Docker and Kubernetes.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Multi-Tenant SaaS Systems:</strong> Scalable SaaS design with tenant isolation, flexible subscription billing, and automated backups (demonstrated by Hosto PMS).</li>
            <li><i class="bi bi-check-circle"></i> <strong>Cloud Migration:</strong> Seamless transition of legacy on-premises databases and systems to secure, encrypted cloud infrastructure.</li>
            <li><i class="bi bi-check-circle"></i> <strong>API Development & Integration:</strong> Secure RESTful and GraphQL APIs connecting disparate software systems into one unified ecosystem.</li>
          </ul>
        `
      },
      'tech-consulting': {
        title: 'Technology Consulting & IT Strategy',
        image: 'assets/img/blog/blog-1.jpg',
        description: `
          <p>We provide expert advice to help businesses make informed decisions about their technology and digital direction.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>Digital Transformation:</strong> Guiding businesses on how to modernize their legacy systems and integrate digital technology into all areas of their operations.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Technology Roadmap Planning:</strong> Creating a strategic plan for a company's technology adoption, implementation, and maintenance over time.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Software Architecture Review & Design:</strong> Assessing the foundation of a client's existing software or designing a robust and scalable architecture for a new project.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Feasibility and Risk Analysis:</strong> We help you evaluate the technical feasibility of your project and identify potential risks before development begins.</li>
          </ul>
        `
      },
      'ui-ux': {
        title: 'Engaging and Intuitive UI/UX Design',
        image: 'assets/img/blog/blog-2.jpg',
        description: `
          <p>We craft intuitive, engaging, and aesthetically pleasing digital experiences for users.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>User Experience (UX) Design:</strong> Researching user behavior to map out the user journey, create wireframes, and ensure the product is logical and easy to navigate.</li>
            <li><i class="bi bi-check-circle"></i> <strong>User Interface (UI) Design:</strong> Designing the visual elements of the application, including layouts, color schemes, typography, and interactive elements.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Prototyping & User Testing:</strong> Building interactive mockups to test with real users and gather feedback before full development begins.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Brand Identity Integration:</strong> Ensuring your software's design is a seamless extension of your brand identity for a cohesive user experience.</li>
          </ul>
        `
      },
      'cloud-devops': {
        title: 'Cloud & DevOps Services',
        image: 'assets/img/blog/blog-3.jpg',
        description: `
          <p>Helping companies leverage cloud computing and streamline their development processes for faster and more reliable software delivery.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>Cloud Migration & Management:</strong> Assisting businesses in moving their infrastructure to platforms like AWS, Azure, or GCP.</li>
            <li><i class="bi bi-check-circle"></i> <strong>DevOps & CI/CD:</strong> Implementing practices and tools that automate the process of building, testing, and deploying software.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Cloud-Native Development:</strong> Building applications designed to take full advantage of cloud architecture for superior performance and scalability.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Infrastructure as Code (IaC):</strong> Managing and provisioning infrastructure through code for consistency and reliability.</li>
          </ul>
        `
      },
      'digital-marketing': {
        title: 'Digital Marketing & SEO',
        image: 'assets/img/blog/blog-4.jpg',
        description: `
          <p>Boost your online presence and reach your target audience with our comprehensive digital marketing services.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>Search Engine Optimization (SEO):</strong> Improving your website's visibility on search engines to attract organic traffic.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Social Media Promotion:</strong> Managing and growing your presence on platforms like Instagram, Facebook, and YouTube.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Content Creation:</strong> Developing engaging content, from blog posts to videos, that resonates with your audience and supports your brand.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Paid Advertising (PPC):</strong> Managing targeted ad campaigns on Google and social media to drive immediate traffic and leads.</li>
          </ul>
        `
      },
      'support-maintenance': {
        title: 'Ongoing Support & Maintenance',
        image: 'assets/img/blog/blog-recent-1.jpg',
        description: `
          <p>Ensuring that your software applications continue to run smoothly and evolve after they are launched.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>Application Maintenance:</strong> Providing regular updates, bug fixes, and performance enhancements.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Technical Support:</strong> Offering dedicated support to help clients and their users resolve technical issues.</li>
            <li><i class="bi bi-check-circle"></i> <strong>System Monitoring:</strong> Proactively monitoring application performance and security to prevent downtime and data breaches.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Scalability & Feature Enhancements:</strong> Helping your application evolve with new features and scale to meet growing user demand.</li>
          </ul>
        `
      },
      'billing-software': {
        title: 'GST Billing Software for Small Businesses',
        image: 'assets/img/values-1.png',
        description: `
          <p>Empower your small business with our intuitive and powerful GST billing software. Designed for simplicity and efficiency, it helps you manage invoices, track inventory, and stay compliant with GST regulations effortlessly.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>Easy Invoicing:</strong> Create and send professional, GST-compliant invoices in minutes.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Inventory Management:</strong> Keep track of your stock levels automatically as you make sales and purchases.</li>
            <li><i class="bi bi-check-circle"></i> <strong>GST Compliance:</strong> Generate accurate GST reports (GSTR-1, GSTR-3B) and file your returns without hassle.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Business Dashboards:</strong> Get a clear overview of your business performance with insightful reports and analytics.</li>
          </ul>
        `
      },
      'pos-application': {
        title: 'Modern Point-of-Sale (POS) Applications',
        image: 'assets/img/portfolio/app-1.jpg',
        description: `
          <p>Our POS applications are designed for speed, reliability, and ease of use, helping you streamline sales and manage your business efficiently.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>Fast Checkout:</strong> Process transactions quickly to reduce wait times and improve customer satisfaction.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Inventory Sync:</strong> Automatically update your inventory with every sale, preventing stockouts and overstocking.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Sales Analytics:</strong> Track sales trends, identify best-selling products, and make data-driven business decisions.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Multi-Platform Support:</strong> Our POS solutions can be deployed on desktops, tablets, and mobile devices.</li>
          </ul>
        `
      },
      'digital-menu': {
        title: 'Interactive Digital Menus',
        image: 'assets/img/portfolio/app-2.jpg',
        description: `
          <p>Replace traditional paper menus with an engaging, interactive digital menu that can be updated instantly.</p>
          <ul>
            <li><i class="bi bi-check-circle"></i> <strong>Easy Updates:</strong> Instantly change menu items, prices, and specials without reprinting.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Visually Appealing:</strong> Showcase your dishes with high-quality images and enticing descriptions.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Contactless Ordering:</strong> Allow customers to browse and order directly from their own devices via a QR code.</li>
            <li><i class="bi bi-check-circle"></i> <strong>Increased Sales:</strong> Promote specials and upsell items with eye-catching visuals and recommendations.</li>
          </ul>
        `
      }
    };

    const serviceLinks = document.querySelectorAll('.services-list a');
    const serviceContentContainer = document.getElementById('service-content');

    serviceLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();

        // Remove active class from all links
        serviceLinks.forEach(l => l.classList.remove('active'));

        // Add active class to the clicked link
        this.classList.add('active');

        const serviceKey = this.getAttribute('data-service');
        const content = serviceContent[serviceKey];

        if (content && serviceContentContainer) {
          const contentHTML = `
            <img src="${content.image}" alt="" class="img-fluid services-img">
            <h3>${content.title}</h3>
            ${content.description}
          `;
          serviceContentContainer.innerHTML = contentHTML;

          // Smooth scroll to the top of the content area
          serviceContentContainer.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          // Re-initialize AOS for the new content
          if (typeof AOS !== 'undefined') {
            AOS.refresh();
          }
        }
      });
    });
  }

  /**
   * Interactive AI Solution Advisor Engine
   */
  function initAiAdvisor() {
    const industryContainer = document.getElementById('advisorIndustryOptions');
    const screenContainer = document.getElementById('advisorScreenOptions');
    const featureContainer = document.getElementById('advisorFeatureOptions');
    
    if (!industryContainer || !screenContainer || !featureContainer) return;

    let selectedIndustry = 'hospitality';
    let selectedScreens = new Set(['small', 'medium', 'big']);
    let selectedFeatures = new Set(['ai', 'cloud', 'payments']);

    const industryMap = {
      hospitality: {
        name: 'Hospitality & Resorts',
        foundation: 'Accelerated by Hosto Cloud PMS Engine',
        baseWeeks: 3,
        stack: ['Flutter (iOS/Android)', 'Next.js 14', 'Node.js/Go', 'PostgreSQL', 'AWS Multi-AZ', 'WhatsApp Cloud API']
      },
      dining: {
        name: 'Restaurant & eMenu',
        foundation: 'Accelerated by eMenu QR Ordering Core',
        baseWeeks: 2,
        stack: ['PWA Web Core', 'Realtime WebSockets', 'Thermal Print Driver', 'Node.js', 'MongoDB', 'Cloudflare CDN']
      },
      ecommerce: {
        name: 'E-Commerce & Retail',
        foundation: 'Engineered with Kozmocart & Pommastore Core',
        baseWeeks: 3,
        stack: ['Flutter (iOS/Android)', 'React 19 / Next.js', 'Redis Cache', 'PostgreSQL', 'Razorpay/Stripe', 'Elasticsearch']
      },
      pos: {
        name: 'POS & Desktop Billing',
        foundation: 'TeqMates Offline-First POS Engine',
        baseWeeks: 3,
        stack: ['Electron / Tauri Desktop', 'SQLite (Offline)', 'PostgreSQL Cloud Sync', 'ESC/POS Driver', 'GST E-Invoice API']
      },
      saas: {
        name: 'SaaS & Cloud Platform',
        foundation: 'TeqMates Multi-Tenant SaaS Architecture',
        baseWeeks: 4,
        stack: ['React / Next.js', 'Node.js / Go', 'PostgreSQL Multi-Tenant', 'Redis', 'Docker / Kubernetes', 'Stripe Billing']
      },
      custom: {
        name: 'Custom Enterprise Software',
        foundation: 'Custom Microservices Enterprise Suite',
        baseWeeks: 4,
        stack: ['Multi-Screen Fluid UI', 'Go / Python Backend', 'Kafka Event Stream', 'PostgreSQL', 'AWS / Azure Cloud']
      }
    };

    function updateAdvisor() {
      const ind = industryMap[selectedIndustry] || industryMap.hospitality;

      // Screen label compilation
      const screenNames = [];
      if (selectedScreens.has('small')) screenNames.push('Small Screen (Mobile/POS)');
      if (selectedScreens.has('medium')) screenNames.push('Medium Screen (Tablets)');
      if (selectedScreens.has('big')) screenNames.push('Big Screen (PC/Mac)');
      if (selectedScreens.has('ultra')) screenNames.push('Ultra Screen (TV/Signage)');
      const screenText = screenNames.join(' + ') || 'Small Screen (Mobile)';

      // Timeline estimation
      let totalWeeks = ind.baseWeeks + (selectedScreens.size > 2 ? 1 : 0) + (selectedFeatures.size > 3 ? 1 : 0);
      let mvpWeeks = Math.max(2, totalWeeks - 2);
      const timelineText = `${totalWeeks} – ${totalWeeks + 2} Weeks (MVP in ${mvpWeeks} Weeks)`;

      // Stack badges
      let fullStack = [...ind.stack];
      if (selectedFeatures.has('ai') && !fullStack.includes('AI / Neural Bot')) {
        fullStack.push('AI / Neural Bot');
      }
      if (selectedScreens.has('ultra') && !fullStack.includes('4K Signage Renderer')) {
        fullStack.push('4K Signage Renderer');
      }

      // Render stack badges
      const stackContainer = document.getElementById('advisorStackOutput');
      if (stackContainer) {
        stackContainer.innerHTML = fullStack.map(tech => 
          `<span class="advisor-stack-badge"><i class="bi bi-check2"></i> ${tech}</span>`
        ).join('');
      }

      // Render screen output
      const screenOutput = document.getElementById('advisorScreenOutput');
      if (screenOutput) {
        screenOutput.textContent = screenText;
      }

      // Render foundation
      const baseOutput = document.getElementById('advisorBaseOutput');
      if (baseOutput) {
        baseOutput.textContent = ind.foundation;
      }

      // Render timeline
      const timelineOutput = document.getElementById('advisorTimelineOutput');
      if (timelineOutput) {
        timelineOutput.textContent = timelineText;
      }

      // Calculate match score
      const matchScore = document.getElementById('advisorMatchScore');
      if (matchScore) {
        const score = 95 + Math.min(4, selectedFeatures.size);
        matchScore.textContent = `${score}% Ready Match`;
      }

      // Update WhatsApp link
      const whatsappBtn = document.getElementById('advisorWhatsappBtn');
      if (whatsappBtn) {
        const featureNames = Array.from(selectedFeatures).join(', ');
        const message = `Hi TeqMates! I used your AI Advisor on teqmates.in:\n\n• Industry: ${ind.name}\n• Target Screens: ${screenText}\n• Key Capabilities: ${featureNames}\n• Estimated Timeline: ${timelineText}\n\nCould you share a detailed architectural scope and commercial quote for this?`;
        whatsappBtn.href = `https://wa.me/919605620416?text=${encodeURIComponent(message)}`;
      }
    }

    // Bind Industry chips
    industryContainer.querySelectorAll('.advisor-chip').forEach(btn => {
      btn.addEventListener('click', function() {
        industryContainer.querySelectorAll('.advisor-chip').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        selectedIndustry = this.getAttribute('data-industry');
        updateAdvisor();
      });
    });

    // Bind Screen chips (Multi-select, keep at least 1)
    screenContainer.querySelectorAll('.advisor-chip-multi').forEach(btn => {
      btn.addEventListener('click', function() {
        const screen = this.getAttribute('data-screen');
        if (selectedScreens.has(screen)) {
          if (selectedScreens.size > 1) {
            selectedScreens.delete(screen);
            this.classList.remove('active');
          }
        } else {
          selectedScreens.add(screen);
          this.classList.add('active');
        }
        updateAdvisor();
      });
    });

    // Bind Feature chips
    featureContainer.querySelectorAll('.advisor-chip-multi').forEach(btn => {
      btn.addEventListener('click', function() {
        const feat = this.getAttribute('data-feature');
        if (selectedFeatures.has(feat)) {
          selectedFeatures.delete(feat);
          this.classList.remove('active');
        } else {
          selectedFeatures.add(feat);
          this.classList.add('active');
        }
        updateAdvisor();
      });
    });

    // Initial render
    updateAdvisor();
  }

  /**
   * Floating TeqMates AI Assistant Widget Engine
   */
  function initAiAssistant() {
    const aiBtn = document.getElementById('teqmatesAiBtn');
    const aiWindow = document.getElementById('teqmatesAiWindow');
    const aiClose = document.getElementById('teqmatesAiClose');
    const aiForm = document.getElementById('teqmatesAiForm');
    const aiInput = document.getElementById('teqmatesAiInput');
    const aiMessages = document.getElementById('teqmatesAiMessages');
    const aiChipsContainer = document.getElementById('teqmatesAiChips');

    if (!aiBtn || !aiWindow || !aiClose) return;

    // Toggle window
    aiBtn.addEventListener('click', () => {
      const isHidden = aiWindow.style.display === 'none' || !aiWindow.style.display;
      aiWindow.style.display = isHidden ? 'flex' : 'none';
      if (isHidden && aiInput) {
        setTimeout(() => aiInput.focus(), 200);
      }
    });

    aiClose.addEventListener('click', () => {
      aiWindow.style.display = 'none';
    });

    // Preset Knowledge Base Answers
    const knowledgeBase = {
      screens: `📱 <strong>Complete Small Screen to Big Screen Support:</strong><br><br>
        • <strong>Small Screens (320px–480px):</strong> Native iOS & Android apps (Swift / Kotlin / Flutter) and responsive mobile web.<br>
        • <strong>Medium Screens (768px–1024px):</strong> iPads, tablets, and countertop point-of-sale stations.<br>
        • <strong>Big Screens (1080p–1440p):</strong> High-performance Windows & macOS desktop software, web portals, and workstations.<br>
        • <strong>Ultra Screens (4K+):</strong> TV displays, digital signage, and kitchen display systems.<br><br>
        All synchronized through our real-time cloud backend.`,
      
      hosto: `🏨 <strong>Hosto PMS (hostoapp.com):</strong><br><br>
        Our all-in-one cloud property management software for luxury resorts, boutique hotels, and homestays:<br>
        • Real-time room inventory & direct booking engine<br>
        • Express check-in with digital ID capture<br>
        • Automated housekeeping & staff task delegation<br>
        • Restaurant POS integration & automated WhatsApp alerts<br>
        • Multi-branch management & full GST compliance.`,

      emenu: `🍽️ <strong>eMenu by Hosto (emenu.hosto.app):</strong><br><br>
        Smart contactless digital QR menu & ordering platform for restaurants and dining:<br>
        • Instant camera scan — zero app download required<br>
        • Real-time price updates & instant 86 (out-of-stock) toggles<br>
        • Multi-language, dietary filters & high-res food photos<br>
        • Syncs directly with kitchen order printers & Hosto POS.`,

      pos: `💻 <strong>Desktop & POS Billing Applications:</strong><br><br>
        We build robust desktop software for Windows and macOS:<br>
        • <strong>Offline-First:</strong> Works smoothly during internet outages<br>
        • <strong>Hardware Integration:</strong> Direct thermal printers (ESC/POS), barcode scanners & cash drawers<br>
        • <strong>Fast Multi-Counter Billing:</strong> Sub-second transaction checkout<br>
        • <strong>GST E-Invoicing:</strong> Instant compliance and accounting reports.`,

      timeline: `⏱️ <strong>Development Timeline & Estimates:</strong><br><br>
        • <strong>Rapid MVP / Launch:</strong> 2 to 3 weeks<br>
        • <strong>Full Multi-Screen Suite:</strong> 4 to 6 weeks<br>
        • <strong>Custom Enterprise Cloud:</strong> 6 to 8 weeks<br><br>
        We work in agile milestones with weekly live staging demonstrations.`,

      whatsapp: `💬 <strong>Direct Connect with our Tech Architects:</strong><br><br>
        You can speak directly with our senior technology team via WhatsApp or phone:<br><br>
        <a href="https://wa.me/919605620416?text=Hi%20TeqMates!%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" class="btn btn-sm btn-success d-inline-flex align-items-center gap-1" style="border-radius: 20px; padding: 6px 14px; font-weight: 700;">
          <i class="bi bi-whatsapp"></i> Chat on WhatsApp (+91 96056 20416)
        </a>`
    };

    function appendMessage(sender, htmlContent) {
      const msgDiv = document.createElement('div');
      msgDiv.className = `ai-msg ai-msg-${sender}`;
      msgDiv.innerHTML = htmlContent;
      aiMessages.appendChild(msgDiv);
      aiMessages.scrollTop = aiMessages.scrollHeight;
    }

    function handleBotQuery(queryKey, userLabel) {
      if (userLabel) {
        appendMessage('user', userLabel);
      }
      
      const answer = knowledgeBase[queryKey] || `Thanks for your inquiry! Our team specializes in complete custom software and multi-screen business solutions. <br><br><a href="https://wa.me/919605620416?text=Hi%20TeqMates!%20I%20have%20a%20question%20about%20software%20solutions." target="_blank" class="btn btn-sm btn-success mt-1" style="border-radius: 20px;"><i class="bi bi-whatsapp me-1"></i> Speak with Tech Lead</a>`;

      setTimeout(() => {
        appendMessage('bot', answer);
      }, 300);
    }

    // Chip click listeners
    if (aiChipsContainer) {
      aiChipsContainer.querySelectorAll('.ai-chip').forEach(chip => {
        chip.addEventListener('click', function() {
          const query = this.getAttribute('data-query');
          const text = this.textContent.trim();
          handleBotQuery(query, text);
        });
      });
    }

    // Custom text input
    if (aiForm && aiInput) {
      aiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = aiInput.value.trim();
        if (!text) return;

        appendMessage('user', text);
        aiInput.value = '';

        const lower = text.toLowerCase();
        let matchedKey = null;

        if (lower.includes('screen') || lower.includes('mobile') || lower.includes('device') || lower.includes('responsive')) {
          matchedKey = 'screens';
        } else if (lower.includes('hosto') || lower.includes('hotel') || lower.includes('resort') || lower.includes('pms')) {
          matchedKey = 'hosto';
        } else if (lower.includes('menu') || lower.includes('restaurant') || lower.includes('food') || lower.includes('cafe')) {
          matchedKey = 'emenu';
        } else if (lower.includes('pos') || lower.includes('billing') || lower.includes('desktop') || lower.includes('windows') || lower.includes('mac')) {
          matchedKey = 'pos';
        } else if (lower.includes('price') || lower.includes('cost') || lower.includes('time') || lower.includes('how long') || lower.includes('estimate')) {
          matchedKey = 'timeline';
        } else if (lower.includes('contact') || lower.includes('whatsapp') || lower.includes('call') || lower.includes('phone') || lower.includes('talk')) {
          matchedKey = 'whatsapp';
        }

        setTimeout(() => {
          if (matchedKey) {
            appendMessage('bot', knowledgeBase[matchedKey]);
          } else {
            appendMessage('bot', `Thank you for your message! We deliver complete software & business solutions customized for your exact requirements. Would you like to discuss the architecture or get a direct quote?<br><br><a href="https://wa.me/919605620416?text=${encodeURIComponent('Hi TeqMates! I asked your AI Assistant: "' + text + '" - can we discuss this?')}" target="_blank" class="btn btn-sm btn-success d-inline-flex align-items-center gap-1 mt-1" style="border-radius: 20px; padding: 6px 14px;"><i class="bi bi-whatsapp"></i> Chat on WhatsApp</a>`);
          }
        }, 400);
      });
    }
  }

  window.addEventListener('load', () => {
    initAiAdvisor();
    initAiAssistant();
  });

})();