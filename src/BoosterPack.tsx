import { useDrag, useGesture } from 'react-use-gesture';
import { useSpring, useTransition, useChain, animated, to } from 'react-spring';
import './BoosterPack.css'
import { useEffect, useState } from 'react';
import { getUserCardList} from './TwitchHelper';

export default function BoosterPack(key, action) {
    const [text, setText] = useState<String>("Tear to Open the Booster Pack")
    const [opened, setOpened] = useState<Boolean>(false)
    const boosterPos = useSpring({ from: { x: 0, y: 0 }, to: { x: -500, y: 0 }, delay: 1000, pause: !opened });
    const cardPos1 = useSpring({ from: { x: -500, y: -288, opacity: 0 }, to: { x: -320, y: -288, opacity: 1 }, delay: 2000, pause: !opened });
    const cardPos2 = useSpring({ from: { x: -500, y: -576, opacity: 0 }, to: { x: -140, y: -576, opacity: 1 }, delay: 2000, pause: !opened });
    const cardPos3 = useSpring({ from: { x: -500, y: -864, opacity: 0 }, to: { x: 40, y: -864, opacity: 1 }, delay: 2000, pause: !opened });
    const cardPos4 = useSpring({ from: { x: -500, y: -1152, opacity: 0 }, to: { x: 220, y: -1152, opacity: 1 }, delay: 2000, pause: !opened });
    const cardPos5 = useSpring({ from: { x: -500, y: -1440, opacity: 0 }, to: { x: 400, y: -1440, opacity: 1 }, delay: 2000, pause: !opened });
    // const [userName, setUserName] = useState<String>("");
    // const [userId, setUserId] = useState<String>("");
    // const [channelName, setChannelName] = useState<String>("");
    // const [channelId, setChannelId] = useState<String>("");

    useEffect(()=>{
        // const {user_name, user_id} = getUserNameAndID();
        // const {channel_name, channel_id} = getChannelNameAndID();

        getUserCardList();

        // setUserName(user_name);
        // setUserId(user_id);
        // setChannelName(channel_name);
        // setChannelId(channel_id);

        // console.log("Username: ", user_name);
        // console.log("User ID: ", user_id);
        // console.log("Streamer Username: ", channel_name);
        // console.log("Streamer ID: ", channel_id);
    },[]);


    function getRandomInt(max: number) {
        return Math.floor(Math.random() * max);
    }

    const onOpenBoosterPack = () => {
        console.log("OPENED PACK");
        setText("You got Cards!");
        setOpened(true);
    };


    function TearOpenBoosterPack({ action, children }) {
        const [tearX, setTearX] = useState<number>(0);

        const bindSwipe = useGesture(
            {
                onDrag: ({ down, movement: [mx, my], velocity }) => {
                    if (mx > 0) {
                        let realisticX = mx * (1 + velocity);
                        let realisticY = my;
                        if (!down) {
                            // either torn or back based on current position
                            if (realisticX > 150) {
                                realisticX = window.innerWidth;
                            }
                            else {
                                realisticX = 0;
                            }
                        }
                        setTearX(realisticX);
                    }
                },
                onDragEnd: () => {
                    if (tearX > 150) onOpenBoosterPack();
                },
            }
        );

        return (
            <animated.div key={action.id} {...bindSwipe()} className='swiper' style={{ opacity: to(tearX, () => { return opened ? 0 : 1 }), right: to(tearX, (x) => `-${x}px`), left: to(tearX, x => `${x}px`) }}>
                <animated.div className='backPaper' style={{ width: to(tearX, x => `${x}px`) }}></animated.div>
                <animated.div className='frontPaper' style={{ left: to(tearX, x => `-${x}px`) }}>
                    {children}
                </animated.div>
            </animated.div>
        )
    }


    return (<div className="booster_pack_container">
        <div className='open_text'>{text}</div>
        <div className='booster_pack'>
            <div className='booster_pack_top'>
                <TearOpenBoosterPack action={action}>
                    <div>
                        <div>{action.name}</div>
                    </div>
                </TearOpenBoosterPack>
            </div>
            <animated.div {...boosterPos} className='booster_pack_bottom' style={{
                y: boosterPos.y,
                x: boosterPos.x,
                position: 'relative',
                userSelect: 'none'
            }}>
            </animated.div>
            <animated.div {...cardPos1} className='card' style={{
                y: cardPos1.y,
                x: cardPos1.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos1.opacity
            }}>
                {getRandomInt(50)}
            </animated.div>
            <animated.div {...cardPos2} className='card' style={{
                y: cardPos2.y,
                x: cardPos2.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos2.opacity
            }}>
                {getRandomInt(50)}
            </animated.div>
            <animated.div {...cardPos3} className='card' style={{
                y: cardPos3.y,
                x: cardPos3.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos3.opacity
            }}>
                {getRandomInt(50)}
            </animated.div>
            <animated.div {...cardPos4} className='card' style={{
                y: cardPos4.y,
                x: cardPos4.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos4.opacity
            }}>
                {getRandomInt(50)}
            </animated.div>
            <animated.div {...cardPos5} className='card' style={{
                y: cardPos5.y,
                x: cardPos5.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos5.opacity
            }}>
                {getRandomInt(50)}
            </animated.div>
        </div>
    </div>
    );
}