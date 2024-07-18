import { useDrag } from 'react-use-gesture';
import { useSpring, animated, to } from 'react-spring';
import './BoosterPack.css'
import { useState } from 'react';

export default function BoosterPack(key, action) {
    const logoPos = useSpring({ x: 0, y: 0 });
    const bindLogoPos = useDrag((params) => {
        //   logoPos.x.set(params.offset[0]);
        //   logoPos.y.set(params.offset[1]);
    });
    const [opened, setOpened] = useState<String>("Tear to Open the Booster Pack")

    function TearOpenBoosterPack({ action, children }) {
        const [{ x, y }, set] = useSpring(() => ({ x: 0, y: 0 }));
        const bindSwipe = useDrag(({ down, movement: [mx, my], velocity }) => {
            let realisticX = mx * (1 + velocity);
            let realisticY = my;
            if (!down) {
                // either torn or back based on current position
                if (realisticX > 150) {
                    realisticX = window.innerWidth;
                    console.log("OPENED PACK");
                    // setOpened("You got Cards!");
                }
                else {
                    realisticX = 0;
                }
                // realisticX = realisticX > 150?window.innerWidth : 0;
            }
            set({ x: realisticX, y: realisticY });
        });
        return (
            <animated.div key={action.id} {...bindSwipe()} className='swiper' style={{ overflow: 'hidden', width: '100%', right: to([x], (x) => `-${x}px`) }}>
                <animated.div className='backPaper' style={{ width: to([x], x => `${x}px`) }}></animated.div>
                <animated.div className='frontPaper' style={{ left: to([x], x => `-${x}px`) }}>
                    {children}
                </animated.div>
            </animated.div>
        )
    }


    return (<div>
        <div className="booster_pack">
            <div className='booster_pack_top'>
                <TearOpenBoosterPack action={action}>
                    <div>
                        <div>{action.name}</div>
                    </div>
                </TearOpenBoosterPack>
            </div>
            <animated.div {...bindLogoPos()} className='booster_pack_bottom' style={{
                y: logoPos.y,
                x: logoPos.x,
                userSelect: 'none'
            }}>
            </animated.div>
        </div>
        <p>
            {opened}
        </p>
    </div>
    );
}