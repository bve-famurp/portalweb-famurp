import { CicloRecursos } from '../types/cycleResources.types';

export const STATIC_RECURSOS_CICLO: readonly CicloRecursos[] = [
  {
    "id": "ciclo-1",
    "numero": 1,
    "romano": "I",
    "etiqueta": "I CICLO",
    "etiquetaOrdinal": "Primer Ciclo",
    "asignaturas": [
      {
        "id": "biofisica",
        "nombre": "Biofísica",
        "cicloNumero": 1,
        "revistas": [
          {
            "id": "biofisica-rev-1",
            "titulo": "European Biophysics Journal",
            "url": "https://link.springer.com/journal/249/articles"
          },
          {
            "id": "biofisica-rev-2",
            "titulo": "Biophysical Reviews",
            "url": "https://link.springer.com/journal/12551"
          }
        ],
        "libros": [
          {
            "id": "biofisica-lib-1",
            "cita": "Hall JE, Hall ME. Guyton y Hall Textbook of medical physiology [Internet]. 15th ed. Philadelphia: Elsevier; 2026.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20220008424"
          },
          {
            "id": "biofisica-lib-2",
            "cita": "Hall JE, Hall ME. Guyton y Hall Tratado de fisiología médica. 14a ed. Barcelona: Elsevier; 2021. 1132 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75564"
          }
        ]
      },
      {
        "id": "biologia-celular-y-molecular",
        "nombre": "Biología celular y molecular",
        "cicloNumero": 1,
        "revistas": [
          {
            "id": "biologia-celular-y-molecular-rev-1",
            "titulo": "Nature Cell Biology",
            "url": "https://www.nature.com/ncb/research-articles"
          },
          {
            "id": "biologia-celular-y-molecular-rev-2",
            "titulo": "Cellular and Molecular Life Sciences",
            "url": "https://link.springer.com/journal/18"
          }
        ],
        "libros": [
          {
            "id": "biologia-celular-y-molecular-lib-1",
            "cita": "Lodish H. Biología celular y molecular. 5a ed. Buenos Aires: Médica Panamericana; 2008. 973 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=46094"
          },
          {
            "id": "biologia-celular-y-molecular-lib-2",
            "cita": "Alberts B, Hopkin K, Johnson A, Morgan D, Raff M, Roberts K, Walter P. Introducción a la Biología Celular. 5a ed. New York: W.W. Norton and Company; 2019. 832 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75691"
          },
          {
            "id": "biologia-celular-y-molecular-lib-3",
            "cita": "Iwasa J, Marshall W. Karp Biología Celular y Molecular. Conceptos y Experimentos [Internet]. 8a ed. México: Editorial Mc Graw-Hill; 2019. 862 p.",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=2817"
          }
        ]
      },
      {
        "id": "quimica-aplicada-a-la-salud",
        "nombre": "Química aplicada a la salud",
        "cicloNumero": 1,
        "revistas": [
          {
            "id": "quimica-aplicada-a-la-salud-rev-1",
            "titulo": "ChemMedChem",
            "url": "https://chemistry-europe.onlinelibrary.wiley.com/journal/18607187"
          }
        ],
        "libros": [
          {
            "id": "quimica-aplicada-a-la-salud-lib-1",
            "cita": "Chang R. Química. 6ta ed. México D.F.: McGraw-Hill; 1999. 995 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=30138"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-2",
    "numero": 2,
    "romano": "II",
    "etiqueta": "II CICLO",
    "etiquetaOrdinal": "Segundo Ciclo",
    "asignaturas": [
      {
        "id": "embriologia-y-genetica",
        "nombre": "Embriología y genética",
        "cicloNumero": 2,
        "revistas": [
          {
            "id": "embriologia-y-genetica-rev-1",
            "titulo": "genesis: The Journal of Genetics and Development",
            "url": "https://onlinelibrary.wiley.com/journal/1526968X"
          },
          {
            "id": "embriologia-y-genetica-rev-2",
            "titulo": "Birth Defects Research",
            "url": "https://onlinelibrary.wiley.com/journal/24721727"
          },
          {
            "id": "embriologia-y-genetica-rev-3",
            "titulo": "Medicina Reproductiva y Embriología Clínica",
            "url": "https://clinicalkey.urp.elogim.com/#!/browse/journal/23409320/1-s2.0-S2340932022X00030"
          }
        ],
        "libros": [
          {
            "id": "embriologia-y-genetica-lib-1",
            "cita": "Arteaga Martínez M, García Peláez I. Embriología humana y biología del desarrollo. 1a ed. México D.F.: Médica Panamericana; 2014. 567 p.",
            "signatura": "QS 604 A78 2014"
          },
          {
            "id": "embriologia-y-genetica-lib-2",
            "cita": "Carlson BM. Embriología humana y biología del desarrollo. 4a ed. España: Elsevier Mosby; 2009. 541 p.",
            "signatura": "QS 604 C26 2009"
          },
          {
            "id": "embriologia-y-genetica-lib-3",
            "cita": "Carlson BM. Human embryology and developmental biology [Internet]. 7th ed. Philadelphia: Elsevier Mosby; 2024.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20210013092"
          },
          {
            "id": "embriologia-y-genetica-lib-4",
            "cita": "Jorde LB, Carey JC, Bamshad MJ. Genética médica. 6a ed. Barcelona: Elsevier; 2020. 342 p.",
            "signatura": "QZ 50 J73 2020"
          },
          {
            "id": "embriologia-y-genetica-lib-5",
            "cita": "Jorde LB, Carey JC, Bamshad MJ. Medical genetics and genomics [Internet]. 7th ed. Philadelphia: Elsevier; 2027.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20220015361"
          },
          {
            "id": "embriologia-y-genetica-lib-6",
            "cita": "Sadler TW. Langman: embriología médica. 15a ed. Barcelona: Wolters Kluwer; 2023. 434 p.",
            "signatura": "QS 604 S132 2023"
          },
          {
            "id": "embriologia-y-genetica-lib-7",
            "cita": "Solari AJ. Genética humana: fundamentos y aplicaciones en medicina. 4a ed. Buenos Aires: Médica Panamericana; 2011. 567 p.",
            "signatura": "QU 450 S66 2011"
          },
          {
            "id": "embriologia-y-genetica-lib-8",
            "cita": "Turnpenny PD, Ellard S, Cleaver R. Emery: elementos de genética médica y genómica. 16a ed. Barcelona: Elsevier; 2022. 434 p.",
            "signatura": "QZ 50 T95 2022"
          },
          {
            "id": "embriologia-y-genetica-lib-9",
            "cita": "Turnpenny PD, Ellard S, Cleaver R. Emery's elements of medical genetics and genomics. 16th ed. Philadelphia: Elsevier; 2022.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20180026808"
          }
        ]
      },
      {
        "id": "bioestadistica-y-demografia",
        "nombre": "Bioestadística y demografía",
        "cicloNumero": 2,
        "revistas": [],
        "libros": [
          {
            "id": "bioestadistica-y-demografia-lib-1",
            "cita": "Fletcher GS. Epidemiología clínica. 6a ed. Barcelona: Wolters Kluwer; 2020. 274 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73174"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-3",
    "numero": 3,
    "romano": "III",
    "etiqueta": "III CICLO",
    "etiquetaOrdinal": "Tercer Ciclo",
    "asignaturas": [
      {
        "id": "morfofisiologia-humana-i",
        "nombre": "Morfofisiología humana I",
        "cicloNumero": 3,
        "revistas": [],
        "libros": [
          {
            "id": "morfofisiologia-humana-i-lib-1",
            "cita": "Pawlina W, Ross MH. Ross Histología texto y atlas: correlación con biología molecular y celular. 8a ed. Barcelona: Wolters Kluwer; 2020. 1044 p.",
            "subarea": "HISTOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73205"
          },
          {
            "id": "morfofisiologia-humana-i-lib-2",
            "cita": "Gartner LP, Lee LMJ. Gartner y Hiatt: histología atlas en color y texto. 8a ed. Barcelona: Wolters Kluwer; 2023. 648 p.",
            "subarea": "HISTOLOGÍA",
            "signatura": "QS 517 G25 2022"
          },
          {
            "id": "morfofisiologia-humana-i-lib-3",
            "cita": "Junqueira LC, Carneiro, J. Histología básica: texto y atlas. 12a ed. México D.F.: Médica Panamericana; 2015. 537 p.",
            "subarea": "HISTOLOGÍA",
            "signatura": "QS 517 J89 2015"
          },
          {
            "id": "morfofisiologia-humana-i-lib-4",
            "cita": "Lowe JS, Anderson PG, Anderson SI. Stevens and Lowe 's human histology [Internet]. 6th ed. Philadelphia: Elsevier; 2025.",
            "subarea": "HISTOLOGÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20220004761"
          },
          {
            "id": "morfofisiologia-humana-i-lib-5",
            "cita": "Lowe JS, Anderson PG. Stevens y Lowe: histología humana. 4a ed. Barcelona: Elsevier; 2015. 429 p.",
            "subarea": "HISTOLOGÍA",
            "signatura": "QS 504 L89 2015"
          },
          {
            "id": "morfofisiologia-humana-i-lib-6",
            "cita": "Drake RL, Vogl AW, Mitchell AWM. Gray's anatomy for students [Internet]. 5th ed. Philadelphia: Elsevier; 2024.",
            "subarea": "ANATOMÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20210023117"
          },
          {
            "id": "morfofisiologia-humana-i-lib-7",
            "cita": "Drake RL, Vogl AW, Mitchell AWM. Gray: anatomía para estudiantes. 4a ed. Barcelona: Elsevier; 2022. 1273 p.",
            "subarea": "ANATOMÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75643"
          },
          {
            "id": "morfofisiologia-humana-i-lib-8",
            "cita": "Drake RL, Vogl AW, Mitchell AWM. Gray 's atlas of anatomy [Internet]. 4th ed. Philadelphia: Elsevier; 2025.",
            "subarea": "ANATOMÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230515307"
          },
          {
            "id": "morfofisiologia-humana-i-lib-9",
            "cita": "Drake RL, Vogl AW, Mitchell AWM. Gray: atlas de anatomía. 3a ed. Barcelona: Elsevier; 2021. 630 p.",
            "subarea": "ANATOMÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75641"
          },
          {
            "id": "morfofisiologia-humana-i-lib-10",
            "cita": "Moore KL, Agur AMR, Dalley AF. Moore: anatomía con orientación clínica. 9a ed. Barcelona: Wolters Kluwer; 2023. 1158 p.",
            "subarea": "ANATOMÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76108"
          },
          {
            "id": "morfofisiologia-humana-i-lib-11",
            "cita": "Netter FH. Netter atlas of human anatomy: Classic regional approach [Internet]. 9th ed. Philadelphia: Elsevier; 2026.",
            "subarea": "ANATOMÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20220020936"
          },
          {
            "id": "morfofisiologia-humana-i-lib-12",
            "cita": "Netter FH. Netter atlas de anatomía humana: abordaje por sistemas. 8a ed. Barcelona: Elsevier; 2023. 720 p.",
            "subarea": "ANATOMÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76405"
          },
          {
            "id": "morfofisiologia-humana-i-lib-13",
            "cita": "Splittgerber R. Snell: neuroanatomía clínica. 8a ed. Barcelona: Wolters Kluwer; 2019. 527 p.",
            "subarea": "ANATOMÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=72987"
          },
          {
            "id": "morfofisiologia-humana-i-lib-14",
            "cita": "Mtui E, Gruener G, Dockery P. Fitzgerald's clinical neuroanatomy and neuroscience [Internet]. 9th ed. Philadelphia: Elsevier; 2026.",
            "subarea": "ANATOMÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20240004675"
          },
          {
            "id": "morfofisiologia-humana-i-lib-15",
            "cita": "Mtui E, Gruener G, Dockery P. Fitzgerald: neuroanatomía clínica y neurociencia. 7a ed. Barcelona: Elsevier; 2017. 382 p.",
            "subarea": "ANATOMÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=69760"
          },
          {
            "id": "morfofisiologia-humana-i-lib-16",
            "cita": "Kiernan JA, Rajakumar R. Barr el sistema nervioso humano: una perspectiva anatómica. 10a ed. Barcelona: Wolters Kluwer; 2014. 448 p.",
            "subarea": "ANATOMÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=63082"
          },
          {
            "id": "morfofisiologia-humana-i-lib-17",
            "cita": "Barrett KE, Barman SM, Brooks HL, Yuan JXJ. Ganong: fisiología médica [Internet]. 27a ed. Nueva York: McGraw-Hill; 2025.",
            "subarea": "FISIOLOGÍA",
            "electronicoUrl": "https://accessmedicina.mhmedical.com/book.aspx?bookid=3589"
          },
          {
            "id": "morfofisiologia-humana-i-lib-18",
            "cita": "Barrett KE, Barman SM, Boitano S, Brooks HL. Ganong: fisiología médica. 25a ed. México D.F.: McGraw-Hill; 2016. 750 p.",
            "subarea": "FISIOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=66080"
          },
          {
            "id": "morfofisiologia-humana-i-lib-19",
            "cita": "Hall JE, Hall ME. Guyton and Hall: Textbook of medical physiology. 15th ed. Philadelphia: Elsevier; 2025.",
            "subarea": "FISIOLOGÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20220008424"
          },
          {
            "id": "morfofisiologia-humana-i-lib-20",
            "cita": "Hall JE, Hall ME. Guyton y Hall: tratado de fisiología médica. 14a ed. Barcelona: Elsevier; 2021. 1152 p.",
            "subarea": "FISIOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75564"
          },
          {
            "id": "morfofisiologia-humana-i-lib-21",
            "cita": "Tresguerres JAF. Fisiología humana [Internet]. 6a ed. Ciudad de México: McGraw-Hill; 2026.",
            "subarea": "FISIOLOGÍA",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=3741"
          },
          {
            "id": "morfofisiologia-humana-i-lib-22",
            "cita": "Dvorkin MA, Cardinali DP, Iermoli R. Best y Taylor: bases fisiológicas de la práctica médica. 14a ed. Buenos Aires: Médica Panamericana; 2010. 1142 p.",
            "subarea": "FISIOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=51517"
          },
          {
            "id": "morfofisiologia-humana-i-lib-23",
            "cita": "Costanzo LS. Fisiología. 8a ed. Barcelona: Wolters Kluwer; 2023. 320 p.",
            "subarea": "FISIOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76644"
          },
          {
            "id": "morfofisiologia-humana-i-lib-24",
            "cita": "Costanzo LS. Costanzo physiology. 8th ed. Philadelphia: Elsevier; 2026.",
            "subarea": "FISIOLOGÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230014455"
          }
        ]
      },
      {
        "id": "bioquimica",
        "nombre": "Bioquímica",
        "cicloNumero": 3,
        "revistas": [],
        "libros": [
          {
            "id": "bioquimica-lib-1",
            "cita": "Gonzáles Hernández A. Principios de bioquímica clínica y patología molecular. 3a ed. Barcelona: Elsevier; 2019. 419 p.",
            "subarea": "Bibliografía básica",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73063"
          },
          {
            "id": "bioquimica-lib-2",
            "cita": "Baynes JW, Dominiczak MH. Bioquímica médica. 4a ed. Barcelona: Elsevier; 2015. 636 p.",
            "subarea": "Bibliografía básica",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=63090"
          },
          {
            "id": "bioquimica-lib-3",
            "cita": "Murphy M, Srivastava R, Deans K. Clinical biochemistry: An illustrated colour text [Internet]. 7th ed. Philadelphia: Elsevier; 2023.",
            "subarea": "Bibliografía básica",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20210011366"
          },
          {
            "id": "bioquimica-lib-4",
            "cita": "Murphy M, Srivastava R, Deans K. Bioquímica clínica: texto y atlas en color. 5a ed. Barcelona: Elsevier; 2014. 187 p.",
            "subarea": "Bibliografía básica",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=64870"
          },
          {
            "id": "bioquimica-lib-5",
            "cita": "Kennelly PJ, Botham KM, McGuinness OP, Weil PA. Harper: bioquímica ilustrada [Internet]. 33a ed. Ciudad de México: McGraw-Hill; 2026.",
            "subarea": "Bibliografía básica",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=3659"
          },
          {
            "id": "bioquimica-lib-6",
            "cita": "Rodwell VW, Bender DA, Botham KM, Kennelly PJ, Weil PA. Harper: bioquímica ilustrada. 30a ed. México D.F.: McGraw-Hill; 2016.",
            "subarea": "Bibliografía básica",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=66064"
          },
          {
            "id": "bioquimica-lib-7",
            "cita": "Lieberman M, Peet A. Marks bioquímica médica básica: un enfoque clínico. 6a ed. Barcelona: Wolters Kluwer; 2022. 1122 p.",
            "subarea": "Bibliografía básica",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76112"
          },
          {
            "id": "bioquimica-lib-8",
            "cita": "Nelson DL, Cox MM. Lehninger: principios de bioquímica. 5a ed. Barcelona: Ediciones Omega; 2009. 1158 p.",
            "subarea": "Bibliografía básica",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=57649"
          },
          {
            "id": "bioquimica-lib-9",
            "cita": "Abali EE, Cline SD, Franklin DS, Viselli SM. Lippincott Illustrated Reviews: bioquímica. 8a ed. Barcelona: Wolters Kluwer; 2021. 650 p.",
            "subarea": "Bibliografía básica",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73209"
          },
          {
            "id": "bioquimica-lib-10",
            "cita": "Marshall WJ, Lapsley M, Day A, Shipman K. Clinical Chemistry [Internet]. 10th ed. Philadelphia: Elsevier; 2026.",
            "subarea": "Bibliografía complementaria",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230508948"
          },
          {
            "id": "bioquimica-lib-11",
            "cita": "Meisenberg G, Simmons WH. Principles of medical biochemistry [Internet]. 4th ed. Philadelphia: Elsevier; 2017.",
            "subarea": "Bibliografía complementaria",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C2013019085X"
          },
          {
            "id": "bioquimica-lib-12",
            "cita": "Devlin TM. Bioquímica: libro de texto con aplicaciones clínicas. 4a ed. Barcelona: Reverté; 2015. 1217 p.",
            "subarea": "Bibliografía complementaria",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=66077"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-4",
    "numero": 4,
    "romano": "IV",
    "etiqueta": "IV CICLO",
    "etiquetaOrdinal": "Cuarto Ciclo",
    "asignaturas": [
      {
        "id": "metodologia-de-la-investigacion",
        "nombre": "Metodología de la investigación",
        "cicloNumero": 4,
        "revistas": [],
        "libros": [
          {
            "id": "metodologia-de-la-investigacion-lib-1",
            "cita": "Celentano D, Szklo M, Farag YMK. Gordis epidemiology [Internet]. 7th ed. Philadelphia: Elsevier; 2025.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20210005393"
          },
          {
            "id": "metodologia-de-la-investigacion-lib-2",
            "cita": "Thomas CG. Research methodology and scientific writing [Internet]. 2th ed. Suiza: Springer; 2021.",
            "electronicoUrl": "https://link.springer.com/book/10.1007/978-3-030-64865-7"
          }
        ]
      },
      {
        "id": "microbiologia-y-parasitologia-medica",
        "nombre": "Microbiología y parasitología médica",
        "cicloNumero": 4,
        "revistas": [
          {
            "id": "microbiologia-y-parasitologia-medica-rev-1",
            "titulo": "Parasites and Vectors",
            "url": "https://link.springer.com/journal/13071"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-rev-2",
            "titulo": "International Journal for Parasitology: Parasites and Wildlife",
            "url": "https://www.sciencedirect.com/journal/international-journal-for-parasitology-parasites-and-wildlife"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-rev-3",
            "titulo": "Parasites, Hosts and Diseases",
            "url": "https://www.parahostdis.org/about/index.php"
          }
        ],
        "libros": [
          {
            "id": "microbiologia-y-parasitologia-medica-lib-1",
            "cita": "Murray PR, Rosenthal K, Pfaller MA. Microbiología médica. 9a ed. Barcelona: Elsevier; 2021. 854 p.",
            "subarea": "MICROBIOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75574"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-2",
            "cita": "Murray PR, Rosenthal K, Pfaller MA. Medical microbiology. 10th ed. Philadelphia: Elsevier; 2026.",
            "subarea": "MICROBIOLOGÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230012894"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-3",
            "cita": "Riedel S, Hobden JA, Morse SA, Mietzner TA, Detrick B, Alexander BD, Graf EH, Wiederhold NP, Mejia R, Hotez P, Sakanari JA. Jawetz, Melnick y Adelberg: microbiología médica [Internet]. 29a ed. Ciudad de México: McGraw-Hill; 2026.",
            "subarea": "MICROBIOLOGÍA",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=3699"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-4",
            "cita": "Carroll KC, Hobden JA, Miller S, Morse SA, Mietzner TA, Detrick B, Mitchell TG, McKerrow JH, Sakanari JA. Jawetz, Melnick y Adelberg: microbiología médica [Internet]. 27a ed. México D.F.: McGrall-Hill; 2016. 852 p.",
            "subarea": "MICROBIOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=69383"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-5",
            "cita": "Procop GW, Church DL, Hall GS, Janda WM, Koneman EW, Schreckenberger, Woods GL. Koneman diagnóstico microbiológico: texto y atlas. 7a ed. Barcelona: Wolters Kluwer; 2017. 1606 p.",
            "subarea": "MICROBIOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=69464"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-6",
            "cita": "Shors T. Virus: estudio molecular con orientación clínica. Buenos Aires: Médica Panamericana; 2009. 668 p.",
            "subarea": "MICROBIOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=54569"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-7",
            "cita": "Arenas R, Torres E. Micología médica ilustrada. 5a ed. México D.F.: McGraw-Hill; 2014. 448 p.",
            "subarea": "MICROBIOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=64681"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-8",
            "cita": "Arenas R, Torres E. Micología médica ilustrada [Internet]. 6a ed. Ciudad de México: McGrawHill; 2019.",
            "subarea": "MICROBIOLOGÍA",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=2791"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-9",
            "cita": "Gallardo-Cartagena JA, Chiappe-Gonzalez AJ, Astocondor-Salazar LM, Salazar-Mesones BN, Narcizo JA, Cucho-Espinoza C, Huaroto-Valdivia LM, Ticona-Chávez ER. Bacteremia por Vibrio cholerae NO-O1/NO-O139 en un paciente cirrótico. Primer reporte de caso en el Perú y revisión de la literatura. Rev Gastroenterol Peru [Internet]. 2018;38(3):301-305.",
            "subarea": "Complementaria",
            "electronicoUrl": "https://www.scielo.org.pe/scielo.php?script=sci_arttext&pid=S1022-51292018000300014&lng=es&tlng=es"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-10",
            "cita": "Wiersinga WJ, Rhodes A, Cheng AC, Peacock SJ, Prescott HC. Pathophysiology, transmission, diagnosis, and treatment of coronavirus disease 2019 (COVID-19) A Review. JAMA [Internet]. 2020;324(8):782-793.",
            "subarea": "Complementaria",
            "electronicoUrl": "https://doi.org/10.1001/jama.2020.12839"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-11",
            "cita": "Patrón-Ordóñez G, Chacón Alania J, Anticona-Sayán MI, Resurrección-Delgado CP, Cucho-Espinoza C. Otitis externa maligna con diseminación hematógena de Pseudomonas aeruginosa resistente a carbapenémicos. An Fac med. [Internet]. 2023;84(2): 196-200.",
            "subarea": "Complementaria",
            "electronicoUrl": "https://doi.org/10.15381/anales.v84i2.24720"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-12",
            "cita": "Echevarría-Castro N, Matayoshi-Pérez A, Silva-Parra KA, Rojo-García D, Cucho Espinoza C. Cutaneous infection associated with myroides odoratimimus bacteremia in a diabetic patient. Cureus [Internet]. 2023;15(7):e41328.",
            "subarea": "Complementaria",
            "electronicoUrl": "https://doi.org/10.7759/cureus.41328"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-13",
            "cita": "Ash LR, Orihel TC. Atlas de parasitología humana. 5a ed. Buenos Aires: Médica Panamericana; 2011. 556 p.",
            "subarea": "PARASITOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=54432"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-14",
            "cita": "Atías A, Neghme A. Parasitología clínica. Chile: Mediterraneo; 1998. 615 p.",
            "subarea": "PARASITOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=60184"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-15",
            "cita": "Becerril MA. Parasitología médica [Internet]. 6a ed. Ciudad de México: McGraw-Hill; 2023.",
            "subarea": "PARASITOLOGÍA",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/content.aspx?bookid=3370&sectionid=279360569"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-16",
            "cita": "Botero D, Restrepo M. Parasitosis humana [Internet]. 5a ed. Medellín: Corporación para investigaciones biológicas; 2013. 735 p.",
            "subarea": "PARASITOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=60224"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-17",
            "cita": "Apt WL. Parasitología humana. Barcelona: McGraw-Hill; 2013. 800 p.",
            "subarea": "PARASITOLOGÍA",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=1445",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=60264"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-18",
            "cita": "Attias M, Teixeira DE, Benchimol M, Vommaro RC, Crepaldi PH, De Souza W. The life-cycle of Toxoplasma gondii reviewed using animations. Parasit Vectors [Internet]. 2020;13(588):1-13.",
            "subarea": "PARASITOLOGÍA",
            "electronicoUrl": "https://doi.org/10.1186/s13071-020-04445-z"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-19",
            "cita": "García HH, Gilman RH, Tsang VCW, Gonzalez AE, Cysticercosis Working Group in Peru. Clinical significance of neurocysticercosis in endemic villages. Trans Roy Soc Trop Med Hyg [Internet]. 1997;91: 176-178.",
            "subarea": "PARASITOLOGÍA",
            "electronicoUrl": "https://doi.org/10.1016/S0035-9203(97)90213-3"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-20",
            "cita": "Martínez-Rojas R, Mondragón-Martínez A, Rojas De-Los-Santos E, Cruz-Neyra L, García Candela E, Delgado-Escalante A, Sanchez-Venegas J. Molecular identification and epidemiological data of Anisakis spp. (Nematoda: Anisakidae) larvae from Southeastern Pacific Ocean off Peru. Int J Parasitol Parasites Wildl [Internet]. 2021;16:138-144.",
            "subarea": "PARASITOLOGÍA",
            "electronicoUrl": "https://doi.org/10.1016/j.ijppaw.2021.09.001"
          },
          {
            "id": "microbiologia-y-parasitologia-medica-lib-21",
            "cita": "Martínez-Rojas R, Mondragón-Martínez A, Pulido-Murillo E, Tantaleán-Vidaurre M. Caracterización del patrón proteico y perfil antigénico de larvas L3 de anisákidos de importancia médica aisladas de peces comerciales de la costa peruana. An Fac med. 2020;81(3):324-9.",
            "subarea": "PARASITOLOGÍA",
            "electronicoUrl": "https://doi.org/10.15381/anales.v81i3.17256"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-5",
    "numero": 5,
    "romano": "V",
    "etiqueta": "V CICLO",
    "etiquetaOrdinal": "Quinto Ciclo",
    "asignaturas": [
      {
        "id": "farmacologia",
        "nombre": "Farmacología",
        "cicloNumero": 5,
        "revistas": [
          {
            "id": "farmacologia-rev-1",
            "titulo": "Environmental Toxicology and Pharmacology",
            "url": "https://clinicalkey.urp.elogim.com/#!/browse/journal/13826689/1-s2.0-S1382668926X20063"
          },
          {
            "id": "farmacologia-rev-2",
            "titulo": "British Journal of Clinical Pharmacology",
            "url": "https://bpspubs.onlinelibrary.wiley.com/journal/13652125"
          },
          {
            "id": "farmacologia-rev-3",
            "titulo": "British Journal of Pharmacology",
            "url": "https://bpspubs.onlinelibrary.wiley.com/journal/14765381"
          },
          {
            "id": "farmacologia-rev-4",
            "titulo": "Clinical Pharmacology and Therapeutics",
            "url": "https://ascpt.onlinelibrary.wiley.com/journal/15326535"
          },
          {
            "id": "farmacologia-rev-5",
            "titulo": "Clinical Therapeutics",
            "url": "https://www.sciencedirect.com/journal/clinical-therapeutics"
          },
          {
            "id": "farmacologia-rev-6",
            "titulo": "Drug Safety",
            "url": "https://link.springer.com/journal/40264"
          },
          {
            "id": "farmacologia-rev-7",
            "titulo": "European Journal of Clinical Pharmacology",
            "url": "https://link.springer.com/journal/228"
          },
          {
            "id": "farmacologia-rev-8",
            "titulo": "Journal of Clinical Pharmacology",
            "url": "https://accp1.onlinelibrary.wiley.com/journal/15524604"
          },
          {
            "id": "farmacologia-rev-9",
            "titulo": "Pharmacoepidemiology and Drug Safety",
            "url": "https://onlinelibrary.wiley.com/journal/10991557"
          },
          {
            "id": "farmacologia-rev-10",
            "titulo": "Pharmacological Reviews",
            "url": "https://www.sciencedirect.com/journal/pharmacological-reviews"
          }
        ],
        "libros": [
          {
            "id": "farmacologia-lib-1",
            "cita": "Brunton LL, Knollman BC. Goodman and Gilman: las bases farmacológicas de la terapéutica [Internet]. 14a ed. New York: McGraw-Hill; 2023.",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=3218"
          },
          {
            "id": "farmacologia-lib-2",
            "cita": "Golan DE, Armstrong EJ, Armstrong AW. Principios de farmacología: bases fisiopatológicas del tratamiento farmacológico. 4a ed. Barcelona: Wolters Kluwer; 2017.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=69541"
          },
          {
            "id": "farmacologia-lib-3",
            "cita": "Katzung BG, Trevor AJ. Farmacología básica y clínica. 13a ed. México D.F.: McGraw-Hill; 2016. 1187 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=66074"
          },
          {
            "id": "farmacologia-lib-4",
            "cita": "Vanderah TW. Katzung: farmacología básica y clínica [Internet]. 16a ed. Ciudad de México: McGraw-Hill; 2025.",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=3445"
          }
        ]
      },
      {
        "id": "epidemiologia",
        "nombre": "Epidemiología",
        "cicloNumero": 5,
        "revistas": [
          {
            "id": "epidemiologia-rev-1",
            "titulo": "Revista Peruana de Medicina Experimental y Salud Pública",
            "url": "https://rpmesp.ins.gob.pe/index.php/rpmesp/enfoque"
          },
          {
            "id": "epidemiologia-rev-2",
            "titulo": "The New England Journal of Medicine",
            "url": "https://nejm.urp.elogim.com/"
          },
          {
            "id": "epidemiologia-rev-3",
            "titulo": "International Journal of Occupation Medicine and Environmental Health",
            "url": "https://ijomeh.eu/"
          }
        ],
        "libros": [
          {
            "id": "epidemiologia-lib-1",
            "cita": "Argimon JM. Métodos de investigación clínica y epidemiológica [Internet]. 5a ed. Barcelona: Elsevier; 2019.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20150020111"
          },
          {
            "id": "epidemiologia-lib-2",
            "cita": "Fletcher GS. Epidemiología clínica. 6a ed. Barcelona: Wolters Kluwer; 2020. 274 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73174"
          },
          {
            "id": "epidemiologia-lib-3",
            "cita": "Celentano D, Szklo M, Farag YMK. Gordis epidemiology [Internet]. 6th ed. Philadelphia: Elsevier; 2025.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20210005393"
          },
          {
            "id": "epidemiologia-lib-4",
            "cita": "Hernández-Aguado I, Gil de Miguel A, Delgado Rodríguez M, Bolumar Montrull F. Manual de epidemiología y salud pública en ciencias de la salud. Buenos Aires: Médica Panamericana; 2008. 250 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=51514"
          },
          {
            "id": "epidemiologia-lib-5",
            "cita": "Ruiz Morales A, Morillo Zárate LE. Epidemiología clínica: investigación clínica aplicada. Bogotá: Médica Panamericana; 2004. 576 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=37436"
          },
          {
            "id": "epidemiologia-lib-6",
            "cita": "Villa Romero AR, Moreno Altamirano L, García de la Torre GS. Epidemiología y estadística en salud pública. México D.F.: McGraw-Hill; 2012. 334 p.",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=1464",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=59553"
          }
        ]
      },
      {
        "id": "patologia-general-y-inmunologia-clinica",
        "nombre": "Patología general y inmunología clínica",
        "cicloNumero": 5,
        "revistas": [
          {
            "id": "patologia-general-y-inmunologia-clinica-rev-1",
            "titulo": "nature reviews immunology",
            "url": "https://www.nature.com/nri/"
          },
          {
            "id": "patologia-general-y-inmunologia-clinica-rev-2",
            "titulo": "nature reviews disease primers",
            "url": "https://www.nature.com/nrdp/"
          }
        ],
        "libros": [
          {
            "id": "patologia-general-y-inmunologia-clinica-lib-1",
            "cita": "Kumar V, Abbas AK, Aster JC. Robbins y Cotran: patología estructural y funcional. 10a ed. Barcelona: Elsevier; 2021. 1377 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75557"
          },
          {
            "id": "patologia-general-y-inmunologia-clinica-lib-2",
            "cita": "Aster JC, Abbas AK, Kumar V, Debnath J, Das A. Robbins, Cotran y Kumar: Pathologic basis of disease. 11th ed. Philadelphia: Elsevier; 2025.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230013929"
          },
          {
            "id": "patologia-general-y-inmunologia-clinica-lib-3",
            "cita": "Rubin y Strayer patología: mecanismos de la enfermedad humana. 8a ed. Barcelona: Wolters Kluwer; 2020. 1003 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76110"
          },
          {
            "id": "patologia-general-y-inmunologia-clinica-lib-4",
            "cita": "Klatt EC. Robbins y Cotran: atlas de anatomía patológica. 4ta ed. Barcelona: Elsevier; 2022. 587 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75572"
          },
          {
            "id": "patologia-general-y-inmunologia-clinica-lib-5",
            "cita": "Abbas AK, Lichtman AH, Pillai S, Henrickson SE. Cellular and molecular immunology [Internet]. 11th ed. Philadelphia: Elsevier; 2025.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230509061"
          },
          {
            "id": "patologia-general-y-inmunologia-clinica-lib-6",
            "cita": "Abbas AK, Lichtman AH, Pillai S. Inmunología celular y molecular. 10a ed. Barcelona: Elsevier; 2022.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75645"
          },
          {
            "id": "patologia-general-y-inmunologia-clinica-lib-7",
            "cita": "Male D, Peebles RS, Male V. Immunology [Internet]. 10th ed. Philadelphia: Elsevier; 2026.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230008044"
          },
          {
            "id": "patologia-general-y-inmunologia-clinica-lib-8",
            "cita": "Male D, Brostoff J, Roth D, Roitt I. Inmunología. 8a ed. Barcelona: Elsevier; 2013. 472 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=60247"
          }
        ]
      },
      {
        "id": "nutricion-clinica",
        "nombre": "Nutrición clínica",
        "cicloNumero": 5,
        "revistas": [
          {
            "id": "nutricion-clinica-rev-1",
            "titulo": "European Journal of Clinical Nutrition (EJCN)",
            "url": "https://www.nature.com/ejcn/"
          },
          {
            "id": "nutricion-clinica-rev-2",
            "titulo": "Current Opinion in Clinical Nutrition & Metabolic Care",
            "url": "https://www.ovid.com/jnls/co-clinicalnutrition"
          },
          {
            "id": "nutricion-clinica-rev-3",
            "titulo": "Frontiers in Nutrition",
            "url": "https://www.frontiersin.org/journals/nutrition"
          },
          {
            "id": "nutricion-clinica-rev-4",
            "titulo": "The New England Journal of Medicine",
            "url": "https://nejm.urp.elogim.com/"
          },
          {
            "id": "nutricion-clinica-rev-5",
            "titulo": "Advances in Nutrition",
            "url": "https://advances.nutrition.org/"
          },
          {
            "id": "nutricion-clinica-rev-6",
            "titulo": "Nutrients",
            "url": "https://www.mdpi.com/journal/nutrients"
          }
        ],
        "libros": [
          {
            "id": "nutricion-clinica-lib-1",
            "cita": "Gil Hernández A. Trata de nutrición. Tomo V: nutrición y enfermedad. 3a ed. Madrid: Médica Panamericana; 2017. 1144 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=69514"
          },
          {
            "id": "nutricion-clinica-lib-2",
            "cita": "Katz DL, Essel KD, Friedman RSC, Joshi S, Levitt J, Yeh MC. Nutrición médica. 4a ed. Barcelona: Wolters Kluwer; 2022. 854 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76168"
          },
          {
            "id": "nutricion-clinica-lib-3",
            "cita": "Moroni F, Lean MEJ. Nutritional factors in disease. En: Strachan MWJ, Ralston SH, Dhaun N, Sutherland R, editores. Davidson 's Principles and Practice of Medicine. 25th ed. Philadelphia: Elsevier; 2026. p. 87-117.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/content/book/3-s2.0-B9780443287602000058"
          },
          {
            "id": "nutricion-clinica-lib-4",
            "cita": "Greene WR, Davis AN, Hannah A. Parenteral nutrition in surgical care: when, how, and why. Surg Clin N Am [Internet]. 2026;106(2):273-286.",
            "electronicoUrl": "https://doi.org/10.1016/j.suc.2025.12.004"
          },
          {
            "id": "nutricion-clinica-lib-5",
            "cita": "Kassis A, Fichot MC, Horcajada MN, Horstman AMH, Duncan P, Bergonzelli G, Preitner N, Zimmermann D, Bosco N, Vidal K, Donato-Capel L. Nutritional and lifestyle management along the ageing journey: A narrative review. Front Nutr [Internet]. 2023;9:1087505.",
            "electronicoUrl": "https://doi.org/10.3389/fnut.2022.1087505"
          }
        ]
      },
      {
        "id": "historia-de-la-medicina",
        "nombre": "Historia de la medicina",
        "cicloNumero": 5,
        "revistas": [],
        "libros": [
          {
            "id": "historia-de-la-medicina-lib-1",
            "cita": "Huamán Guerrero M. Historia de la medicina. Lima: Universidad Ricardo Palma; 2014. 168 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=63874"
          },
          {
            "id": "historia-de-la-medicina-lib-2",
            "cita": "Rojas Montoya W. Historia de la medicina: introducción a su estudio. Medellín: Corporación para Investigaciones Biológicas; 2008. 142 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=46507"
          },
          {
            "id": "historia-de-la-medicina-lib-3",
            "cita": "Cavazos Guzmán L, Carrillo Arriaga JG. Historia y evolución de la medicina. México D.F.: El Manual Moderno; 2009. 215 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=54436"
          },
          {
            "id": "historia-de-la-medicina-lib-4",
            "cita": "Neyra J. Apuntes para la historia de la medicina peruana. Lima: Universidad Ricardo Palma; 2005. 124 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=37133"
          },
          {
            "id": "historia-de-la-medicina-lib-5",
            "cita": "Laín Entralgo P. Historia de la medicina. Barcelona: Masson; 2004. 722 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=37437"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-6",
    "numero": 6,
    "romano": "VI",
    "etiqueta": "VI CICLO",
    "etiquetaOrdinal": "Sexto Ciclo",
    "asignaturas": [
      {
        "id": "inmunologia",
        "nombre": "Inmunología",
        "cicloNumero": 6,
        "revistas": [],
        "libros": [
          {
            "id": "inmunologia-lib-1",
            "cita": "Abbas AK, Lichtman AH, Pillai S, Henrickson SE. Cellular and molecular immunology [Internet]. 11th ed. Philadelphia: Elsevier; 2025.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230509061"
          },
          {
            "id": "inmunologia-lib-2",
            "cita": "Abbas AK, Lichtman AH, Pillai S. Inmunología celular y molecular. 10a ed. Barcelona: Elsevier; 2022.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75645"
          }
        ]
      },
      {
        "id": "radiologia-y-diagnostico-por-imagenes",
        "nombre": "Radiología y diagnóstico por imágenes",
        "cicloNumero": 6,
        "revistas": [
          {
            "id": "radiologia-y-diagnostico-por-imagenes-rev-1",
            "titulo": "The Journal of Nuclear Medicine (JNM)",
            "url": "https://jnm.snmjournals.org/"
          },
          {
            "id": "radiologia-y-diagnostico-por-imagenes-rev-2",
            "titulo": "European Journal of Radiology",
            "url": "https://www.ejradiology.com/"
          },
          {
            "id": "radiologia-y-diagnostico-por-imagenes-rev-3",
            "titulo": "Radiology",
            "url": "https://pubs.rsna.org/journal/radiology"
          }
        ],
        "libros": [
          {
            "id": "radiologia-y-diagnostico-por-imagenes-lib-1",
            "cita": "Herring W. Radiología básica: aspectos fundamentales. 3a ed. Barcelona: Elsevier; 2016. 350 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=66092"
          },
          {
            "id": "radiologia-y-diagnostico-por-imagenes-lib-2",
            "cita": "Álvarez-Pedrosa C. Diagnóstico por imagen. 3a ed. Barcelona: Marbán; 2008. 732 p. vol. 1 (tórax), vol. 2 (abdomen), vol. 3 (genitourinario), vol. 4 (musculoesquelético), vol. 5 (neurorradiología).",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=51977"
          },
          {
            "id": "radiologia-y-diagnostico-por-imagenes-lib-3",
            "cita": "Pope TL. Aunt Minnie: atlas y casos de diagnóstico por imagen. 4a ed. Barcelona: Wolters Kluwer; 2015. 669 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=69597"
          },
          {
            "id": "radiologia-y-diagnostico-por-imagenes-lib-4",
            "cita": "Chen MYM, Pope TL, Ott DJ. Radiología básica. Madrid: McGraw-Hill; 2006. 427 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=47345"
          },
          {
            "id": "radiologia-y-diagnostico-por-imagenes-lib-5",
            "cita": "Burke CT, Dixon RG, Mauro MA. Radiología de alto rendimiento. Barcelona: Elsevier; 2011. 557 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=60268"
          },
          {
            "id": "radiologia-y-diagnostico-por-imagenes-lib-6",
            "cita": "Hofer M. Radiología del tórax: atlas de aprendizaje sistemático. Buenos Aires: Médica Panamericana; 2008. 222 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=48334"
          },
          {
            "id": "radiologia-y-diagnostico-por-imagenes-lib-7",
            "cita": "Ketai LH, Lofgren R, Meholic AJ. Principios de radiología torácica. 2a ed. Buenos Aires: Médica Panamericana; 2007. 299 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=46064"
          },
          {
            "id": "radiologia-y-diagnostico-por-imagenes-lib-8",
            "cita": "Möller TB, Reif E. Resonancia magnética: manual de protocolos. 2a ed. Buenos Aires: Médica Panamericana; 2003. 213 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=36601"
          },
          {
            "id": "radiologia-y-diagnostico-por-imagenes-lib-9",
            "cita": "Rumack CM, Wilson SR, Charboneau W. Diagnóstico por ecografía. 3a ed. Madrid: Elsevier; 2005. 2079 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=38709"
          },
          {
            "id": "radiologia-y-diagnostico-por-imagenes-lib-10",
            "cita": "Kim SH. Imágenes en urología. Buenos Aires: Médica Panamericana; 2005. 981 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=38200"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-7",
    "numero": 7,
    "romano": "VII",
    "etiqueta": "VII CICLO",
    "etiquetaOrdinal": "Séptimo Ciclo",
    "asignaturas": [
      {
        "id": "medicina-interna-i",
        "nombre": "Medicina interna I",
        "cicloNumero": 7,
        "revistas": [
          {
            "id": "medicina-interna-i-rev-1",
            "titulo": "nature immunology",
            "url": "https://www.nature.com/ni/"
          }
        ],
        "libros": [
          {
            "id": "medicina-interna-i-lib-1",
            "cita": "Kasper DL. Harrison: manual de medicina. 19a ed. México D.F.: McGraw-Hill; 2017. 1212 p.",
            "subarea": "MEDICINA INTERNA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=69359"
          },
          {
            "id": "medicina-interna-i-lib-2",
            "cita": "Longo D, Fauci A, Kasper D, Hauser S, Jameson JL, Loscalzo J, Holland S, Langford C. Harrison: principios de medicina interna [Internet]. 22a ed. Ciudad de México: McGraw-Hill; 2025.",
            "subarea": "MEDICINA INTERNA",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=3553"
          },
          {
            "id": "medicina-interna-i-lib-3",
            "cita": "Wing EJ, Schiffman FJ. Cecil: principios de medicina interna. 10a ed. Barcelona: Elsevier; 2022. 1218 p.",
            "subarea": "MEDICINA INTERNA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75687"
          },
          {
            "id": "medicina-interna-i-lib-4",
            "cita": "Schiffman FJ, McGarry KA, Mylonakis E, Siegel MD. Cecil Essentials of Medicine. 11th ed. Philadelphia: Elsevier; 2026.",
            "subarea": "MEDICINA INTERNA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20240007424"
          },
          {
            "id": "medicina-interna-i-lib-5",
            "cita": "Goldman L, Schafer AI. Goldman-Cecil: tratado de medicina interna. 26a ed. Barcelona: Elsevier; 2020. 1352 p.",
            "subarea": "MEDICINA INTERNA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75737"
          },
          {
            "id": "medicina-interna-i-lib-6",
            "cita": "Goldman L, Cooney KA. Goldman-Cecil: tratado de medicina interna. 27a ed. Barcelona: Elsevier; 2025.",
            "subarea": "MEDICINA INTERNA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230523754"
          },
          {
            "id": "medicina-interna-i-lib-7",
            "cita": "Farreras V, Rozman C, Cardellach F. Farreras-Rozman: medicina interna. 19a ed. Barcelona: Elsevier; 2020. 2932 p.",
            "subarea": "MEDICINA INTERNA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75685"
          },
          {
            "id": "medicina-interna-i-lib-8",
            "cita": "Rozman C, Cardellach F. Farreras-Rozman: medicina interna. 20a ed. Barcelona: Elsevier; 2024.",
            "subarea": "MEDICINA INTERNA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20221026496"
          },
          {
            "id": "medicina-interna-i-lib-9",
            "cita": "Ancha S, Auberle C, Cash D, Harsh M, Hickman J, Kounga C. Manual Washington de Terapéutica Médica. 37a ed. Barcelona: Wolters kluwer; 2023. 1128 p.",
            "subarea": "MEDICINA INTERNA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76206"
          },
          {
            "id": "medicina-interna-i-lib-10",
            "cita": "Stephens PM, Klein J, Stephens GS. Medicina de urgencias: práctica clínica basada en evidencia. Barcelona: Wolters Kluwer; 2020. 277 p.",
            "subarea": "MEDICINA INTERNA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73218"
          },
          {
            "id": "medicina-interna-i-lib-11",
            "cita": "Swartz MH. Tratado de semiología: anamnesis y exploración física. 7a ed. Barcelona: Elsevier; 2015. 954 p.",
            "subarea": "MEDICINA INTERNA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=63087"
          },
          {
            "id": "medicina-interna-i-lib-12",
            "cita": "Sociedad Española de Reumatología. Manual SER de diagnóstico y tratamiento de las enfermedades reumáticas autoinmunes sistémicas. Barcelona: Elsevier; 2014. 465 p.",
            "subarea": "REUMATOLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=64856"
          },
          {
            "id": "medicina-interna-i-lib-13",
            "cita": "Hochberg MC, Gravallese EM, Smolen JS, Heijde D, Weinblatt M, Weisman MH. Rheumatology [Internet]. 9th ed. Philadelphia: Elsevier; 2026.",
            "subarea": "REUMATOLOGÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230509371"
          },
          {
            "id": "medicina-interna-i-lib-14",
            "cita": "Weinberger SE, Cockrill BA, Mandel J. Principles of pulmonary medicine [Internet]. 8th ed. Philadelphia: Elsevier; 2024.",
            "subarea": "NEUMOLOGÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20210011354"
          },
          {
            "id": "medicina-interna-i-lib-15",
            "cita": "Álvarez-Sala J, Casa P, Rodríguez F, Rodríguez JL, Villena V. Neumología clínica. 2a ed. Barcelona: Elsevier; 2017. 883 p.",
            "subarea": "NEUMOLOGÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20130139657",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=66081"
          },
          {
            "id": "medicina-interna-i-lib-16",
            "cita": "Johnson RJ, Floege J, Tonelli M. Comprehensive clinical nephrology [Internet]. 7th ed. Philadelphia: Elsevier; 2024.",
            "subarea": "NEFROLOGÍA",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20200017925"
          },
          {
            "id": "medicina-interna-i-lib-17",
            "cita": "Walsh PC. Campbell: urología. 8a ed. Buenos Aires: Médica Panamericana; 2004. 1618 p.",
            "subarea": "NEFROLOGÍA",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=38196"
          }
        ]
      },
      {
        "id": "patologia-clinica",
        "nombre": "Patología clínica",
        "cicloNumero": 7,
        "revistas": [],
        "libros": [
          {
            "id": "patologia-clinica-lib-1",
            "cita": "McPherson RA, Pincus MR. Henry: diagnóstico clínico y técnicas de laboratorio [Internet]. 24a ed. Barcelona: Elsevier; 2023.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20210026869"
          },
          {
            "id": "patologia-clinica-lib-2",
            "cita": "Rifai N, Chiu RWK, Young I, Burnham CD, Wittwer CT. Tietz Textbook of laboratory medicine [Internet]. 7th ed. Philadelphia: Elsevier; 2023.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20190014963"
          },
          {
            "id": "patologia-clinica-lib-3",
            "cita": "Abbas AK, Lichtman AH, Pillai S, Henrickson SE. Cellular and molecular immunology [Internet]. 11th ed. Philadelphia: Elsevier; 2025.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230509061"
          },
          {
            "id": "patologia-clinica-lib-4",
            "cita": "Aster JC, Abbas AK, Kumar V, Debnath J, Das A. Robbins, Cotran and Kumar pathologic basis of disease. 11th ed. Philadelphia: Elsevier; 2026.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230013929"
          },
          {
            "id": "patologia-clinica-lib-5",
            "cita": "Longo D, Fauci A, Kasper D, Hauser S, Jameson JL, Loscalzo J, Holland S, Langford C. Harrison: principios de medicina interna [Internet]. 22a ed. Ciudad de México: McGrawHill; 2025.",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=3553"
          },
          {
            "id": "patologia-clinica-lib-6",
            "cita": "Hoffman R, Benz EJ, Silberstein LE, Heslop HE, Weitz JI, Salama ME, Abutalib SA. Hematology: basic principles and practice [Internet]. 8th ed. Philadelphia: Elsevier; 2023.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20190000052"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-8",
    "numero": 8,
    "romano": "VIII",
    "etiqueta": "VIII CICLO",
    "etiquetaOrdinal": "Octavo Ciclo",
    "asignaturas": [
      {
        "id": "bioetica",
        "nombre": "Bioética",
        "cicloNumero": 8,
        "revistas": [],
        "libros": [
          {
            "id": "bioetica-lib-1",
            "cita": "Polaino-Lorente A. Manual de bioética general. 4a ed. Madrid: Rialp; 2000. 490 p.",
            "signatura": "QH 438.7 P75 2000"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-9",
    "numero": 9,
    "romano": "IX",
    "etiqueta": "IX CICLO",
    "etiquetaOrdinal": "Noveno Ciclo",
    "asignaturas": [
      {
        "id": "cirugia-i",
        "nombre": "Cirugía I",
        "cicloNumero": 9,
        "revistas": [
          {
            "id": "cirugia-i-rev-1",
            "titulo": "Advances in Surgery",
            "url": "https://clinicalkey.urp.elogim.com/#!/browse/journal/00653411/1-s2.0-S0065341126X20012"
          }
        ],
        "libros": [
          {
            "id": "cirugia-i-lib-1",
            "cita": "Basterra J. Otorrinolaringología y cirugía de cabeza y cuello. 3a ed. Barcelona: Elsevier; 2022. 353 p.",
            "subarea": "Otorrinolaringología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75834"
          },
          {
            "id": "cirugia-i-lib-2",
            "cita": "Til G, Arancibia DJ, Sarría PL, Carnevale C, Barberán MDT. Protocolos en Otorrinolaringología y Cirugía de Cabeza y Cuello. 2a ed. Barcelona: Elsevier; 2022. 353 p.",
            "subarea": "Otorrinolaringología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75834"
          },
          {
            "id": "cirugia-i-lib-3",
            "cita": "Suárez Nieto C, Gil-Carcedo LM, Medina JE, Algarra JM, Ortega P, Trinidad J. Tratado de otorrinolaringología y cirugía de cabeza y cuello. Buenos Aires: Médica Panamericana; 2007. 836 p.",
            "subarea": "Otorrinolaringología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=50949"
          },
          {
            "id": "cirugia-i-lib-4",
            "cita": "Egan DJ. Manual de urgencias oftalmológicas y otorrinolaringológicas. Barcelona: Wolters Kluwer; 2023. 408 p.",
            "subarea": "Oftalmología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76172"
          },
          {
            "id": "cirugia-i-lib-5",
            "cita": "Salmon JF. Kanski oftalmología clínica: un enfoque sistemático. 9a ed. Barcelona: Elsevier; 2021. 940 p.",
            "subarea": "Oftalmología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76172"
          },
          {
            "id": "cirugia-i-lib-6",
            "cita": "Chiaradía P, Pelayes D. Introducción a la Oftalmología. Buenos Aires: Médica Panamericana; 2019. 220 p.",
            "subarea": "Oftalmología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73109"
          },
          {
            "id": "cirugia-i-lib-7",
            "cita": "Gervasio KA, Peck TJ. Manual de oftalmología del Wills Eye Hospital: diagnóstico y tratamiento de la enfermedad en la consulta y en urgencias. 8a ed. Barcelona: Wolters Kluwer; 2022. 478 p.",
            "subarea": "Oftalmología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73215"
          },
          {
            "id": "cirugia-i-lib-8",
            "cita": "Rojas S, Saucedo A. Oftalmología. 2a ed. Ciudad de México: Manual Moderno; 2020. 460 p.",
            "subarea": "Oftalmología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73368"
          },
          {
            "id": "cirugia-i-lib-9",
            "cita": "Tanagho EA, McAninch JW. Urología general de Smith. 14a ed. Bogotá: Manual Moderno; 2009. 792 p.",
            "subarea": "Oftalmología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=54499"
          },
          {
            "id": "cirugia-i-lib-10",
            "cita": "McAninch JW, Lue TF. Smith y Tanagho: urología general. 19a ed. Ciudad de México: McGraw-Hill; 2020.",
            "subarea": "Oftalmología",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=3071"
          },
          {
            "id": "cirugia-i-lib-11",
            "cita": "Basulto Martínez MJ, Heinze Rodríguez A, Suárez Ibarrola R. Urología clínica. Ciudad de México: Manual Moderno; 2021. 526 p.",
            "subarea": "Oftalmología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73110"
          },
          {
            "id": "cirugia-i-lib-12",
            "cita": "Schünke M, Schulte E, Schumacher U. Prometheus: texto y atlas de anatomía. 3a ed. Buenos Aires: Médica Panamericana; 2014. 478 p.",
            "subarea": "Oftalmología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73113"
          },
          {
            "id": "cirugia-i-lib-13",
            "cita": "Brunicardi FC, Andersen DK, Billiar TR, Dunn DL, Kao LS, Hunter JG, Matthews JB, Pollock RE. Schwartz: principios de cirugía. 11a ed. Ciudad de México: McGraw-Hill; 2019.",
            "subarea": "Técnica operatoria y Anestesiología, y Cirugía general",
            "electronicoUrl": "https://accessmedicina.urp.elogim.com/book.aspx?bookid=2958"
          },
          {
            "id": "cirugia-i-lib-14",
            "cita": "Jarrell BE, Kavic SM, Strauch ED. NMS cirugía: casos clínicos. 3a ed. Barcelona: Wolters Kluwer; 2022. 488 p.",
            "subarea": "Técnica operatoria y Anestesiología, y Cirugía general",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76217"
          },
          {
            "id": "cirugia-i-lib-15",
            "cita": "Pino RM, Bittner EA, Chitilian HV, Levine WC, Vassallo SA. Manual de procedimiento de anestesia clínica del Massachusetts General Hospital. 10a ed. Barcelona: Wolters Kluwer; 2022.",
            "subarea": "Técnica operatoria y Anestesiología, y Cirugía general",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76208"
          },
          {
            "id": "cirugia-i-lib-16",
            "cita": "Klingensmith ME, Wise PE. Manual Washington de Cirugía. 8a ed. Barcelona: Wolters Kluwer; 2021. 956 p.",
            "subarea": "Técnica operatoria y Anestesiología, y Cirugía general",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73221"
          },
          {
            "id": "cirugia-i-lib-17",
            "cita": "Townsend CM, Beauchamp RD, Evers BM, Mattox KL. Sabiston: tratado de cirugía. 21a ed. Barcelona: Elsevier; 2017. 2147 p.",
            "subarea": "Técnica operatoria y Anestesiología, y Cirugía general",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20210013146",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75508"
          },
          {
            "id": "cirugia-i-lib-18",
            "cita": "Jarrell BE, Kavic SM, Strauch ED. NMS Cirugía. 7a ed. Barcelona: Wolters Kluwer; 2022. 678 p.",
            "subarea": "Técnica operatoria y Anestesiología, y Cirugía general",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76176"
          },
          {
            "id": "cirugia-i-lib-19",
            "cita": "Azar FM, Beaty JH, Daugherty K. Campbell: cirugía ortopédica. 14a ed. Barcelona: Elsevier; 2023.",
            "subarea": "Traumatología",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20211010422"
          },
          {
            "id": "cirugia-i-lib-20",
            "cita": "Gómez Barrena E, Cordero Ampuero J. Traumatología y ortopedia: generalidades. Barcelona: Elsevier; 2019. 566 p.",
            "subarea": "Traumatología",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20160036720",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73072"
          },
          {
            "id": "cirugia-i-lib-21",
            "cita": "Holgado Fernández M. Manual básico de urgencias en traumatología. Barcelona: Elsevier; 2022. 181 p.",
            "subarea": "Traumatología",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20200038442",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75759"
          },
          {
            "id": "cirugia-i-lib-22",
            "cita": "Egol KA, Koval KJ, Zuckerman JD. Manual de fracturas. 6a ed. Barcelona: Wolters Kluwer; 2020. 801 p.",
            "subarea": "Traumatología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73216"
          },
          {
            "id": "cirugia-i-lib-23",
            "cita": "Suk M, Horwtz DS. Hoppenfeld: tratamiento y rehabilitación de fracturas. 2a ed. Barcelona: Elsevier; 2022. 261 p.",
            "subarea": "Traumatología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73206"
          },
          {
            "id": "cirugia-i-lib-24",
            "cita": "Greenspan A. Radiología de huesos y articulaciones. 4a ed. Madrid: Marbán; 2006. 978 p.",
            "subarea": "Traumatología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=45920"
          },
          {
            "id": "cirugia-i-lib-25",
            "cita": "Hamill J, Knutzen KM, Derrick TR. Biomecánica: bases del movimiento humano. 5a ed. Barcelona: Wolters Kluwer; 2022. 569 p.",
            "subarea": "Traumatología",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73231"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-10",
    "numero": 10,
    "romano": "X",
    "etiqueta": "X CICLO",
    "etiquetaOrdinal": "Décimo Ciclo",
    "asignaturas": [
      {
        "id": "cirugia-ii",
        "nombre": "Cirugía II",
        "cicloNumero": 10,
        "revistas": [],
        "libros": [
          {
            "id": "cirugia-ii-lib-1",
            "cita": "Basterra J. Otorrinolaringología y cirugía de cabeza y cuello: manual ilustrado. 3a ed. Barcelona: Elsevier; 2022. 353 p.",
            "subarea": "Cirugía de cabeza y cuello",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20200029804",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75834"
          },
          {
            "id": "cirugia-ii-lib-2",
            "cita": "Cabrera Guevara FM, Huapaya García DW, Saavedra Sobrados PJ, Tara Britto S, Tejada Pérez VE, et al. Consenso peruano de nódulo tiroideo y cáncer de tiroides. Lima: Colegio Médico del Perú; 2023. 211 p.",
            "subarea": "Cirugía de cabeza y cuello",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76647"
          },
          {
            "id": "cirugia-ii-lib-3",
            "cita": "Peter SD, Snyder CL. Holcomb and Ashcraft's pediatric surgery. 8th ed. Philadelphia: Elsevier; 2026.",
            "subarea": "Cirugía pediátrica",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20220029366"
          },
          {
            "id": "cirugia-ii-lib-4",
            "cita": "Sellke FW, J del Nido P, Swanson SJ. Sabiston and Spencer surgery of the chest. 10th ed. Philadelphia: Elsevier; 2024.",
            "subarea": "Cirugía de tórax y cardiovascular",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20191027301"
          },
          {
            "id": "cirugia-ii-lib-5",
            "cita": "Ferguson MK. Thoracic surgery atlas. 2nd ed. Philadelphia: Elsevier; 2024.",
            "subarea": "Cirugía de tórax y cardiovascular",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C2014004498X"
          }
        ]
      },
      {
        "id": "terapeutica-medica",
        "nombre": "Terapéutica médica",
        "cicloNumero": 10,
        "revistas": [],
        "libros": [
          {
            "id": "terapeutica-medica-lib-1",
            "cita": "Whalen K, Lerchenfeldt S, Giordano C. Lippincott Illustrated Reviews: pharmacology. 8a ed. Barcelona: Wolters Kluwer; 2023. 746 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76111"
          },
          {
            "id": "terapeutica-medica-lib-2",
            "cita": "Bhatt DL. Opie's cardiovascular drugs: A companion to Braunwald's heart disease. 9th ed. Philadelphia: Elsevier; 2021.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20160024968"
          },
          {
            "id": "terapeutica-medica-lib-3",
            "cita": "Golan DE, Armstrong EJ, Armstrong AW. Principios de farmacología: bases fisiopatológicas del tratamiento farmacológico. 4a ed. Barcelona: Wolters Kluwer; 2017. 1020 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=69541"
          }
        ]
      },
      {
        "id": "taller-de-elaboracion-de-tesis",
        "nombre": "Taller de elaboración de tesis",
        "cicloNumero": 10,
        "revistas": [],
        "libros": [
          {
            "id": "taller-de-elaboracion-de-tesis-lib-1",
            "cita": "Duque RE. Ética biomédica: aspectos sociales de la biomedicina. Pamplona: Universidad de Navarra; 2019. 352 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73075"
          },
          {
            "id": "taller-de-elaboracion-de-tesis-lib-2",
            "cita": "Fletcher GS. Epidemiología clínica. 6a ed. Barcelona: Wolters Kluwer; 2020. 274 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73174"
          },
          {
            "id": "taller-de-elaboracion-de-tesis-lib-3",
            "cita": "Alvarez F, Alvarez A. Epidemiologia general y clinica. Bogotá: Ecoe Ediciones; 2009. 380 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=51681"
          },
          {
            "id": "taller-de-elaboracion-de-tesis-lib-4",
            "cita": "Villa A, Moreno L, García GS. Epidemiología y estadística en salud pública. México D.F.: McGraw-Hill; 2012. 334 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=59553"
          },
          {
            "id": "taller-de-elaboracion-de-tesis-lib-5",
            "cita": "Shoemaker RG, Delgado MF. Fundamentos de epidemiología. Colombia: Universidad del Cauca; 2019. 204 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73081"
          }
        ]
      },
      {
        "id": "semiologia-psiquiatrica-y-psiquiatria",
        "nombre": "Semiología psiquiátrica y psiquiatría",
        "cicloNumero": 10,
        "revistas": [
          {
            "id": "semiologia-psiquiatrica-y-psiquiatria-rev-1",
            "titulo": "General Hospital Psychiatry",
            "url": "https://clinicalkey.urp.elogim.com/#!/browse/journal/01638343/1-s2.0-S0163834326X20047"
          },
          {
            "id": "semiologia-psiquiatrica-y-psiquiatria-rev-2",
            "titulo": "Anales de Salud Mental",
            "url": "https://openjournal.insm.gob.pe/revistasm/asm"
          }
        ],
        "libros": [
          {
            "id": "semiologia-psiquiatrica-y-psiquiatria-lib-1",
            "cita": "Vallejo J, Bulbena A, Menchón JM. Introducción a la psicopatología y la psiquiatría. 7 ed. Barcelona: Elsevier; 2011. 648 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=54549"
          },
          {
            "id": "semiologia-psiquiatrica-y-psiquiatria-lib-2",
            "cita": "Moore DP, Jefferson JW. Manual de psiquiatría médica. 2a ed. Madrid: Elsevier; 2005. 544 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=54549"
          },
          {
            "id": "semiologia-psiquiatrica-y-psiquiatria-lib-3",
            "cita": "Alarcón RD, Mazzotti G, Nicolini H. Psiquiatría. 2 ed. Washington D.C.: Organización Panamericana de la Salud; 2005. 1097 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=43317"
          },
          {
            "id": "semiologia-psiquiatrica-y-psiquiatria-lib-4",
            "cita": "López S, Goretti S, López I, Martínez AD, Soto M. Manual de urgencias psiquiátricas. 3a ed. Buenos Aires: Médica Panamericana; 2023. 813 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75755"
          },
          {
            "id": "semiologia-psiquiatrica-y-psiquiatria-lib-5",
            "cita": "Boland R, Verduin ML. Kaplan y Sadock: sinopsis de psiquiatría. 12 ed. Barcelona: Wolters Kluwer; 2022. 1182 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73208"
          }
        ]
      },
      {
        "id": "medicina-fisica-y-rehabilitacion",
        "nombre": "Medicina física y rehabilitación",
        "cicloNumero": 10,
        "revistas": [
          {
            "id": "medicina-fisica-y-rehabilitacion-rev-1",
            "titulo": "Journal of Cardiopulmonary Rehabilitation and Prevention",
            "url": "https://www.ovid.com/jnls/jcrjournal"
          },
          {
            "id": "medicina-fisica-y-rehabilitacion-rev-2",
            "titulo": "Journal of Physical Therapy Science",
            "url": "https://jpts.spts.jpn.com/"
          },
          {
            "id": "medicina-fisica-y-rehabilitacion-rev-3",
            "titulo": "Journal of Back and Musculoskeletal Rehabilitation",
            "url": "https://journals.sagepub.com/home/bmr"
          },
          {
            "id": "medicina-fisica-y-rehabilitacion-rev-4",
            "titulo": "The Physician and Sportsmedicine",
            "url": "https://www.tandfonline.com/journals/ipsm20"
          }
        ],
        "libros": [
          {
            "id": "medicina-fisica-y-rehabilitacion-lib-1",
            "cita": "Cifu DX. Braddom: medicina física y rehabilitación. 6a ed. Barcelona: Elsevier; 2021. 1161 p.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20200045238",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75739"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-11",
    "numero": 11,
    "romano": "XI",
    "etiqueta": "XI CICLO",
    "etiquetaOrdinal": "Undécimo Ciclo",
    "asignaturas": [
      {
        "id": "medicina-legal",
        "nombre": "Medicina legal",
        "cicloNumero": 11,
        "revistas": [],
        "libros": [
          {
            "id": "medicina-legal-lib-1",
            "cita": "Menéndez de Lucas JA. Manual de medicina legal y forense para estudiantes de Medicina. 2a ed. Barcelona: Elsevier; 2020. 416 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75828"
          }
        ]
      },
      {
        "id": "ginecologia-y-obstetricia",
        "nombre": "Ginecología y obstetricia",
        "cicloNumero": 11,
        "revistas": [],
        "libros": [
          {
            "id": "ginecologia-y-obstetricia-lib-1",
            "cita": "Chou B, Bienstock JL, Satin AJ. Manual Johns Hopkins de Ginecología y Obstetricia. 6a ed. Barcelona: Wolters Kluwer; 2021. 831 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73222"
          },
          {
            "id": "ginecologia-y-obstetricia-lib-2",
            "cita": "Cunningham FG, Leveno KJ, Bloom SL, Spong CY, Dashe JS, Hoffman BL, Casey BM, Sheffield JS. Williams Obstetricia. 24a ed. México D.F.: McGraw-Hill; 2015. 1356 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=66079"
          },
          {
            "id": "ginecologia-y-obstetricia-lib-3",
            "cita": "Berek JS. Berek y Novak: ginecología. 15a ed. Barcelona: Wolters Kluwer; 2013. 1539 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=60229"
          },
          {
            "id": "ginecologia-y-obstetricia-lib-4",
            "cita": "Hacker NF, Gambone JC, Hobel CJ. Hacker & Moore's essentials of obstetrics and gynecology. 6th ed. Philadelphia: Elsevier; 2016.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20120069153"
          },
          {
            "id": "ginecologia-y-obstetricia-lib-5",
            "cita": "Bajo Arenas JM. Ecografía en ginecología y reproducción. Madrid: Marban; 2003. 337 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=30314"
          },
          {
            "id": "ginecologia-y-obstetricia-lib-6",
            "cita": "Matorras R, Remohí J, Serra V, Herruzo A. Casos clínicos de ginecología y obstetricia. Buenos Aires: Médica Panamericana; 2012. 565 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=60226"
          },
          {
            "id": "ginecologia-y-obstetricia-lib-7",
            "cita": "Hurt KJ. Ginecología y obstetricia de bolsillo. 2a ed. Barcelona: Wolters Kluwer; 2019. 338 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73083"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-12",
    "numero": 12,
    "romano": "XII",
    "etiqueta": "XII CICLO",
    "etiquetaOrdinal": "Duodécimo Ciclo",
    "asignaturas": [
      {
        "id": "pediatria",
        "nombre": "Pediatría",
        "cicloNumero": 12,
        "revistas": [],
        "libros": [
          {
            "id": "pediatria-lib-1",
            "cita": "Kliegman RM, Geme III JW, Blum N, Shah SS, Tasker RC. Nelson: tratado de pediatría. 21a ed. Barcelona: Elsevier; 2020. 1900 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75683"
          },
          {
            "id": "pediatria-lib-2",
            "cita": "Kliegman RM, Geme III JW, Blum N, Shah SS, Tasker RC, Wilson KM, Mack Cl. Nelson: tratado de pediatría. 22a ed. Barcelona: Elsevier; 2025.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20240019108"
          },
          {
            "id": "pediatria-lib-3",
            "cita": "Boardman JP, Groves AM, Ramasethu J. Avery y MacDonald neonatología: fisiopatología y tratamiento del recién nacido. 8a ed. Barcelona: Wolters Kluwer; 2022. 991 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76131"
          },
          {
            "id": "pediatria-lib-4",
            "cita": "Marcdante KJ, Kliegman RM. Nelson: pediatría esencial. 8a ed. Barcelona: Elsevier; 2019. 832 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73062"
          },
          {
            "id": "pediatria-lib-5",
            "cita": "Schuh AM, Kliegman RM, Ryan KS, Yale SC, Mitchell ML. Nelson essentials of pediatrics. 10th ed. Philadelphia: Elsevier; 2026.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20240000732"
          },
          {
            "id": "pediatria-lib-6",
            "cita": "Paris E, Sánchez I, Beltramino D, Copto A. Meneghello: pediatría. 6a ed. Buenos Aires: Médica Panamericana; 2014. 2830 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=66085"
          },
          {
            "id": "pediatria-lib-7",
            "cita": "Anderson CC, Kapoor S, Mark TE. Manual Harriet Lane de pediatría. 23th ed. Barcelona: Elsevier; 2024.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20230517744"
          },
          {
            "id": "pediatria-lib-8",
            "cita": "Polin R, Ditmar MF. Pediatría: secretos. 7a ed. Barcelona: Elsevier; 2022. 669 p.",
            "electronicoUrl": "https://clinicalkey.urp.elogim.com/#!/browse/book/3-s2.0-C20170006481",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=75761"
          },
          {
            "id": "pediatria-lib-9",
            "cita": "Eichenwald EC, Hansen AR, Martin CR, Stark AR. Cloherty y Stark: manual de Neonatología. 9a ed. Barcelona: Wolters Kluwer; 2022. 1158 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76207"
          }
        ]
      }
    ]
  },
  {
    "id": "ciclo-13",
    "numero": 13,
    "romano": "XIII",
    "etiqueta": "XIII CICLO",
    "etiquetaOrdinal": "Decimotercer Ciclo",
    "asignaturas": [
      {
        "id": "trabajo-de-investigacion",
        "nombre": "Trabajo de investigación",
        "cicloNumero": 13,
        "revistas": [],
        "libros": [
          {
            "id": "trabajo-de-investigacion-lib-1",
            "cita": "Browner WS, Newman TB, Cummings SR, Grady DG, Huang AJ, Kanaya AM, Pletcher MJ. Diseño de investigaciones clínicas. 5a ed. Barcelona: Elsevier; 2022. 451 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=76174"
          },
          {
            "id": "trabajo-de-investigacion-lib-2",
            "cita": "Wayne WD. Bioestadística: base para el análisis de las ciencias de la salud. 4a ed. México D.F.: Limusa Wiley; 2013. 928 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=59497"
          },
          {
            "id": "trabajo-de-investigacion-lib-3",
            "cita": "Shoemaker RG, Delgado M. Fundamentos de epidemiología. Popayán, Colombia: Editorial Universidad del Cauca; 2019. 204 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73081"
          },
          {
            "id": "trabajo-de-investigacion-lib-4",
            "cita": "Villa Romero A. Epidemiología y estadística en salud pública. México D.F.: McGraw-Hill; 2012. 334 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=59553"
          },
          {
            "id": "trabajo-de-investigacion-lib-5",
            "cita": "Álvarez F, Álvarez A. Epidemiología general y clínica. Bogotá: Ecoe ediciones; 2009. 380 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=51681"
          },
          {
            "id": "trabajo-de-investigacion-lib-6",
            "cita": "Duque RE. Ética biomédica: aspectos sociales de la biomedicina. Pamplona: Ediciones Universidad de Navarra; 2019. 352 p.",
            "bibliotecaUrl": "https://biblioteca.urp.edu.pe/abnopac/abnetcl.exe?TITN=73075"
          }
        ]
      }
    ]
  }
];
