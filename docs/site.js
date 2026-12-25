/* Language switch and the small-screen menu. No analytics, no third-party code. */
(function () {
  var I18N = {
    meta: {
      pt: {
        title: "InfoBIM combina, organiza e confere os dados da sua obra",
        description: "O InfoBIM reúne os arquivos de todos os projetistas num só projeto — modelos, plantas, PDFs, fotos e planilhas —, organiza cada elemento por disciplina e confere o que o contrato pede."
      },
      en: {
        title: "InfoBIM combines, organizes and checks the data of your construction project",
        description: "InfoBIM brings files from every designer into one project — models, drawings, PDFs, photos and spreadsheets — organizes each element by discipline and checks what the contract asks for."
      },
      es: {
        title: "InfoBIM combina, organiza y comprueba los datos de su obra",
        description: "InfoBIM reúne los archivos de todos los proyectistas en un solo proyecto — modelos, planos, PDFs, fotos y planillas —, organiza cada elemento por disciplina y comprueba lo que pide el contrato."
      }
    },
    pt: {
      "a11y.skip": "Ir para o conteúdo",
      "a11y.menu": "Abrir o menu",
      "a11y.lang": "Idioma",
      "nav.label": "Seções",
      "nav.features": "Funcionalidades",
      "nav.start": "Empezar",
      "nav.faq": "FAQ",
      "nav.start": "Começar",
      "nav.faq": "FAQ",
      "nav.community": "Comunidade",
      "nav.menu": "Menu",
      "hero.eyebrow": "InfoBIM · BrasiBIM",
      "hero.title": "InfoBIM combina, organiza e confere os dados da sua obra.",
      "hero.lead": "Para a gerenciadora que reúne, num só projeto, os arquivos de vários projetistas: modelos, plantas, PDFs, fotos e planilhas.",
      "cta.online": "Usar online",
      "cta.local": "Usar local",
      "hero.ctaOnline": "Use o InfoBIM online",
      "hero.ctaLocal": "Use o InfoBIM localmente",
      "fig.kind": "Esquema",
      "fig.before": "Antes",
      "fig.after": "Depois",
      "fig.arq": "Arquitetura",
      "fig.est": "Estrutura",
      "fig.ele": "Elétrica",
      "fig.hid": "Hidráulica",
      "fig.model": "Modelo",
      "fig.plan": "Planta",
      "fig.pdf": "PDF",
      "fig.photo": "Foto",
      "fig.sheet": "Planilha",
      "fig.unified": "Modelo único da obra",
      "fig.checked": "Conferido",
      "fig.wall": "Parede",
      "fig.column": "Pilar",
      "fig.outlet": "Tomada",
      "fig.pipe": "Tubulação",
      "fig.caption": "Arquivos de vários projetistas entram num modelo único da obra: combinado, organizado e conferido.",
      "scan.label": "O que o InfoBIM faz",
      "scan.s1": "Arquivos de todos os projetistas no mesmo projeto.",
      "scan.s2": "Cada elemento na sua disciplina, com o nome padrão em português.",
      "scan.s3": "As informações que o contrato pede, e arquivos íntegros.",
      "c1.title": "Combina tudo num lugar só",
      "c1.body": "Os arquivos de todos os projetistas (modelos, plantas, PDFs, fotos, planilhas) ficam no mesmo projeto, e os modelos viram um modelo único da obra.",
      "c1.project": "Um projeto",
      "c1.files": "Modelos, plantas, PDFs, fotos, planilhas",
      "c2.title": "Organiza os dados",
      "c2.body": "Separa cada elemento por disciplina (arquitetura, estrutura, elétrica, hidráulica e outras) e dá a cada um o nome padrão internacional, em português.",
      "c3.title": "Confere os dados",
      "c3.body": "Verifica se cada elemento tem as informações que o contrato pede e se os arquivos estão íntegros. Os problemas comuns ele corrige sozinho.",
      "ex.flag": "Exemplo",
      "ex.orgCap": "Cada elemento fica na sua disciplina, com o nome padrão internacional, em português.",
      "ex.chkCap": "A coluna do meio é o que o contrato pede. Completado quer dizer que o InfoBIM corrigiu sozinho.",
      "ex.element": "Elemento no arquivo",
      "ex.disc": "Disciplina",
      "ex.name": "Nome em português",
      "ex.contract": "O que o contrato pede",
      "ex.file": "Arquivo",
      "ex.present": "presente",
      "ex.done": "completado",
      "ex.intact": "íntegro",
      "ex.r1": "Parede do bloco A",
      "ex.r2": "Pilar do eixo 3",
      "ex.r3": "Tomada da sala",
      "ex.r4": "Tubulação do banheiro",
      "firms.title": "Para gerenciadoras",
      "firms.lead": "A gerenciadora recebe os arquivos de vários projetistas, aprova a entrega, libera o pagamento e guarda o registro.",
      "firms.g1": "Ver a entrega de todos os projetistas junta, por disciplina.",
      "firms.g2": "Conferir contra o que o contrato pede.",
      "firms.g3": "Aprovar a etapa e liberar o pagamento com segurança.",
      "firms.g4": "Pendências registradas para cobrar o projetista ou responder auditoria.",
      "firms.also": "Escritórios de projeto e de coordenação BIM, e proprietários de ativos, usam o mesmo projeto.",
      "day.title": "No dia a dia",
      "day.lead": "No dia a dia, o mesmo projeto serve para registrar, corrigir, perguntar e acompanhar.",
      "d4.title": "Registra o que foi visto",
      "d4.body": "Pendências, dúvidas e observações marcadas no ponto exato do modelo, da planta ou do PDF, com conversa entre as pessoas e exportação para Excel com fotos.",
      "d5.title": "Corrige os dados",
      "d5.body": "Edita as informações dos elementos numa tabela, como numa planilha, e a mudança vai direto para o arquivo.",
      "d6.title": "Responde perguntas",
      "d6.body": "Um assistente responde perguntas sobre o projeto em linguagem normal.",
      "d7.title": "Acompanha o trabalho",
      "d7.body": "Tarefas, metas e marcos ligados ao projeto.",
      "found.title": "Construído sobre bases abertas",
      "found.c1.title": "Código aberto",
      "found.c1.body": "O núcleo do InfoBIM é software livre, desenvolvido de forma aberta. Você pode rodar localmente ou conectar a um provedor remoto — hoje o provedor disponível é o",
      "found.c2.title": "Padrões abertos",
      "found.c2.body": "Os arquivos da sua obra permanecem em padrões abertos internacionais, sem depender de formato proprietário.",
      "found.c3.title": "Sem aprisionamento",
      "found.c3.body": "Os dados da obra ficam com você e tudo pode ser automatizado em Python. Leve seu projeto para onde quiser.",
      "start.title": "Começar",
      "start.lead": "No navegador, ou na sua máquina.",
      "start.online.title": "Usar online",
      "start.online.body": "No navegador, sem instalar nada. O uso remoto depende de um provedor — hoje o provedor disponível é o",
      "start.online.action": "Abrir o app",
      "start.local.title": "Usar local",
      "start.local.body": "Na sua máquina, com os arquivos no seu computador.",
      "start.local.action": "Abrir o infobim.me",
      "start.cli.title": "Usar via CLI",
      "start.cli.body": "No terminal, com o comando infobim.",
      "start.cli.action": "Ver no PyPI",
      "start.colab.title": "Usar no Google Colab",
      "start.colab.body": "Em um notebook, na nuvem do Google.",
      "start.colab.action": "Abrir o notebook",
      "faq.title": "Perguntas frequentes",
      "faq.q1": "Qual a diferença entre usar online e usar localmente?",
      "faq.a1": "No uso local (infobim.me), tudo roda direto na sua máquina, sem enviar os arquivos da obra para nenhum servidor — e dá para automatizar em Python com pip install infobim. No uso online (infobim.cloud), o projeto se conecta a um provedor remoto. Hoje o provedor disponível é o",
      "faq.q2": "Preciso comprar licença de software de modelagem para usar o InfoBIM?",
      "faq.a2": "Não. Cada projetista continua trabalhando no programa que já usa e entrega os arquivos normalmente. A gerenciadora abre, combina, visualiza e confere tudo no InfoBIM sem depender de licenças de modelagem.",
      "faq.q3": "Quais arquivos da obra posso reunir no mesmo projeto?",
      "faq.a3": "Modelos 3D, plantas 2D, PDFs, fotos de campo e planilhas de todos os projetistas ficam juntos no mesmo projeto, organizados por disciplina e com os modelos combinados numa vista única da obra.",
      "faq.q4": "O que acontece com os arquivos e dados da minha obra?",
      "faq.a4": "Os dados continuam seus, em padrões abertos internacionais. Nada fica preso em formato proprietário: você pode exportar planilhas de pendências, relatórios e levar os arquivos corrigidos para qualquer outra ferramenta.",
      "faq.q5": "O InfoBIM é gratuito?",
      "faq.a5.before": "O núcleo do InfoBIM é de código aberto e gratuito para usar na sua máquina (infobim.me ou pip install infobim). O uso remoto depende de um provedor — hoje o",
      "faq.a5.after": "oferece o ambiente online, implantação e suporte para equipes.",
      "footer.by": "por BRASIDATA CONSULTORIA EM ENGENHARIA E TECNOLOGIA",
      "footer.location": "Rio de Janeiro, Brasil",
      "footer.links": "Contato e referências",
      "footer.disamb": "Sem relação com a InfoBIM Pvt Ltd (Índia).",
      "theme.light": "Claro",
      "theme.dark": "Escuro",
      "theme.toDark": "Usar tema escuro",
      "theme.toLight": "Usar tema claro",
      "carousel.label": "Imagens e vídeos",
      "carousel.prev": "Anterior",
      "carousel.next": "Próximo",
      "carousel.dots": "Slides",
      "carousel.slide": "Slide {n} de {total}"
    },
    en: {
      "a11y.skip": "Skip to content",
      "a11y.menu": "Open the menu",
      "a11y.lang": "Language",
      "nav.label": "Sections",
      "nav.features": "Features",
      "nav.start": "Get started",
      "nav.faq": "FAQ",
      "nav.community": "Community",
      "nav.menu": "Menu",
      "hero.eyebrow": "InfoBIM · BrasiBIM",
      "hero.title": "InfoBIM combines, organizes and checks the data of your construction project.",
      "hero.lead": "For the project management firm that brings files from several designers into one project: models, drawings, PDFs, photos and spreadsheets.",
      "cta.online": "Use online",
      "cta.local": "Use locally",
      "hero.ctaOnline": "Use InfoBIM online",
      "hero.ctaLocal": "Use InfoBIM locally",
      "fig.kind": "Diagram",
      "fig.before": "Before",
      "fig.after": "After",
      "fig.arq": "Architecture",
      "fig.est": "Structure",
      "fig.ele": "Electrical",
      "fig.hid": "Plumbing",
      "fig.model": "Model",
      "fig.plan": "Drawing",
      "fig.pdf": "PDF",
      "fig.photo": "Photo",
      "fig.sheet": "Spreadsheet",
      "fig.unified": "One model of the project",
      "fig.checked": "Checked",
      "fig.wall": "Wall",
      "fig.column": "Column",
      "fig.outlet": "Outlet",
      "fig.pipe": "Pipe",
      "fig.caption": "Files from several designers become one model of the project: combined, organized and checked.",
      "scan.label": "What InfoBIM does",
      "scan.s1": "Files from every designer in the same project.",
      "scan.s2": "Each element in its discipline, with the standard name in your language.",
      "scan.s3": "The information the contract asks for, and intact files.",
      "c1.title": "Combine everything in one place",
      "c1.body": "Files from every designer (models, drawings, PDFs, photos, spreadsheets) stay in the same project, and the models become one model of the construction project.",
      "c1.project": "One project",
      "c1.files": "Models, drawings, PDFs, photos, spreadsheets",
      "c2.title": "Organize the data",
      "c2.body": "It separates each element by discipline (architecture, structure, electrical, plumbing and others) and gives each one the international standard name, in your language.",
      "c3.title": "Check the data",
      "c3.body": "It checks whether each element has the information the contract asks for and whether the files are intact. It corrects the common problems on its own.",
      "ex.flag": "Example",
      "ex.orgCap": "Each element stays in its discipline, with the international standard name, in your language.",
      "ex.chkCap": "The middle column is what the contract asks for. Completed means InfoBIM corrected it on its own.",
      "ex.element": "Element in the file",
      "ex.disc": "Discipline",
      "ex.name": "Name in your language",
      "ex.contract": "What the contract asks for",
      "ex.file": "File",
      "ex.present": "present",
      "ex.done": "completed",
      "ex.intact": "intact",
      "ex.r1": "Wall of block A",
      "ex.r2": "Column on grid 3",
      "ex.r3": "Outlet in the room",
      "ex.r4": "Pipe in the bathroom",
      "firms.title": "For project management firms",
      "firms.lead": "The project management firm receives files from several designers, approves the delivery, releases payment and keeps the record.",
      "firms.g1": "See every designer's delivery together, by discipline.",
      "firms.g2": "Check it against what the contract asks for.",
      "firms.g3": "Approve the stage and release payment with confidence.",
      "firms.g4": "Pending items recorded, to follow up with the designer or to answer an audit.",
      "firms.also": "BIM design and coordination offices, and asset owners, use the same project.",
      "day.title": "Day to day",
      "day.lead": "Day to day, the same project is where you record, correct, ask and follow the work.",
      "d4.title": "Record what was seen",
      "d4.body": "Pending items, questions and notes marked on the exact spot of the model, the drawing or the PDF, with a conversation between people and an export to Excel with photos.",
      "d5.title": "Correct the data",
      "d5.body": "Edit the elements' information in a table, as in a spreadsheet, and the change goes straight into the file.",
      "d6.title": "Answer questions",
      "d6.body": "An assistant answers questions about the project in ordinary language.",
      "d7.title": "Follow the work",
      "d7.body": "Tasks, goals and milestones tied to the project.",
      "found.title": "Built on open foundations",
      "found.c1.title": "Open source",
      "found.c1.body": "The InfoBIM core is free, open-source software. You can run it locally or connect to a remote provider — today the available provider is",
      "found.c2.title": "Open standards",
      "found.c2.body": "Your project files stay in international open standards, never trapped inside a proprietary format.",
      "found.c3.title": "No lock-in",
      "found.c3.body": "Your project data stays yours and everything can be automated in Python. Take your project wherever you want.",
      "start.title": "Get started",
      "start.lead": "In the browser, or on your machine.",
      "start.online.title": "Use online",
      "start.online.body": "In the browser, with nothing to install. Remote use depends on a provider — today the available provider is",
      "start.online.action": "Open the app",
      "start.local.title": "Use locally",
      "start.local.body": "On your machine, with the files on your computer.",
      "start.local.action": "Open infobim.me",
      "start.cli.title": "Use the CLI",
      "start.cli.body": "In the terminal, with the infobim command.",
      "start.cli.action": "View on PyPI",
      "start.colab.title": "Use in Google Colab",
      "start.colab.body": "In a notebook, on Google's cloud.",
      "start.colab.action": "Open the notebook",
      "faq.title": "Questions",
      "faq.q1": "What is the difference between using it online and locally?",
      "faq.a1": "Locally (infobim.me), everything runs directly on your machine without uploading project files to any server — and you can automate in Python with pip install infobim. Online (infobim.cloud), the project connects to a remote provider. Today the available provider is",
      "faq.q2": "Do I need authoring software licenses to use InfoBIM?",
      "faq.a2": "No. Each designer keeps working in the software they already use and delivers files as usual. The management team opens, combines, views and checks everything in InfoBIM without buying authoring licenses.",
      "faq.q3": "Which project files can I bring together?",
      "faq.a3": "3D models, 2D drawings, PDFs, site photos and spreadsheets from every designer live in the same project, organized by discipline and combined into a single view of the building.",
      "faq.q4": "What happens to my project files and data?",
      "faq.a4": "Your data stays yours, in international open standards. Nothing is locked into a proprietary format: you can export issue spreadsheets and reports and take your corrected files to any other tool.",
      "faq.q5": "Is InfoBIM free?",
      "faq.a5.before": "The InfoBIM core is open source and free to use on your own machine (infobim.me or pip install infobim). Remote use depends on a provider — today",
      "faq.a5.after": "provides the online environment, onboarding and support for teams.",
      "footer.by": "by BRASIDATA ENGINEERING",
      "footer.location": "Rio de Janeiro, Brazil",
      "footer.links": "Contact and references",
      "footer.disamb": "Not affiliated with InfoBIM Pvt Ltd (India).",
      "theme.light": "Light",
      "theme.dark": "Dark",
      "theme.toDark": "Use dark theme",
      "theme.toLight": "Use light theme",
      "carousel.label": "Images and videos",
      "carousel.prev": "Previous",
      "carousel.next": "Next",
      "carousel.dots": "Slides",
      "carousel.slide": "Slide {n} of {total}"
    },
    es: {
      "a11y.skip": "Ir al contenido",
      "a11y.menu": "Abrir el menú",
      "a11y.lang": "Idioma",
      "nav.label": "Secciones",
      "nav.features": "Funcionalidades",
      "nav.community": "Comunidad",
      "nav.menu": "Menú",
      "hero.eyebrow": "InfoBIM · BrasiBIM",
      "hero.title": "InfoBIM combina, organiza y comprueba los datos de su obra.",
      "hero.lead": "Para la gerenciadora que reúne, en un solo proyecto, los archivos de varios proyectistas: modelos, planos, PDFs, fotos y planillas.",
      "cta.online": "Usar en línea",
      "cta.local": "Usar localmente",
      "hero.ctaOnline": "Usa InfoBIM en línea",
      "hero.ctaLocal": "Usa InfoBIM localmente",
      "fig.kind": "Esquema",
      "fig.before": "Antes",
      "fig.after": "Después",
      "fig.arq": "Arquitectura",
      "fig.est": "Estructura",
      "fig.ele": "Eléctrica",
      "fig.hid": "Hidráulica",
      "fig.model": "Modelo",
      "fig.plan": "Plano",
      "fig.pdf": "PDF",
      "fig.photo": "Foto",
      "fig.sheet": "Planilla",
      "fig.unified": "Modelo único de la obra",
      "fig.checked": "Comprobado",
      "fig.wall": "Muro",
      "fig.column": "Pilar",
      "fig.outlet": "Enchufe",
      "fig.pipe": "Tubería",
      "fig.caption": "Los archivos de varios proyectistas entran en un modelo único de la obra: combinado, organizado y comprobado.",
      "scan.label": "Qué hace InfoBIM",
      "scan.s1": "Archivos de todos los proyectistas en el mismo proyecto.",
      "scan.s2": "Cada elemento en su disciplina, con el nombre estándar en tu idioma.",
      "scan.s3": "La información que pide el contrato, y archivos íntegros.",
      "c1.title": "Combina todo en un solo lugar",
      "c1.body": "Los archivos de todos los proyectistas (modelos, planos, PDFs, fotos, planillas) quedan en el mismo proyecto, y los modelos se vuelven un modelo único de la obra.",
      "c1.project": "Un proyecto",
      "c1.files": "Modelos, planos, PDFs, fotos, planillas",
      "c2.title": "Organiza los datos",
      "c2.body": "Separa cada elemento por disciplina (arquitectura, estructura, eléctrica, hidráulica y otras) y le da a cada uno el nombre estándar internacional, en tu idioma.",
      "c3.title": "Comprueba los datos",
      "c3.body": "Verifica si cada elemento tiene la información que pide el contrato y si los archivos están íntegros. Los problemas comunes los corrige solo.",
      "ex.flag": "Ejemplo",
      "ex.orgCap": "Cada elemento queda en su disciplina, con el nombre estándar internacional, en tu idioma.",
      "ex.chkCap": "La columna del medio es lo que pide el contrato. Completado quiere decir que InfoBIM lo corrigió solo.",
      "ex.element": "Elemento en el archivo",
      "ex.disc": "Disciplina",
      "ex.name": "Nombre en tu idioma",
      "ex.contract": "Lo que pide el contrato",
      "ex.file": "Archivo",
      "ex.present": "presente",
      "ex.done": "completado",
      "ex.intact": "íntegro",
      "ex.r1": "Muro del bloque A",
      "ex.r2": "Pilar del eje 3",
      "ex.r3": "Enchufe de la sala",
      "ex.r4": "Tubería del baño",
      "firms.title": "Para gerenciadoras",
      "firms.lead": "La gerenciadora recibe los archivos de varios proyectistas, aprueba la entrega, libera el pago y guarda el registro.",
      "firms.g1": "Ver la entrega de todos los proyectistas junta, por disciplina.",
      "firms.g2": "Comprobarla contra lo que pide el contrato.",
      "firms.g3": "Aprobar la etapa y liberar el pago con seguridad.",
      "firms.g4": "Pendientes registradas para cobrar al proyectista o responder una auditoría.",
      "firms.also": "Oficinas de proyecto y de coordinación BIM, y propietarios de activos, usan el mismo proyecto.",
      "day.title": "En el día a día",
      "day.lead": "En el día a día, el mismo proyecto sirve para registrar, corregir, preguntar y acompañar.",
      "d4.title": "Registra lo que se vio",
      "d4.body": "Pendientes, dudas y observaciones marcadas en el punto exacto del modelo, del plano o del PDF, con conversación entre las personas y exportación a Excel con fotos.",
      "d5.title": "Corrige los datos",
      "d5.body": "Edita la información de los elementos en una tabla, como en una planilla, y el cambio va directo al archivo.",
      "d6.title": "Responde preguntas",
      "d6.body": "Un asistente responde preguntas sobre el proyecto en lenguaje normal.",
      "d7.title": "Acompaña el trabajo",
      "d7.body": "Tareas, metas e hitos ligados al proyecto.",
      "found.title": "Construido sobre bases abiertas",
      "found.c1.title": "Código abierto",
      "found.c1.body": "El núcleo de InfoBIM es software libre, desarrollado de forma abierta. Puede ejecutarlo en local o conectarse a un proveedor remoto — hoy el proveedor disponible es",
      "found.c2.title": "Estándares abiertos",
      "found.c2.body": "Los archivos de su obra permanecen en estándares abiertos internacionales, sin depender de un formato propietario.",
      "found.c3.title": "Sin ataduras",
      "found.c3.body": "Los datos de la obra son suyos y todo se puede automatizar en Python. Lleve su proyecto a donde quiera.",
      "start.title": "Empezar",
      "start.lead": "En el navegador, o en su máquina.",
      "start.online.title": "Usar en línea",
      "start.online.body": "En el navegador, sin instalar nada. El uso remoto depende de un proveedor — hoy el proveedor disponible es",
      "start.online.action": "Abrir la aplicación",
      "start.local.title": "Usar localmente",
      "start.local.body": "En su máquina, con los archivos en su computadora.",
      "start.local.action": "Abrir infobim.me",
      "start.cli.title": "Usar por CLI",
      "start.cli.body": "En la terminal, con el comando infobim.",
      "start.cli.action": "Ver en PyPI",
      "start.colab.title": "Usar en Google Colab",
      "start.colab.body": "En un notebook, en la nube de Google.",
      "start.colab.action": "Abrir el notebook",
      "faq.title": "Preguntas frecuentes",
      "faq.q1": "¿Cuál es la diferencia entre usarlo en línea y en local?",
      "faq.a1": "En local (infobim.me), todo funciona directamente en su máquina sin enviar los archivos de la obra a ningún servidor — y se puede automatizar en Python con pip install infobim. En línea (infobim.cloud), el proyecto se conecta a un proveedor remoto. Hoy el proveedor disponible es",
      "faq.q2": "¿Necesito comprar licencias de software de modelado para usar InfoBIM?",
      "faq.a2": "No. Cada proyectista sigue trabajando en el programa que ya usa y entrega los archivos como siempre. La gerenciadora abre, combina, visualiza y comprueba todo en InfoBIM sin depender de licencias de modelado.",
      "faq.q3": "¿Qué archivos de la obra puedo reunir en el mismo proyecto?",
      "faq.a3": "Modelos 3D, planos 2D, PDFs, fotos de obra y planillas de todos los proyectistas conviven en el mismo proyecto, organizados por disciplina y combinados en una vista única de la obra.",
      "faq.q4": "¿Qué pasa con los archivos y datos de mi obra?",
      "faq.a4": "Los datos siguen siendo suyos, en estándares abiertos internacionales. Nada queda atrapado en un formato propietario: puede exportar planillas de pendientes, informes y llevar sus archivos corregidos a cualquier otra herramienta.",
      "faq.q5": "¿InfoBIM es gratuito?",
      "faq.a5.before": "El núcleo de InfoBIM es de código abierto y gratis para usar en su máquina (infobim.me o pip install infobim). El uso remoto depende de un proveedor — hoy",
      "faq.a5.after": "ofrece el entorno en línea, implantación y soporte para equipos.",
      "footer.by": "por BRASIDATA CONSULTORÍA EN INGENIERÍA Y TECNOLOGÍA",
      "footer.location": "Río de Janeiro, Brasil",
      "footer.links": "Contacto y referencias",
      "footer.disamb": "Sin relación con InfoBIM Pvt Ltd (India).",
      "theme.light": "Claro",
      "theme.dark": "Oscuro",
      "theme.toDark": "Usar tema oscuro",
      "theme.toLight": "Usar tema claro",
      "carousel.label": "Imágenes y vídeos",
      "carousel.prev": "Anterior",
      "carousel.next": "Siguiente",
      "carousel.dots": "Diapositivas",
      "carousel.slide": "Diapositiva {n} de {total}"
    }
  };

  window.I18N = I18N;

  function text(lang, key) {
    var pack = I18N[lang] || I18N.pt;
    return Object.prototype.hasOwnProperty.call(pack, key) ? pack[key] : undefined;
  }

  var HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };
  var OG_LOCALE = { pt: "pt_BR", en: "en_US", es: "es" };

  function currentLang() {
    var htmlLang = document.documentElement.lang;
    if (htmlLang === "en") return "en";
    if (htmlLang === "es") return "es";
    return "pt";
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function paintTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#101820" : "#f3f0e8");
    var button = document.getElementById("theme");
    if (!button) return;
    var lang = currentLang();
    var name = text(lang, theme === "dark" ? "theme.dark" : "theme.light");
    var action = text(lang, theme === "dark" ? "theme.toLight" : "theme.toDark");
    var label = button.querySelector("[data-theme-name]");
    if (label && name) label.textContent = name;
    if (action) button.setAttribute("aria-label", action);
    button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    button.setAttribute("data-mode", theme);
  }

  function apply(lang, persist) {
    if (lang !== "en" && lang !== "es" && lang !== "pt") lang = "pt";
    document.documentElement.lang = HTML_LANG[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = text(lang, el.getAttribute("data-i18n"));
      if (typeof value === "string") el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = text(lang, el.getAttribute("data-i18n-aria"));
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });
    document.title = I18N.meta[lang].title;
    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", I18N.meta[lang].description);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    var ogDesc = document.querySelector('meta[property="og:description"]');
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogTitle) ogTitle.setAttribute("content", I18N.meta[lang].title);
    if (ogDesc) ogDesc.setAttribute("content", I18N.meta[lang].description);
    if (ogLocale) ogLocale.setAttribute("content", OG_LOCALE[lang]);
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      var on = button.getAttribute("data-lang") === lang;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (persist) {
      try { localStorage.setItem("infobim-site-lang", lang); } catch (err) { /* private mode */ }
    }
    paintTheme(currentTheme());
    document.dispatchEvent(new CustomEvent("infobim:lang", { detail: { lang: lang } }));
  }

  function browserLanguages() {
    var list = [];
    if (navigator.languages && navigator.languages.length) {
      for (var i = 0; i < navigator.languages.length; i++) list.push(navigator.languages[i]);
    } else if (navigator.language) {
      list.push(navigator.language);
    }
    return list;
  }

  function deviceTimeZone() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; }
    catch (err) { return ""; }
  }

  document.querySelectorAll("[data-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      apply(button.getAttribute("data-lang"), true);
    });
  });

  var saved = null;
  try { saved = localStorage.getItem("infobim-site-lang"); } catch (err) { saved = null; }
  var initial = (window.InfoBIMLang && InfoBIMLang.chooseInitialLang)
    ? InfoBIMLang.chooseInitialLang({
      saved: saved,
      languages: browserLanguages(),
      timeZone: deviceTimeZone()
    })
    : "pt";
  apply(initial, false);

  var themeBtn = document.getElementById("theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      try { localStorage.setItem("infobim-theme", next); } catch (err) { /* private mode */ }
      paintTheme(next);
    });
  }

  var menu = document.getElementById("menu");
  var nav = document.getElementById("site-nav");
  function setOpen(open) {
    if (!menu || !nav) return;
    nav.classList.toggle("is-open", open);
    menu.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (menu && nav) {
    menu.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 960px)").matches) setOpen(false);
    });
  }

  var groupBtn = document.getElementById("community-btn");
  var group = groupBtn ? groupBtn.closest(".nav-group") : null;
  function setGroup(open) {
    if (!group) return;
    group.classList.toggle("is-open", open);
    groupBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (group) {
    groupBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      setGroup(!group.classList.contains("is-open"));
    });
    document.addEventListener("click", function (event) {
      if (!group.contains(event.target)) setGroup(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setGroup(false);
    });
    var hover = window.matchMedia("(hover: hover) and (min-width: 960px)");
    group.addEventListener("mouseenter", function () { if (hover.matches) setGroup(true); });
    group.addEventListener("mouseleave", function () { if (hover.matches) setGroup(false); });
  }
})();
