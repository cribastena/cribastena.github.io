/**
 * ==========================================================================
 * MULTI-LANGUAGE (i18n) SYSTEM - Vanilla JS
 * Supports English (default) and Spanish (Español).
 * Persists preference via localStorage and updates content dynamically.
 * ==========================================================================
 */

const TRANSLATIONS = {
  en: {
    // Navigation
    'nav.skip': 'Skip to main content',
    'nav.about': 'ABOUT ME',
    'nav.work': 'WORK',
    'nav.contact': 'CONTACT',
    'nav.langAria': 'Switch language to Spanish',
    'nav.langTitle': 'Cambiar idioma a Español',

    // About section
    'about.title': 'about me',
    'about.p1': 'Hi! I’m Candela Ribas, a graphic and audiovisual designer from Ibiza, Spain. I enjoy creating projects where aesthetics and functionality go hand in hand. I believe great design comes from observing the world and its details, experimenting without fear, and exploring new ideas.',
    'about.p2': 'I\'m versatile and curious: I move freely between visual aesthetics and UX logic. I’m always looking to give each project its own personality and make an impact.',
    'about.p3': 'Thanks for checking out, feel free to explore!',

    // Work / Projects section
    'work.title': 'work',

    'work.p1.title': 'POSTERS & COVERS',
    'work.p1.desc': 'Designs that stop the scroll: posters and covers with personality, bold visuals, clear ideas that make them memorable.',
    'work.p1.aria': 'Open POSTERS & COVERS project',
    'work.p1.tag1': 'ADVERTISEMENT',
    'work.p1.tag2': 'MUSIC COVERS',
    'work.p1.tag3': 'BOOK COVERS',
    'work.p1.tag4': 'FLYERS',

    'work.p2.title': 'BRANDING',
    'work.p2.desc': 'I create brands with personality — from logos to visual identity, everything designed to stand out and connect.',
    'work.p2.aria': 'Open BRANDING project',
    'work.p2.tag1': 'LOGOS',
    'work.p2.tag2': 'POSITIONING',
    'work.p2.tag3': 'SLOGANS',
    'work.p2.tag4': 'CORPORATE/PERSONAL',
    'work.p2.tag5': 'BRAND GUIDELINES',

    'work.p3.title': 'VIDEOS & ANIMATIONS',
    'work.p3.desc': 'Making ideas move — fun, dynamic, and unforgettable with style and personality. I adapt to any style or vibe, from advertisement, stop motion to 2/3D.',
    'work.p3.aria': 'Open VIDEOS & ANIMATIONS project',
    'work.p3.tag1': 'ADVERTISEMENT',
    'work.p3.tag2': 'MUSIC VIDEOS',
    'work.p3.tag3': 'MOTION GRAPHICS',
    'work.p3.tag4': 'VIDEO EDITS',

    'work.p4.title': '3D',
    'work.p4.desc': 'Stop imagining and turning ideas into 3D visuals — see your products come alive before production.',
    'work.p4.aria': 'Open 3D project',
    'work.p4.tag1': 'PACKAGING',
    'work.p4.tag2': 'OBJECTS',
    'work.p4.tag3': 'CHARACTERS',
    'work.p4.tag4': 'ANIMATED 3D',

    'work.p5.title': 'ILLUSTRATIONS',
    'work.p5.desc': 'I can adapt to different styles to fit any audience, message, or context — working with analogics, mixed media and digital to bring ideas to life.',
    'work.p5.aria': 'Open ILLUSTRATIONS project',
    'work.p5.tag1': 'DIGITAL',
    'work.p5.tag2': 'ANALOG',
    'work.p5.tag3': 'MIXED MEDIA',
    'work.p5.tag4': 'COLLAGE',
    'work.p5.tag5': 'BOOK ILLUSTRATIONS',

    'work.p6.title': 'UX/UI',
    'work.p6.desc': 'Web and app prototypes that turn ideas into intuitive, usable, and visually striking experiences. Easy to use and hard to forget.',
    'work.p6.aria': 'Open UX/UI project',
    'work.p6.tag1': 'VISUAL INTERFACE',
    'work.p6.tag2': 'MICROINTERACTIONS',
    'work.p6.tag3': 'USER FLOW',
    'work.p6.tag4': 'INTERACTIVE PROTOTYPES',

    // Contact section
    'contact.title': 'contact',
    'contact.text': 'Got a cool project in mind?<br>Let’s chat!',
    'contact.btn': 'Reach out',

    // Footer
    'footer.copy': '© 2025 Candela Ribas. vanilla HTML, CSS and JS.',
    'footer.backToTop': 'Back to top',

    // Project Editor / Gallery page
    'editor.back': '← Back',
    'editor.close': 'Close',
    'editor.unmute': 'Unmute video',
    'title.videos-animations': 'videos & animations',
    'title.posters-covers': 'posters & covers',
    'title.3d': '3d',
    'title.illustrations': 'illustrations',
    'title.branding': 'branding',
    'title.branding-2': 'branding 2',
    'title.branding-3': 'branding 3',
    'title.branding-4': 'branding 4',
    'title.ux-ui': 'ux/ui',
    'project.zampo.intro': 'This project develops the conceptual and strategic design of ZAMPO, a gastronomic mobile app aimed at young and urban foodies, whose goal is to transform the way people discover and experience gastronomy in the digital environment.',
    'project.zampo.summary': 'ZAMPO emerges as a response to the evolution of digital consumption habits and the need to transform traditional gastronomic apps into more visual, dynamic and social experiences. Based on research into users and competitors, the proposal integrates culinary discovery, gamification and community through challenges, roulettes, filters and recommendations, making finding where to eat a more entertaining and participatory experience.',
    'project.zampo.col1': 'The proposal emerges as a response to the loss of relevance of traditional gastronomic applications, perceived as lacking dynamism, impersonal, and disconnected from new digital consumption habits.',
    'project.zampo.col2': 'The research, based on surveys, interviews, and competitive analysis, highlights a preference for more visual, social, and participatory experiences, as well as a stronger connection with dynamic platforms such as TikTok or Instagram. The findings also emphasize the importance of peer recommendations and the interest in gamified dynamics applied to culinary discovery.',
    'project.zampo.col3': 'Drawing from these insights, ZAMPO proposes an experience that merges discovery, gamification, and community through tools such as challenges, roulettes, custom filters, and social recommendations, transforming gastronomic exploration into a more engaging and social journey.',
    'project.zampo.conclusion': 'In conclusion, ZAMPO positions itself as an innovative alternative within the digital gastronomic ecosystem, aligned with the new behaviors and expectations of young users.',
    'project.zampo.full.text': 'The project involved developing a distinctive visual language, designing the app\u2019s interface and navigation system, and creating an interactive prototype in Figma. Special attention was given to gamification and social features, combining intuitive interactions with a playful visual approach.',
    'project.monel.intro': 'Monel is a financial management app for travelers, designed to help organize and control money during trips. Conceived as an all-in-one solution, it integrates tools such as budget planning, real-time expense tracking, currency conversion, shared expense splitting, and personalized recommendations. Its goal is for users to enjoy their experiences without constantly worrying about money.',
    'project.monel.col1': 'The project began with user research to identify travellers’ needs, behaviours and main financial challenges during trips. Different profiles were analysed, from backpackers and independent travellers to groups, families and professionals. The research revealed common issues such as losing track of expenses, managing multiple currencies and having to use several apps. Competitive analysis helped identify opportunities to develop a more complete and specialised solution.',
    'project.monel.col2': 'Based on these findings, I developed the information architecture and user experience, prioritising intuitive navigation, a clear visual hierarchy and quick access to key features. The interface combines a clean, modern aesthetic with intuitive icons, data visualisations and vector illustrations. The visual identity reinforces an approachable, fresh and trustworthy personality.',
    'project.monel.conclusion': 'The result is a digital experience that simplifies financial management during trips by bringing multiple tools together in a single accessible interface. Monel aims to give users greater control over their spending, make financial decision-making easier and turn every trip into a more organised, comfortable and stress-free experience.',
    'project.desafio.intro': 'Desafío Gourmet is an interactive quiz-style game that tests the user’s culinary knowledge and skills. Through a series of questions and decisions, the player faces different kitchen situations that determine their path and the final outcome.',
    'project.desafio.col1': 'The idea is born from the combination of two concepts: knowledge and chaos. The project explores what can happen when someone tries to prepare a recipe without the necessary skills: will they achieve a great result, or end up causing a culinary disaster?',
    'project.desafio.col2': 'Starting from this premise, I developed an experience based on interactive questions and a branching narrative, where every answer leads to different paths and endings. The game structure is designed to keep the user curious, encourage participation and make every decision shape how the experience unfolds.',
    'project.desafio.conclusion': 'The result is a playful concept that combines humour, decision-making and interaction, turning a conventional quiz into a dynamic, personalised experience. Desafío Gourmet invites users to put their culinary skills to the test and find out whether they are true chefs or complete chaos in the kitchen.',
    // Branding 2 (Dicrea)
    'project.dicrea.intro': 'The new identity of Dicrea: the university of design and creativity. A creative ecosystem where learning is experienced in an original, dynamic and professional way.',
    'project.dicrea.col1.title': 'Naming.',
    'project.dicrea.col1.p1': 'Naming – DICREA: A combination of diseño, innovación and creatividad. The two final dots symbolise openness, continuity and the endless possibilities that begin with Dicrea.',
    'project.dicrea.col2.title': 'Visual identity.',
    'project.dicrea.col2.p1': 'Logo & symbols: A distinctive visual system inspired by the letters of the name and its two dots. Each degree has its own symbol, forming a face, bringing personality and consistency to the identity.',
    'project.dicrea.voice': 'The brand voice is inspirational, modern and approachable, combining youthful energy with professional credibility. Dicrea communicates with confidence and enthusiasm, encouraging students to explore new perspectives and challenge their creative limits.',
    // Branding 3 (BASSA)
    'project.bassa.intro': 'BASSA is a ready-to-drink cocktail brand inspired by the energy, colours and summer lifestyle spirit of Ibiza. Combining local ingredients, refreshing flavours and a playful visual identity, it brings the island’s carefree lifestyle into a vibrant and accessible drinking experience.',
    'project.bassa.concept.title': 'Brand concept.',
    'project.bassa.concept.p': 'Innovative, refreshing and low-alcohol cocktails designed for a new generation of consumers who value convenience without compromising on flavour. BASSA embraces sustainability, authenticity, creativity and social connection, positioning itself as a playful and accessible alternative within the premium-inspired cocktail market.',
    'project.bassa.voice': 'BASSA communicates through an informal, friendly and playful tone of voice that reflects the brand’s youthful personality. Its communication is spontaneous, approachable and full of energy, encouraging people to connect, celebrate and enjoy the little moments.',
    // Branding 4 (KineKick)
    'project.kinekick.intro': 'KineKick is a functional cereal brand designed for active adults who want to boost their energy and well-being from breakfast. Combining whole grains, plant-based proteins, vitamins and superfoods such as maca, ginseng and ashwagandha, it offers a nutritious alternative to traditional sugary cereals without compromising on flavour.',
    'project.kinekick.col.title': 'Naming & tagline',
    'project.kinekick.col.p1': 'Naming – KineKick: A combination of Kinetic and Quick, inspired by movement, dynamism and an active lifestyle.',
    'project.kinekick.col.p2': 'Tagline – “Feel the Kick”: A short, energetic statement that communicates the brand’s purpose: bringing an extra boost to everyday routines.',
    'project.kinekick.voice': 'It is a bold and humorous brand, aimed at a young, active audience through playful communication and eye-catching designs that stand out on the shelves.'
  },
  es: {
    // Navegación
    'nav.skip': 'Saltar al contenido principal',
    'nav.about': 'SOBRE MÍ',
    'nav.work': 'TRABAJOS',
    'nav.contact': 'CONTACTO',
    'nav.langAria': 'Cambiar idioma a Inglés',
    'nav.langTitle': 'Switch language to English',

    // Sección Sobre mí
    'about.title': 'sobre mí',
    'about.p1': '¡Hola! Soy Candela Ribas, diseñadora gráfica y audiovisual de Ibiza, España. Disfruto creando proyectos donde la estética y la funcionalidad van de la mano. Creo que el buen diseño nace de observar el mundo y sus detalles, experimentar sin miedo y explorar nuevas ideas.',
    'about.p2': 'Soy versátil y curiosa: me muevo con soltura entre la estética visual y la lógica de UX. Siempre busco aportar a cada proyecto su propia personalidad y generar impacto.',
    'about.p3': '¡Gracias por pasarte, siéntete libre de explorar!',

    // Sección Trabajos / Proyectos
    'work.title': 'trabajos',

    'work.p1.title': 'PÓSTERS Y PORTADAS',
    'work.p1.desc': 'Diseños que captan la mirada: pósters y portadas con personalidad, visuales potentes e ideas claras que los hacen memorables.',
    'work.p1.aria': 'Abrir proyecto PÓSTERS Y PORTADAS',
    'work.p1.tag1': 'PUBLICIDAD',
    'work.p1.tag2': 'PORTADAS MUSICALES',
    'work.p1.tag3': 'PORTADAS DE LIBROS',
    'work.p1.tag4': 'FOLLETOS',

    'work.p2.title': 'BRANDING',
    'work.p2.desc': 'Creo marcas con personalidad: desde logotipos hasta identidad visual, todo diseñado para destacar y conectar.',
    'work.p2.aria': 'Abrir proyecto BRANDING',
    'work.p2.tag1': 'LOGOTIPOS',
    'work.p2.tag2': 'POSICIONAMIENTO',
    'work.p2.tag3': 'ESLÓGANES',
    'work.p2.tag4': 'CORPORATIVO/PERSONAL',
    'work.p2.tag5': 'MANUAL DE MARCA',

    'work.p3.title': 'VÍDEOS Y ANIMACIONES',
    'work.p3.desc': 'Dando movimiento a las ideas: dinámico, divertido e inolvidable con estilo y personalidad. Me adapto a cualquier estética o tono, desde publicidad y stop motion hasta 2D y 3D.',
    'work.p3.aria': 'Abrir proyecto VÍDEOS Y ANIMACIONES',
    'work.p3.tag1': 'PUBLICIDAD',
    'work.p3.tag2': 'VIDEOCLIPS',
    'work.p3.tag3': 'MOTION GRAPHICS',
    'work.p3.tag4': 'EDICIÓN DE VÍDEO',

    'work.p4.title': '3D',
    'work.p4.desc': 'Deja de imaginar y convierte ideas en visuales 3D: da vida a tus productos antes de su producción.',
    'work.p4.aria': 'Abrir proyecto 3D',
    'work.p4.tag1': 'PACKAGING',
    'work.p4.tag2': 'OBJETOS',
    'work.p4.tag3': 'PERSONAJES',
    'work.p4.tag4': '3D ANIMADO',

    'work.p5.title': 'ILUSTRACIÓN',
    'work.p5.desc': 'Me adapto a distintos estilos según el público, mensaje o contexto, combinando técnicas analógicas, técnicas mixtas y digital para dar vida a las ideas.',
    'work.p5.aria': 'Abrir proyecto ILUSTRACIÓN',
    'work.p5.tag1': 'DIGITAL',
    'work.p5.tag2': 'ANALÓGICO',
    'work.p5.tag3': 'TÉCNICA MIXTA',
    'work.p5.tag4': 'COLLAGE',
    'work.p5.tag5': 'ILUSTRACIÓN EDITORIAL',

    'work.p6.title': 'UX/UI',
    'work.p6.desc': 'Prototipos web y de aplicaciones que convierten ideas en experiencias intuitivas, usables y visualmente impactantes. Fáciles de usar y difíciles de olvidar.',
    'work.p6.aria': 'Abrir proyecto UX/UI',
    'work.p6.tag1': 'INTERFAZ VISUAL',
    'work.p6.tag2': 'MICROINTERACCIONES',
    'work.p6.tag3': 'FLUJO DE USUARIO',
    'work.p6.tag4': 'PROTOTIPOS INTERACTIVOS',

    // Sección Contacto
    'contact.title': 'contacto',
    'contact.text': '¿Tienes un proyecto en mente?<br>¡Hablemos!',
    'contact.btn': 'Escríbeme',

    // Pie de página
    'footer.copy': '© 2025 Candela Ribas. vanilla HTML, CSS y JS.',
    'footer.backToTop': 'Volver arriba',

    // Visor de proyectos / Galería
    'editor.back': '← Atrás',
    'editor.close': 'Cerrar',
    'editor.unmute': 'Activar sonido',
    'title.videos-animations': 'vídeos & animación',
    'title.posters-covers': 'posters & portadas',
    'title.3d': '3d',
    'title.illustrations': 'ilustraciones',
    'title.branding': 'branding',
    'title.branding-2': 'branding 2',
    'title.branding-3': 'branding 3',
    'title.branding-4': 'branding 4',
    'title.ux-ui': 'ux/ui',
    'project.zampo.intro': 'Este proyecto desarrolla el diseño conceptual y estratégico de ZAMPO, una aplicación móvil gastronómica dirigida a foodies jóvenes y urbanos, cuyo objetivo es transformar la forma en que las personas descubren y viven la gastronomía en el entorno digital.',
    'project.zampo.summary': 'ZAMPO surge como respuesta a la evolución de los hábitos de consumo digital y a la necesidad de transformar las aplicaciones gastronómicas tradicionales en experiencias más visuales, dinámicas y sociales. A partir de una investigación sobre los usuarios y la competencia, la propuesta integra descubrimiento gastronómico, gamificación y comunidad a través de retos, ruletas, filtros y recomendaciones, haciendo que descubrir dónde comer sea una experiencia más dinámica.',
    'project.zampo.col1': 'La propuesta surge como respuesta a la pérdida de relevancia de las aplicaciones gastronómicas tradicionales, percibidas como poco dinámicas, impersonales y alejadas de los nuevos hábitos de consumo digital.',
    'project.zampo.col2': 'La investigación, basada en encuestas, entrevistas y análisis de la competencia, evidencia una preferencia por experiencias más visuales, sociales y participativas, así como una mayor conexión con plataformas dinámicas como TikTok o Instagram. Los resultados también destacan la importancia de la recomendación entre usuarios y el interés por dinámicas gamificadas aplicadas al descubrimiento gastronómico.',
    'project.zampo.col3': 'A partir de estos hallazgos, ZAMPO propone una experiencia que integra descubrimiento, gamificación y comunidad mediante herramientas como retos, ruletas, filtros personalizados y recomendaciones sociales, convirtiendo la exploración gastronómica en una experiencia más entretenida y social.',
    'project.zampo.conclusion': 'Como conclusión, ZAMPO se posiciona como una alternativa innovadora dentro del ecosistema digital gastronómico, alineada con los nuevos comportamientos y expectativas de los usuarios jóvenes.',
    'project.zampo.full.text': 'El proyecto ha consistido en desarrollar un lenguaje visual distintivo, diseñar la interfaz y el sistema de navegación de la aplicación, y crear un prototipo interactivo en Figma. Se prestó especial atención a la gamificación y a las funciones sociales, combinando interacciones intuitivas con un enfoque visual lúdico.',
    'project.monel.intro': 'Monel es una aplicación de gestión financiera para viajeros, diseñada para ayudar a organizar y controlar el dinero durante los viajes. Concebida como una solución todo en uno, integra herramientas como la planificación de presupuestos, el seguimiento de gastos en tiempo real, la conversión de divisas, la división de gastos compartidos y las recomendaciones personalizadas. Su objetivo es que los usuarios disfruten de sus experiencias sin preocuparse constantemente por el dinero.',
    'project.monel.col1': 'El proyecto comenzó con una investigación de usuarios para identificar sus necesidades, comportamientos y principales dificultades financieras durante los viajes. Se analizaron diferentes perfiles, desde mochileros y viajeros independientes hasta grupos, familias y profesionales. La investigación reveló problemas comunes, como la pérdida de control sobre los gastos, la gestión de diferentes monedas y la necesidad de utilizar múltiples aplicaciones. El análisis de la competencia permitió identificar oportunidades para desarrollar una solución más completa y especializada.',
    'project.monel.col2': 'A partir de estos hallazgos, desarrollé la arquitectura de la información y la experiencia de usuario, priorizando una navegación intuitiva, una jerarquía visual clara y el acceso rápido a las funcionalidades principales. La interfaz combina una estética limpia y moderna con iconos intuitivos, visualizaciones de datos e ilustraciones vectoriales. La identidad visual refuerza una personalidad cercana, fresca y confiable.',
    'project.monel.conclusion': 'El resultado es una experiencia digital que simplifica la gestión financiera durante los viajes mediante la integración de múltiples herramientas en una única interfaz accesible. Monel busca ofrecer a los usuarios un mayor control sobre sus gastos, facilitar la toma de decisiones financieras y convertir cada viaje en una experiencia más organizada, cómoda y libre de estrés.',
    'project.desafio.intro': 'Desafío Gourmet es un juego interactivo en formato test que pone a prueba los conocimientos y las habilidades culinarias del usuario. A través de una serie de preguntas y decisiones, el jugador se enfrenta a diferentes situaciones en la cocina que determinarán su recorrido y el desenlace final.',
    'project.desafio.col1': 'La idea nace de la combinación de dos conceptos: conocimiento y caos. El proyecto explora qué puede suceder cuando alguien intenta preparar una receta sin tener los conocimientos necesarios: ¿conseguirá un buen resultado o terminará provocando un desastre culinario?',
    'project.desafio.col2': 'A partir de esta premisa, desarrollé una experiencia basada en preguntas interactivas y una narrativa ramificada, en la que cada respuesta conduce a diferentes caminos y finales. La estructura del juego busca mantener la curiosidad del usuario, fomentar su participación y hacer que cada decisión tenga un impacto en el desarrollo de la experiencia.',
    'project.desafio.conclusion': 'El resultado es una propuesta lúdica que combina humor, toma de decisiones e interacción, transformando un test convencional en una experiencia dinámica y personalizada. Desafío Gourmet invita a los usuarios a poner a prueba sus habilidades culinarias y descubrir si son auténticos chefs o un auténtico caos en la cocina.',
    // Branding 2 (Dicrea)
    'project.dicrea.intro': 'La nueva identidad de Dicrea: la universidad de diseño y creatividad. Un ecosistema creativo donde el aprendizaje se vive de forma original, dinámica y profesional.',
    'project.dicrea.col1.title': 'Naming.',
    'project.dicrea.col1.p1': 'Naming – DICREA: una combinación de diseño, innovación y creatividad. Los dos puntos finales simbolizan apertura, continuidad y las infinitas posibilidades que empiezan con Dicrea.',
    'project.dicrea.col2.title': 'Identidad visual.',
    'project.dicrea.col2.p1': 'Logotipo y símbolos: un sistema visual distintivo inspirado en las letras del nombre y sus dos puntos. Cada grado tiene su propio símbolo, formando una cara, aportando personalidad y consistencia a la identidad.',
    'project.dicrea.voice': 'La voz de marca es inspiradora, moderna y cercana, combinando energía juvenil con credibilidad profesional. Dicrea comunica con confianza y entusiasmo, animando a los estudiantes a explorar nuevas perspectivas y a desafiar sus límites creativos.',
    // Branding 3 (BASSA)
    'project.bassa.intro': 'BASSA es una marca de cócteles ready-to-drink inspirada en la energía, los colores y el espíritu del estilo de vida veraniego de Ibiza. Combinando ingredientes locales, sabores refrescantes y una identidad visual juguetona, traslada el estilo de vida despreocupado de la isla a una experiencia de bebida vibrante y accesible.',
    'project.bassa.concept.title': 'Concepto de marca.',
    'project.bassa.concept.p': 'Cócteles innovadores, refrescantes y bajos en alcohol diseñados para una nueva generación de consumidores que valoran la comodidad sin renunciar al sabor. BASSA apuesta por la sostenibilidad, la autenticidad, la creatividad y la conexión social, posicionándose como una alternativa juguetona y accesible dentro del mercado de cócteles de inspiración premium.',
    'project.bassa.voice': 'BASSA comunica a través de un tono informal, cercano y juguetón que refleja la personalidad juvenil de la marca. Su comunicación es espontánea, accesible y llena de energía, animando a la gente a conectar, celebrar y disfrutar de los pequeños momentos.',
    // Branding 4 (KineKick)
    'project.kinekick.intro': 'KineKick es una marca de cereales funcionales diseñada para adultos activos que quieren potenciar su energía y bienestar desde el desayuno. Combinando cereales integrales, proteínas vegetales, vitaminas y superalimentos como maca, ginseng y ashwagandha, ofrece una alternativa nutritiva a los cereales azucarados tradicionales sin renunciar al sabor.',
    'project.kinekick.col.title': 'Naming y tagline',
    'project.kinekick.col.p1': 'Naming – KineKick: una combinación de Kinetic y Quick, inspirada en el movimiento, el dinamismo y un estilo de vida activo.',
    'project.kinekick.col.p2': 'Tagline – “Feel the Kick”: una frase breve y enérgica que comunica el propósito de la marca: aportar un impulso extra a las rutinas diarias.',
    'project.kinekick.voice': 'Es una marca atrevida y con humor, dirigida a un público joven y activo a través de una comunicación juguetona y diseños llamativos que destacan en las estanterías.'
  }
};

