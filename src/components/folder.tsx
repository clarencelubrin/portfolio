import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import '../css/folder.css';

type positionType = {
    x: number;
    y: number;
};
type folderProps = {
  id: number;
  title: string;
  image: string[];
  route: string;
}
const padding_x = window.innerWidth/4; // Padding to ensure the folder doesn't go off-screen
const padding_y = window.innerHeight/4; // Padding to ensure the folder doesn't go off-screen
const randomizePosition = () => {
    return {
        x: Math.max(Math.floor(Math.random() * (window.innerWidth - padding_x)), padding_x),
        y: Math.max(Math.floor(Math.random() * (window.innerHeight - padding_y)), padding_y),
    };
}
// Same spring the folder has always used. useSpring would otherwise apply much
// finer rest thresholds than an `animate` spring and keep ticking long after the
// folder has visibly stopped; leaving them undefined restores the usual defaults.
const folderSpring = { stiffness: 300, damping: 20, mass: 0.8, restDelta: undefined, restSpeed: undefined };
const springTransition = { type: 'spring', stiffness: 300, damping: 20, mass: 0.8 } as const;
const imageTransition = { x: springTransition, y: springTransition };
const restingImage = { x: 0, y: 0 };
const imagePositions: Record<number, { x: number; y: number }[]> = {
    1: [{ x: 0, y: 0 }],
    2: [{x: 64, y: 64}, {x: -64, y: -64}],
    3: [{x: 64, y: 64}, {x: -64, y: -64}, {x: 128, y: -128}],
    4: [{x: 64, y: 64}, {x: -64, y: -64}, {x: 128, y: -128}, {x: -128, y: 128}],
};

export function Folder({ 
    id, title, image, route, setFolderToFront=()=>{}, activeFolders=[id], initialPosition=null, zIndex
}: { 
    id: number;
    title: string; 
    image: string[];
    route: string;
    setFolderToFront?: (folder: folderProps) => void;
    activeFolders?: number[];
    zIndex?: number;
    isPositionRandom?: boolean;
    initialPosition?: positionType | null;
}) {
    // Where the folder is heading. Kept out of React state so dragging doesn't
    // re-render the folder (and its images) on every pointer event.
    const [target] = useState<positionType>(() => initialPosition ?? randomizePosition());
    const targetX = useMotionValue((window.innerWidth - 500) / 2);
    const targetY = useMotionValue((window.innerHeight - 300) / 2);
    const x = useSpring(targetX, folderSpring);
    const y = useSpring(targetY, folderSpring);
    const bounds = useRef({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const [isClicked, setIsClicked] = useState(false);
    const folderRef = useRef<HTMLButtonElement | null>(null);
    const pos = useRef({ pos1: 0, pos2: 0, pos3: 0, pos4: 0 });

    // Spring from the centre of the screen to the starting position on mount.
    useEffect(() => {
        targetX.set(target.x);
        targetY.set(target.y);
    }, [target, targetX, targetY]);

    const startDrag = (clientX: number, clientY: number) => {
        pos.current.pos3 = clientX;
        pos.current.pos4 = clientY;
        // Read the viewport once per drag instead of on every move.
        bounds.current.x = window.innerWidth - 200;
        bounds.current.y = window.innerHeight - 200;
    };

    const dragTo = (clientX: number, clientY: number) => {
        pos.current.pos1 = pos.current.pos3 - clientX;
        pos.current.pos2 = pos.current.pos4 - clientY;
        pos.current.pos3 = clientX;
        pos.current.pos4 = clientY;
        target.x = Math.max(0, Math.min(bounds.current.x, target.x - pos.current.pos1));
        target.y = Math.max(0, Math.min(bounds.current.y, target.y - pos.current.pos2));
        targetX.set(target.x);
        targetY.set(target.y);
    };

    const handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        if (!activeFolders.includes(id)) return;
        setFolderToFront({ id, title, image, route }); // Assuming route is not used here, you can adjust as needed
        setIsClicked(true);
        startDrag(event.clientX, event.clientY);
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

    const handleMouseMove = (event: MouseEvent) => {
        event.preventDefault();
        dragTo(event.clientX, event.clientY);
    };

    const handleMouseUp = () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        setIsClicked(false);
    };

    // Touch events
    const handleTouchStart = (event: React.TouchEvent<HTMLButtonElement>) => {
        if (event.touches.length !== 1) return;
        if (!activeFolders.includes(id)) return;
        setFolderToFront({ id, title, image, route });
        setIsClicked(true);
        if(!isHovered) setIsHovered(true); // for mobile

        const touch = event.touches[0];
        startDrag(touch.clientX, touch.clientY);
        document.addEventListener('touchmove', handleTouchMove, { passive: false });
        document.addEventListener('touchend', handleTouchEnd);
    };

    const handleTouchMove = (event: TouchEvent) => {
        if (event.touches.length !== 1) return;
        event.preventDefault();
        const touch = event.touches[0];
        dragTo(touch.clientX, touch.clientY);
    };

    const handleTouchEnd = () => {
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
        setIsClicked(false);
        if(isHovered) setIsHovered(false); // for mobile
    };

    return (
        <motion.button
            ref={folderRef}
            animate={{ opacity: activeFolders.includes(id) ? 1 : 0 }}
            initial={{ opacity: 0.5 }}
            transition={springTransition}
            whileHover={{ scale: 1.05 }}
            className="folder"
            style={{
                position: 'absolute',
                x,
                y,
                zIndex,
            }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
        >
            <div className="folder-title-container">
                <p>{title}</p>
            </div>
            <div className="folder-image-container p-3 xs:p-4"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >                
                {image.map((img, index) => (
                    <motion.img
                        key={img}
                        src={img}
                        alt={title}
                        animate={isClicked
                            ? { x: imagePositions[image.length]?.[index]?.x ?? 0, y: imagePositions[image.length]?.[index]?.y ?? 0 }
                            : restingImage}
                        initial={restingImage}
                        transition={imageTransition}
                        style={{
                            filter: isHovered ? 'none' : 'blur(2px)',
                            boxShadow: isClicked ? '0px 0px 16px 0px rgba(0, 0, 0, 0.25)' : 'none',
                            transition: 'filter 0.3s ease-in-out, box-shadow 0.5s ease-in-out',
                        }}
                    />
                ))}
            </div>
        </motion.button>
    );
}
