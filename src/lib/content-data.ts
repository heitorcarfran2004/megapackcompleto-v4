









export type Video = {
  id: string;
  url: string;
  thumbnail: string;
};

export type HQ = {
  id: string;
  title: string;
  pages: string[];
};

export type Filminho = {
  title: string;
  slug: string;
  cover: string;
  videos: Video[];
};

export type Historia = {
  title: string;
  slug: string;
  cover: string;
  hqs: HQ[];
};

export const filminhos: Filminho[] = [
  {
    title: 'Os Sacanas (Filminho)',
    slug: 'os-sacanas',
    cover: 'https://i.imgur.com/3JjuzPt.png',
    videos: [
      { id: '1', url: 'https://arquivos.megapack.website/videos/previews/sacanas1.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '2', url: 'https://arquivos.megapack.website/videos/previews/sacanas2.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '3', url: 'https://arquivos.megapack.website/videos/previews/sacanas3.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '4', url: 'https://arquivos.megapack.website/videos/previews/sacanas4.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '5', url: 'https://arquivos.megapack.website/videos/previews/sacanas5.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '6', url: 'https://arquivos.megapack.website/videos/previews/sacanas6.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '7', url: 'https://arquivos.megapack.website/videos/previews/sacanas7.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '8', url: 'https://arquivos.megapack.website/videos/previews/sacanas8.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '9', url: 'https://arquivos.megapack.website/videos/previews/sacanas9.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '10', url: 'https://arquivos.megapack.website/videos/previews/sacanas10.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '11', url: 'https://arquivos.megapack.website/videos/previews/sacanas11.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '12', url: 'https://arquivos.megapack.website/videos/previews/sacanas12.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '13', url: 'https://arquivos.megapack.website/videos/previews/sacanas13.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '14', url: 'https://arquivos.megapack.website/videos/previews/sacanas14.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '15', url: 'https://arquivos.megapack.website/videos/previews/sacanas15.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '16', url: 'https://arquivos.megapack.website/videos/previews/sacanas16.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '17', url: 'https://arquivos.megapack.website/videos/previews/sacanas17.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '18', url: 'https://arquivos.megapack.website/videos/previews/sacanas18.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '19', url: 'https://arquivos.megapack.website/videos/previews/sacanas19.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '20', url: 'https://arquivos.megapack.website/videos/previews/sacanas20.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '21', url: 'https://arquivos.megapack.website/videos/previews/sacanas21.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '22', url: 'https://arquivos.megapack.website/videos/previews/sacanas22.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '23', url: 'https://arquivos.megapack.website/videos/previews/sacanas23.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '24', url: 'https://arquivos.megapack.website/videos/previews/sacanas24.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '25', url: 'https://arquivos.megapack.website/videos/previews/sacanas25.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '26', url: 'https://arquivos.megapack.website/videos/previews/sacanas26.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '27', url: 'https://arquivos.megapack.website/videos/previews/sacanas27.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '28', url: 'https://arquivos.megapack.website/videos/previews/sacanas28.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '29', url: 'https://arquivos.megapack.website/videos/previews/sacanas29.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '30', url: 'https://arquivos.megapack.website/videos/previews/sacanas30.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
      { id: '31', url: 'https://arquivos.megapack.website/videos/previews/sacanas31.mp4', thumbnail: 'https://i.imgur.com/deNVrXl.jpeg' },
    ],
  },
  {
    title: 'Os Caipiras (Filminho)',
    slug: 'os-caipiras',
    cover: 'https://i.imgur.com/VBKpWAz.png',
    videos: [
      { id: '1', url: 'https://arquivos.megapack.website/videos/previews/caipiras1.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '2', url: 'https://arquivos.megapack.website/videos/previews/caipiras2.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '3', url: 'https://arquivos.megapack.website/videos/previews/caipiras3.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '4', url: 'https://arquivos.megapack.website/videos/previews/caipiras4.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '5', url: 'https://arquivos.megapack.website/videos/previews/caipiras5.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '6', url: 'https://arquivos.megapack.website/videos/previews/caipiras6.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '7', url: 'https://arquivos.megapack.website/videos/previews/caipiras7.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '8', url: 'https://arquivos.megapack.website/videos/previews/caipiras8.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '9', url: 'https://arquivos.megapack.website/videos/previews/caipiras9.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
      { id: '10', url: 'https://arquivos.megapack.website/videos/previews/caipiras10.mp4', thumbnail: 'https://i.imgur.com/KpuxgMD.jpeg' },
    ],
  },
  {
    title: 'Tias, Primas e Cia (Filminho)',
    slug: 'tias-primas-cia',
    cover: 'https://i.imgur.com/BxC1DYh.png',
    videos: [
        { id: '1', url: 'https://arquivos.megapack.website/videos/previews/tias1.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '2', url: 'https://arquivos.megapack.website/videos/previews/tias2.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '3', url: 'https://arquivos.megapack.website/videos/previews/tias3.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '4', url: 'https://arquivos.megapack.website/videos/previews/tias4.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '5', url: 'https://arquivos.megapack.website/videos/previews/tias5.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '6', url: 'https://arquivos.megapack.website/videos/previews/tias6.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '7', url: 'https://arquivos.megapack.website/videos/previews/tias7.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '8', url: 'https://arquivos.megapack.website/videos/previews/tias8.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '9', url: 'https://arquivos.megapack.website/videos/previews/tias9.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '10', url: 'https://arquivos.megapack.website/videos/previews/tias10.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '11', url: 'https://arquivos.megapack.website/videos/previews/tias11.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '12', url: 'https://arquivos.megapack.website/videos/previews/tias12.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '13', url: 'https://arquivos.megapack.website/videos/previews/tias13.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '14', url: 'https://arquivos.megapack.website/videos/previews/tias14.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '15', url: 'https://arquivos.megapack.website/videos/previews/tias15.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '16', url: 'https://arquivos.megapack.website/videos/previews/tias16.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '17', url: 'https://arquivos.megapack.website/videos/previews/tias17.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '18', url: 'https://arquivos.megapack.website/videos/previews/tias18.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '19', url: 'https://arquivos.megapack.website/videos/previews/tias19.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '20', url: 'https://arquivos.megapack.website/videos/previews/tias20.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '21', url: 'https://arquivos.megapack.website/videos/previews/tias21.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '22', url: 'https://arquivos.megapack.website/videos/previews/tias22.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '23', url: 'https://arquivos.megapack.website/videos/previews/tias23.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '24', url: 'https://arquivos.megapack.website/videos/previews/tias24.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '25', url: 'https://arquivos.megapack.website/videos/previews/tias25.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '26', url: 'https://arquivos.megapack.website/videos/previews/tias26.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '27', url: 'https://arquivos.megapack.website/videos/previews/tias27.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '28', url: 'https://arquivos.megapack.website/videos/previews/tias28.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '29', url: 'https://arquivos.megapack.website/videos/previews/tias29.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '30', url: 'https://arquivos.megapack.website/videos/previews/tias30.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
        { id: '31', url: 'https://arquivos.megapack.website/videos/previews/tias31.mp4', thumbnail: 'https://i.imgur.com/XqeRviO.jpeg' },
    ],
  },
  {
    title: 'O Nerd Comedor (Filminho)',
    slug: 'o-nerd-comedor',
    cover: 'https://i.imgur.com/9cuy0hX.png',
    videos: [
      { id: '1', url: 'https://arquivos.megapack.website/videos/previews/nerd1.mp4', thumbnail: 'https://i.imgur.com/q7Qf6VE.jpeg' },
      { id: '2', url: 'https://arquivos.megapack.website/videos/previews/nerd2.mp4', thumbnail: 'https://i.imgur.com/q7Qf6VE.jpeg' },
      { id: '3', url: 'https://arquivos.megapack.website/videos/previews/nerd3.mp4', thumbnail: 'https://i.imgur.com/q7Qf6VE.jpeg' },
      { id: '4', url: 'https://arquivos.megapack.website/videos/previews/nerd4.mp4', thumbnail: 'https://i.imgur.com/q7Qf6VE.jpeg' },
    ],
  },
];

export const historias: Historia[] = [
  {
    title: 'Família Sacana',
    slug: 'familia-sacana',
    cover: 'https://i.imgur.com/jzwoo4G.png',
    hqs: Array.from({ length: 71 }, (_, i) => i + 1).map(hqNum => {
        const hqId = `hq${String(hqNum).padStart(2, '0')}`;
        const pageCount = getPageCount('familia-sacana', hqId);
        return {
            id: hqId,
            title: `HQ ${String(hqNum).padStart(2, '0')}`,
            pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
                const pageId = String(pageNum).padStart(2, '0');
                if (pageIndex === 0) return `https://arquivos.megapack.website/historias/sacanas/${hqId}-${pageId}capa.jpg`;
                return `https://arquivos.megapack.website/historias/sacanas/${hqId}-${pageId}.jpg`;
            })
        }
    })
  },
  {
    title: 'Simptoons',
    slug: 'simptoons',
    cover: 'https://i.imgur.com/GFGeLs6.png',
    hqs: Array.from({ length: 49 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('simptoons', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/Simptoons/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/Simptoons/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Casa da Mãe Joana',
    slug: 'casa-da-mae-joana',
    cover: 'https://i.imgur.com/dccoTHR.png',
    hqs: Array.from({ length: 24 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('casa-da-mae-joana', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/joana/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/joana/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Tribo Jurássica',
    slug: 'tribo-jurassica',
    cover: 'https://i.imgur.com/9iY2pYR.png',
    hqs: Array.from({ length: 10 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('tribo-jurassica', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/jurassica/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/jurassica/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Os Caipiras (HQs)',
    slug: 'os-caipiras-hqs',
    cover: 'https://i.imgur.com/wsFb9aY.png',
    hqs: Array.from({ length: 20 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('os-caipiras-hqs', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/caipiras/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/caipiras/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Os Favelas',
    slug: 'os-favelas',
    cover: 'https://i.imgur.com/H3fC7yW.png',
    hqs: Array.from({ length: 9 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('os-favelas', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/favela/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/favela/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Mansão Riqueza',
    slug: 'mansao-riqueza',
    cover: 'https://i.imgur.com/y0NP1PO.png',
    hqs: Array.from({ length: 9 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('mansao-riqueza', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/riqueza/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/riqueza/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Donas de Casa Voluptuosas',
    slug: 'donas-de-casa-voluptuosas',
    cover: 'https://i.imgur.com/Hym8Nph.png',
    hqs: Array.from({ length: 5 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('donas-de-casa-voluptuosas', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/donas/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/donas/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Um casal nada convencional',
    slug: 'um-casal-nada-convencional',
    cover: 'https://i.imgur.com/1MUfJLJ.png',
    hqs: Array.from({ length: 5 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('um-casal-nada-convencional', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/casal/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/casal/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Os Velhos da Praça',
    slug: 'os-velhos-da-praca',
    cover: 'https://i.imgur.com/L8RjAWS.png',
    hqs: Array.from({ length: 6 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('os-velhos-da-praca', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/velhos/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/velhos/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Galera da Facul',
    slug: 'galera-da-facul',
    cover: 'https://i.imgur.com/YWyhDBc.png',
    hqs: Array.from({ length: 8 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('galera-da-facul', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/facul/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/facul/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'Os Surubas',
    slug: 'os-surubas',
    cover: 'https://i.imgur.com/ljIAINy.png',
    hqs: Array.from({ length: 16 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('os-surubas', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/surub/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/surub/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
  {
    title: 'O Nerd Comedor',
    slug: 'o-nerd-comedor',
    cover: 'https://i.imgur.com/Q6Z8afr.png',
    hqs: Array.from({ length: 18 }, (_, i) => i + 1).map(hqNum => {
      const hqId = `hq${String(hqNum).padStart(2, '0')}`;
      const pageCount = getPageCount('o-nerd-comedor', hqId);
      return {
          id: hqId,
          title: `HQ ${String(hqNum).padStart(2, '0')}`,
          pages: Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum, pageIndex) => {
              const pageId = String(pageNum).padStart(2, '0');
              if (pageIndex === 0) return `https://arquivos.megapack.website/historias/nerd/${hqId}-${pageId}capa.jpg`;
              return `https://arquivos.megapack.website/historias/nerd/${hqId}-${pageId}.jpg`;
          })
      }
    })
  },
];

// Helper function to get page counts, since they are not consistent.
// This is a simplified stand-in. In a real app, this would come from a database.
function getPageCount(slug: string, hqId: string): number {
    const pageCounts: Record<string, Record<string, number>> = {
        'familia-sacana': { 'hq01': 11, 'hq02': 15, 'hq03': 9, 'hq04': 8, 'hq05': 12, 'hq06': 9, 'hq07': 12, 'hq08': 12, 'hq09': 11, 'hq10': 12, 'hq11': 13, 'hq12': 16, 'hq13': 12, 'hq14': 13, 'hq15': 11, 'hq16': 14, 'hq17': 15, 'hq18': 12, 'hq19': 12, 'hq20': 15, 'hq21': 13, 'hq22': 5, 'hq23': 14, 'hq24': 8, 'hq25': 13, 'hq26': 13, 'hq27': 12, 'hq28': 15, 'hq29': 14, 'hq30': 14, 'hq31': 11, 'hq32': 14, 'hq33': 11, 'hq34': 11, 'hq35': 13, 'hq36': 14, 'hq37': 13, 'hq38': 11, 'hq39': 13, 'hq40': 12, 'hq41': 12, 'hq42': 10, 'hq43': 13, 'hq44': 13, 'hq45': 12, 'hq46': 12, 'hq47': 15, 'hq48': 13, 'hq49': 15, 'hq50': 11, 'hq51': 13, 'hq52': 11, 'hq53': 12, 'hq54': 12, 'hq55': 11, 'hq56': 11, 'hq57': 10, 'hq58': 11, 'hq59': 10, 'hq60': 7, 'hq61': 11, 'hq62': 11, 'hq63': 14, 'hq64': 12, 'hq65': 13, 'hq66': 13, 'hq67': 13, 'hq68': 13, 'hq69': 14, 'hq70': 12, 'hq71': 13 },
        'simptoons': { 'hq01': 12, 'hq02': 15, 'hq03': 16, 'hq04': 12, 'hq05': 12, 'hq06': 11, 'hq07': 28, 'hq08': 14, 'hq09': 16, 'hq10': 14, 'hq11': 11, 'hq12': 11, 'hq13': 10, 'hq14': 11, 'hq15': 12, 'hq16': 13, 'hq17': 14, 'hq18': 15, 'hq19': 13, 'hq20': 12, 'hq21': 11, 'hq22': 11, 'hq23': 12, 'hq24': 13, 'hq25': 13, 'hq26': 11, 'hq27': 13, 'hq28': 11, 'hq29': 13, 'hq30': 11, 'hq31': 12, 'hq32': 13, 'hq33': 12, 'hq34': 12, 'hq35': 11, 'hq36': 11, 'hq37': 12, 'hq38': 12, 'hq39': 12, 'hq40': 13, 'hq41': 13, 'hq42': 13, 'hq43': 13, 'hq44': 13, 'hq45': 13, 'hq46': 13, 'hq47': 13, 'hq48': 13, 'hq49': 13 },
        'casa-da-mae-joana': { 'hq01': 12, 'hq02': 11, 'hq03': 13, 'hq04': 13, 'hq05': 12, 'hq06': 12, 'hq07': 12, 'hq08': 11, 'hq09': 11, 'hq10': 12, 'hq11': 12, 'hq12': 12, 'hq13': 11, 'hq14': 11, 'hq15': 12, 'hq16': 12, 'hq17': 12, 'hq18': 13, 'hq19': 12, 'hq20': 13, 'hq21': 12, 'hq22': 12, 'hq23': 12, 'hq24': 12 },
        'tribo-jurassica': { 'hq01': 13, 'hq02': 13, 'hq03': 13, 'hq04': 12, 'hq05': 12, 'hq06': 12, 'hq07': 12, 'hq08': 12, 'hq09': 12, 'hq10': 12 },
        'os-caipiras-hqs': { 'hq01': 13, 'hq02': 11, 'hq03': 13, 'hq04': 11, 'hq05': 10, 'hq06': 13, 'hq07': 10, 'hq08': 13, 'hq09': 13, 'hq10': 13, 'hq11': 12, 'hq12': 13, 'hq13': 13, 'hq14': 13, 'hq15': 13, 'hq16': 13, 'hq17': 13, 'hq18': 13, 'hq19': 13, 'hq20': 13 },
        'os-favelas': { 'hq01': 12, 'hq02': 11, 'hq03': 11, 'hq04': 12, 'hq05': 12, 'hq06': 12, 'hq07': 12, 'hq08': 12, 'hq09': 12 },
        'mansao-riqueza': { 'hq01': 12, 'hq02': 11, 'hq03': 11, 'hq04': 11, 'hq05': 11, 'hq06': 11, 'hq07': 11, 'hq08': 11, 'hq09': 11 },
        'donas-de-casa-voluptuosas': { 'hq01': 12, 'hq02': 11, 'hq03': 11, 'hq04': 11, 'hq05': 11 },
        'um-casal-nada-convencional': { 'hq01': 12, 'hq02': 11, 'hq03': 11, 'hq04': 11, 'hq05': 11 },
        'os-velhos-da-praca': { 'hq01': 12, 'hq02': 11, 'hq03': 11, 'hq04': 11, 'hq05': 11, 'hq06': 11 },
        'galera-da-facul': { 'hq01': 12, 'hq02': 11, 'hq03': 11, 'hq04': 11, 'hq05': 11, 'hq06': 11, 'hq07': 11, 'hq08': 11 },
        'os-surubas': { 'hq01': 12, 'hq02': 11, 'hq03': 11, 'hq04': 11, 'hq05': 11, 'hq06': 11, 'hq07': 11, 'hq08': 11, 'hq09': 11, 'hq10': 11, 'hq11': 11, 'hq12': 11, 'hq13': 11, 'hq14': 11, 'hq15': 11, 'hq16': 11 },
        'o-nerd-comedor': { 'hq01': 12, 'hq02': 11, 'hq03': 11, 'hq04': 11, 'hq05': 11, 'hq06': 11, 'hq07': 11, 'hq08': 11, 'hq09': 11, 'hq10': 11, 'hq11': 11, 'hq12': 11, 'hq13': 11, 'hq14': 11, 'hq15': 11, 'hq16': 11, 'hq17': 11, 'hq18': 11 },
    };
    return pageCounts[slug]?.[hqId] || 0;
}
