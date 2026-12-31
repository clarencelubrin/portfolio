import { useEffect, useState } from 'react'
import { Folder } from './components/folder'
import { Note, NoteHeader, NoteItem, NoteLink } from './components/note'

import amis1 from './assets/amis-1.webp'
import amis2 from './assets/amis-2.webp'
import amis3 from './assets/amis-3.webp'
import baybayin from './assets/baybayin.webp'
import talahanayan1 from './assets/talahanayan-1.webp'
import talahanayan2 from './assets/talahanayan-2.webp'
import talahanayan3 from './assets/talahanayan-3.webp'
import cer1 from './assets/cer.gif';
import emu1 from './assets/emu1.webp';
import emu2 from './assets/emu2.webp';
import emu3 from './assets/emu3.webp';
import farm1 from './assets/farm1.webp';
import farm2 from './assets/farm2.webp';
import farm3 from './assets/farm3.webp';
import open3862 from './assets/open386-2.webp';
import open3863 from './assets/open386-3.webp';
import open3864 from './assets/open386-4.webp';

import './App.css'

const initialFolders: folderProps[] = [
  { id: 1, title: 'chip-8 emulator', image: [emu3, emu2, emu1], route: 'https://github.com/clarencelubrin/chip-8'},
  { id: 2, title: 'uplb amis redesign', image: [amis3, amis2, amis1], route: '/portfolio/amis' },
  { id: 3, title: 'baybay.in', image: [baybayin], route: 'https://github.com/clarencelubrin/baybayin-script-recognition' },
  { id: 4, title: 'certificate entity recognition', image: [cer1], route: 'https://github.com/clarencelubrin/certificate-entity-recognition'},
  { id: 5, title: 'talahanayan', image: [talahanayan3, talahanayan2, talahanayan1], route: 'https://talahanayan.vercel.app/' },
  { id: 6, title: 'farm to table', image: [farm3, farm2, farm1], route: 'https://github.com/clarencelubrin/farm-to-table' },
  { id: 7, title: 'open386', image: [ open3864,  open3863, open3862], route: 'https://github.com/clarencelubrin/open386' }
];

type folderProps = {
  id: number;
  title: string;
  image: string[];
  route: string;
}

function App() {
  const [folders, setFolders] = useState<folderProps[]>(initialFolders);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [activeFolders, setActiveFolders] = useState<number[]>(initialFolders.map(folder => folder.id));
  const setFolderToFront = (folder: folderProps) => {
    setFolders(prevFolders => {
      const updatedFolders = prevFolders.filter(f => f.id !== folder.id);
      updatedFolders.push(folder);
      return updatedFolders;
    });
  }

  useEffect(() => {
    const allImages = initialFolders.flatMap(folder => folder.image);
    let loadedCount = 0;

    if (allImages.length === 0) {
      setImagesLoaded(true);
      return;
    }

    allImages.forEach(src => {
      const img = new window.Image();
      img.onload = img.onerror = () => {
        loadedCount += 1;
        if (loadedCount === allImages.length) {
          setImagesLoaded(true);
        }
      };
      img.src = src;
    });
  }, []); // preload once, not again every time a folder is brought to the front

  if (!imagesLoaded) {
    return <div className='p-4 ps-6 h-screen'>Loading images...</div>;
  }
  return (
    <div className='overflow-hidden relative h-screen w-screen'>
      <Note className='absolute top-[8px] left-[8px] z-10 bg-[#'>
        <NoteHeader title="clarence.lubrin" />
        <NoteItem text="culubrin@up.edu.ph" />
        <NoteLink text="github.com/clarencelubrin" route="https://github.com/clarencelubrin" />
      </Note>
      <Note className='absolute bottom-[16px] left-[8px] z-10'>
        <NoteHeader title="portfolio" />
        {initialFolders.map((folder) => (
          <NoteLink 
            key={folder.id}
            text={folder.title}
            route={folder.route}
            onMouseEnter={() => setActiveFolders([folder.id])}
            onMouseLeave={() => {if(folders[folders.length-1] !== folder) setActiveFolders(initialFolders.map(folder => folder.id)) }}
          />
        ))}
      </Note>
      {/* Render order stays fixed and stacking is done with z-index, so bringing a
          folder to the front doesn't move its DOM node (which tears down and
          re-rasterizes its blurred layers right as the drag starts). */}
      {initialFolders.map((folder) => (
          <Folder 
            key={folder.id}
            id={folder.id}
            title={folder.title}
            image={folder.image}
            route={folder.route}
            setFolderToFront={setFolderToFront}
            activeFolders={activeFolders}
            zIndex={folders.findIndex(f => f.id === folder.id) + 1}
          />
      ))}
    </div>
  )
}

export default App
