import { useDrag, useGesture } from 'react-use-gesture';
import { useSpring, useTransition, useChain, animated, to } from 'react-spring';
import './BoosterPack.css'
import { useEffect, useState } from 'react';

export default function BoosterPack(key, action) {
    const [text, setText] = useState("Tear to Open the Booster Pack");
    const sourSlimesId = '160199912';
    const t1gglesId = '134757571';
    const [opened, setOpened] = useState(false);
    const [unopenedPacks, setUnopenedPacks] = useState(0);
    const [t1gglesPacks, setT1gglesPacks] = useState(0);
    const [sourSlimesPacks, setSourSlimesPacks] = useState(0);
    const [genericPacks, setGenericPacks] = useState(0);
    const [cardValue1, setCardValue1] = useState();
    const [cardValue2, setCardValue2] = useState();
    const [cardValue3, setCardValue3] = useState();
    const [cardValue4, setCardValue4] = useState();
    const [cardValue5, setCardValue5] = useState();
    const [showResetButton, setShowResetButton] = useState(false);
    const [resetClicked, setResetClicked] = useState(false);

    const boosterPos = useSpring({ from: { x: 0, y: 0 }, to: { x: -500, y: 0 }, delay: resetClicked ? 0 : 1000, pause: !opened, reverse: resetClicked , onRest: ()=>{onPackMoved()}});
    const cardPos1 = useSpring({ from: { x: -500, y: -288, opacity: 0 }, to: { x: -320, y: -288, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked});
    const cardPos2 = useSpring({ from: { x: -500, y: -576, opacity: 0 }, to: { x: -140, y: -576, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked });
    const cardPos3 = useSpring({ from: { x: -500, y: -864, opacity: 0 }, to: { x: 40, y: -864, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked });
    const cardPos4 = useSpring({ from: { x: -500, y: -1152, opacity: 0 }, to: { x: 220, y: -1152, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked });
    const cardPos5 = useSpring({ from: { x: -500, y: -1440, opacity: 0 }, to: { x: 400, y: -1440, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked, onRest: ()=>{onCardsMoved()} });
    const bearerPrefix = 'Bearer ';
    const queryURL = 'https://pma02bw842.execute-api.us-east-2.amazonaws.com/TTCT-API/Query';



    function onCardsMoved(){
        if(!resetClicked){
            setShowResetButton(true);
        }
    }

    function onPackMoved(){
        if(resetClicked){
            setOpened(false);
            setResetClicked(false);
        }
    }

    function onResetButtonClicked(){
        setResetClicked(true);
        setShowResetButton(false);
    }

    function setPackStates(auth, queryBody){
        if(auth.channelId === sourSlimesId){
            setUnopenedPacks(queryBody.sourslimes_packs);
        }
        else if(auth.channelId === t1gglesId){
            setUnopenedPacks(queryBody.t1ggles_packs);
        }
        else{
            setUnopenedPacks(queryBody.generic_packs);
        }
        setSourSlimesPacks(queryBody.sourslimes_packs);
        setT1gglesPacks(queryBody.t1ggles_packs);
        setGenericPacks(queryBody.generic_packs);
    }

    function getUnopenedPacks() {
        window.Twitch.ext.onAuthorized(async (auth) => {
            if (!window.Twitch.ext.viewer.isLinked) return;
            console.log(auth);
            const queryResponse = await fetch(queryURL, {
                type: 'GET',
                method: 'GET',
                url: queryURL,
                contentType: 'application/json',
                headers: {
                    Authorization: bearerPrefix + auth.token,
                }
            });
            const queryBody = await queryResponse.json();
            console.log("GET Query Body:");
            console.log(queryBody);
        
            setPackStates(auth, queryBody);
        })
    }

    function getSaveNewCardsOptions(auth, newCards, packsOpened){
        let options = {};
        if(auth.channelId === sourSlimesId){
            options = {
                type: 'PUT',
                method: 'PUT',
                url: queryURL,
                contentType: 'application/json',
                headers: {
                    Authorization: bearerPrefix + auth.token,
                },
                body:JSON.stringify({
                    cards_pulled: newCards,
                    t1ggles_packs: 0,
                    sourslimes_packs: packsOpened,
                    generic_packs: 0
                }),
            }

        }
        else if(auth.channelId === t1gglesId){
            options = {
                type: 'PUT',
                method: 'PUT',
                url: queryURL,
                contentType: 'application/json',
                headers: {
                    Authorization: bearerPrefix + auth.token,
                },
                body:JSON.stringify({
                    cards_pulled: newCards,
                    t1ggles_packs:  packsOpened,
                    sourslimes_packs: 0,
                    generic_packs: 0
                }),
            }
        }
        else{
            options = {
                type: 'PUT',
                method: 'PUT',
                url: queryURL,
                contentType: 'application/json',
                headers: {
                    Authorization: bearerPrefix + auth.token,
                },
                body:JSON.stringify({
                    cards_pulled: newCards,
                    t1ggles_packs: 0,
                    sourslimes_packs: 0,
                    generic_packs: packsOpened
                }),
            }
        }

        return options;
    }

    function saveNewCards(newCards, packsOpened){
        window.Twitch.ext.onAuthorized(async (auth) => {
            if (!window.Twitch.ext.viewer.isLinked) return;

            const queryOptions = getSaveNewCardsOptions(auth, newCards, packsOpened);
            const queryResponse = await fetch(queryURL, queryOptions);
            const queryBody = await queryResponse.json();
            console.log("PUT Query Body:");
            console.log(queryBody);
            setPackStates(auth, queryBody);
        })
        
    }

    useEffect(() => {
        getUnopenedPacks();
    }, []);


    function getRandomInt(max) {
        return Math.floor(Math.random() * max);
    }

    const onOpenBoosterPack = (packsOpened) => {
        console.log("OPENED PACK");
        setText("You got Cards!");
        setOpened(true);

        let card1 = getRandomInt(50);
        let card2 = getRandomInt(50);
        let card3 = getRandomInt(50);
        let card4 = getRandomInt(50);
        let card5 = getRandomInt(50);

        setCardValue1(card1);
        setCardValue2(card2);
        setCardValue3(card3);
        setCardValue4(card4);
        setCardValue5(card5);

        console.log("cards pulled: " + card1 + ", " + card2 + ", " + card3 + ", " + card4 + ", " + card5);

        saveNewCards([card1, card2, card3, card4, card5], packsOpened);
        
    };


    function TearOpenBoosterPack({ action, children }) {
        const [tearX, setTearX] = useState(0);

        const bindSwipe = useGesture(
            {
                onDrag: ({ down, movement: [mx, my], velocity }) => {
                    if (mx > 0 && unopenedPacks > 0) {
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
                    if (tearX > 150) onOpenBoosterPack(1);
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


    return (unopenedPacks <= 0) ? (<div className="booster_pack_container">LOADING</div>) : (<div className="booster_pack_container">
        <div className='open_text'>{text + " (" + unopenedPacks + " packs left)"}</div>
        <div className='booster_pack'>
            <div className='booster_pack_top'>
                <TearOpenBoosterPack action={action}>
                    <div>
                        <div>{action.name}</div>
                    </div>
                </TearOpenBoosterPack>
            </div>
            {!resetClicked ?  
            <animated.div {...boosterPos} className='booster_pack_bottom' style={{
                y: boosterPos.y,
                x: boosterPos.x,
                position: 'relative',
                userSelect: 'none'
            }}>
            </animated.div>
             : 
             <animated.div {...boosterPos} className='card_transparent' style={{
                y: boosterPos.y,
                x: boosterPos.x,
                position: 'relative',
                userSelect: 'none'
            }}>
            </animated.div>
             }
            <animated.div {...cardPos1} className='card' style={{
                y: cardPos1.y,
                x: cardPos1.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos1.opacity
            }}>
                {cardValue1}
            </animated.div>
            <animated.div {...cardPos2} className='card' style={{
                y: cardPos2.y,
                x: cardPos2.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos2.opacity
            }}>
                {cardValue2}
            </animated.div>
            <animated.div {...cardPos3} className='card' style={{
                y: cardPos3.y,
                x: cardPos3.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos3.opacity
            }}>
                {cardValue3}
            </animated.div>
            <animated.div {...cardPos4} className='card' style={{
                y: cardPos4.y,
                x: cardPos4.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos4.opacity
            }}>
                {cardValue4}
            </animated.div>
            <animated.div {...cardPos5} className='card' style={{
                y: cardPos5.y,
                x: cardPos5.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos5.opacity
            }}>
                {cardValue5}
            </animated.div>
        </div>
        {!opened && unopenedPacks > 0 && <button className='open_button' onClick={()=>{onOpenBoosterPack(1)}}>Open Pack</button>}
        {showResetButton && opened && <button className='open_button' onClick={()=>{onResetButtonClicked()}}>Next Pack</button>}
    </div>
    );
}