/**
 * Get the current active language (from localStorage or default to 'en')
 */
function getCurrentLanguage() {
  const saved = localStorage.getItem('portfolio_lang');
  if (saved && (saved === 'es' || saved === 'en')) {
    return saved;
  }
  return 'en';
}

/**
 * Apply the selected language to the DOM
 * @param {'en' | 'es'} lang 
 */
// Expose for per-page scripts (e.g. project-editor title translation)
window.TRANSLATIONS = TRANSLATIONS;

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;

  // 1. Update <html lang="...">
  document.documentElement.lang = lang;

  // 2. Persist in localStorage
  try {
    localStorage.setItem('portfolio_lang', lang);
  } catch (e) {
    /* localStorage unavailable */
  }

  const dict = TRANSLATIONS[lang];

  // 3. Update all text elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      if (typeof dict[key] === 'string' && dict[key].includes('<br>')) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  // 4. Update element attributes with data-i18n-attr (e.g. "aria-label:work.p1.aria")
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const specs = el.getAttribute('data-i18n-attr').split(';');
    specs.forEach((spec) => {
      const parts = spec.split(':');
      if (parts.length >= 2) {
        const attr = parts[0].trim();
        const key = parts[1].trim();
        if (attr && key && dict[key] !== undefined) {
          el.setAttribute(attr, dict[key]);
        }
      }
    });
  });

  // 5. Update language toggle button visual state if present
  const toggleBtn = document.getElementById('lang-toggle');
  if (toggleBtn) {
    const enOpt = toggleBtn.querySelector('.lang-en');
    const esOpt = toggleBtn.querySelector('.lang-es');

    if (lang === 'es') {
      if (esOpt) esOpt.classList.add('active');
      if (enOpt) enOpt.classList.remove('active');
      toggleBtn.setAttribute('aria-label', dict['nav.langAria'] || 'Cambiar idioma a Inglés');
      toggleBtn.title = dict['nav.langTitle'] || 'Switch language to English';
    } else {
      if (enOpt) enOpt.classList.add('active');
      if (esOpt) esOpt.classList.remove('active');
      toggleBtn.setAttribute('aria-label', dict['nav.langAria'] || 'Switch language to Spanish');
      toggleBtn.title = dict['nav.langTitle'] || 'Cambiar idioma a Español';
    }
  }

  // Notify other scripts (e.g. per-page title translation) that language changed
  document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
}

/**
 * Toggle between 'en' and 'es'
 */
function toggleLanguage() {
  const current = getCurrentLanguage();
  const next = current === 'en' ? 'es' : 'en';
  setLanguage(next);
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  const lang = getCurrentLanguage();
  setLanguage(lang);

  const toggleBtn = document.getElementById('lang-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleLanguage);
  }
});

