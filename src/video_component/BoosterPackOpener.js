import { useDrag, useGesture } from 'react-use-gesture';
import { useSpring, useTransition, useChain, animated, to } from 'react-spring';
import './BoosterPackOpener.css'
import { useEffect, useState } from 'react';
import { SourSlimes } from '../packs/SourSlimes';
import { T1ggles } from '../packs/T1ggles';
import openPackButton from '../assets/open_pack_button.png'
import nextPackButton from '../assets/next_pack_button.png'
import refreshButton from '../assets/refresh_button.png'
import newText from '../assets/new_text.png'

export default function BoosterPackOpener(key, action) {
    const [text, setText] = useState("Tear to Open the Booster Pack");
    const sourSlimesId = '160199912';
    const t1gglesId = '134757571';
    const [channelId, setChannelId] = useState(0);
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
    const [refreshClicked, setRefreshClicked] = useState(false);
    const [cardsOwned, setCardsOwned] = useState();

    const [dataFetched, setDataFetched] = useState(false);

    const boosterPos = useSpring({ from: { x: 0, y: 0 }, to: { x: -500, y: 0 }, delay: resetClicked ? 0 : 1000, pause: !opened, reverse: resetClicked , onRest: ()=>{onPackMoved()}});
    const cardPos1 = useSpring({ from: { x: -500, y: -210, opacity: 0 }, to: { x: -320, y: -210, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked});
    const cardPos2 = useSpring({ from: { x: -500, y: -420, opacity: 0 }, to: { x: -140, y: -420, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked });
    const cardPos3 = useSpring({ from: { x: -500, y: -630, opacity: 0 }, to: { x: 40, y: -630, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked });
    const cardPos4 = useSpring({ from: { x: -500, y: -840, opacity: 0 }, to: { x: 220, y: -840, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked });
    const cardPos5 = useSpring({ from: { x: -500, y: -1050, opacity: 0 }, to: { x: 400, y: -1050, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked, onRest: ()=>{onCardsMoved()} });
    const bearerPrefix = 'Bearer ';
    const queryURL = 'https://pma02bw842.execute-api.us-east-2.amazonaws.com/TTCT-API/Query';
    
    const [card1New, setCard1New] = useState(false);
    const [card2New, setCard2New] = useState(false);
    const [card3New, setCard3New] = useState(false);
    const [card4New, setCard4New] = useState(false);
    const [card5New, setCard5New] = useState(false);

    function onCardsMoved(){
        if(!resetClicked){
            setShowResetButton(true);
        }
    }

    function NewText(){
        return <img className='new_image_text' src={newText} alt='NEW'></img>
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
        setCard1New(false);
        setCard2New(false);
        setCard3New(false);
        setCard4New(false);
        setCard5New(false);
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
        setChannelId(auth.channelId);
        setCardsOwned(queryBody.cards_owned);
        setRefreshClicked(false);
        setDataFetched(true);
    }

    function getUnopenedPacks() {
        window.Twitch.ext.onAuthorized(async (auth) => {
            // window.Twitch.ext.actions.requestIdShare();
            if (!window.Twitch.ext.viewer.isLinked) return;
            //console.log(auth);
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
            //console.log("GET Query Body:");
            //console.log(queryBody);
        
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
            //console.log("PUT Query Body:");
            //console.log(queryBody);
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
        //console.log("OPENED PACK");
        setText("You got Cards!");
        setOpened(true);

        let cards;
        if(channelId === sourSlimesId){
            cards = SourSlimes.openPack(packsOpened);
        }
        else if(channelId === t1gglesId){
            cards = T1ggles.openPack(packsOpened);                
        }
        else{
            cards = SourSlimes.openPack(packsOpened);
        }

        let [card1, card2, card3, card4, card5] = cards;

        setCardValue1(card1);
        setCardValue2(card2);
        setCardValue3(card3);
        setCardValue4(card4);
        setCardValue5(card5);

        if(cardsOwned[card1] === 0){
            setCard1New(true);
        }
        if(cardsOwned[card2] === 0){
            setCard2New(true);
        }
        if(cardsOwned[card3] === 0){
            setCard3New(true);
        }
        if(cardsOwned[card4] === 0){
            setCard4New(true);
        }
        if(cardsOwned[card5] === 0){
            setCard5New(true);
        }
        
        //console.log("cards pulled: " + card1 + ", " + card2 + ", " + card3 + ", " + card4 + ", " + card5);

        saveNewCards([card1, card2, card3, card4, card5], packsOpened);
        
    };

    function getCardArtURL(cardNumber){
        if(channelId === sourSlimesId){
            return SourSlimes.cards.get(cardNumber);
        }
        else if(channelId === t1gglesId){
            return T1ggles.cards.get(cardNumber);                
        }
        else{
            return SourSlimes.cards.get(cardNumber);
        }
    }

    function getBoosterPackArtURL(){
        if(channelId === sourSlimesId) return "https://i.imgur.com/KMzUIiv.png"; 
        if (channelId === t1gglesId) return "https://i.imgur.com/TE9JFgq.png";
        return "https://i.imgur.com/KMzUIiv.png";
    }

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


    return (!dataFetched) ? (<div className="booster_pack_container">LOADING</div>) : (<div className="booster_pack_container">
        <div className='pack_centered'>
        <div className='open_text'>{text + " (" + unopenedPacks + " packs left)"}</div>
        </div>
        <div className='pack_centered'>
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
                userSelect: 'none',
                backgroundImage: "url("+getBoosterPackArtURL()+")", 
                backgroundSize: "100% 100%"
                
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
                opacity: cardPos1.opacity,
                backgroundImage: "url("+getCardArtURL(cardValue1)+")", 
                backgroundSize: "100% 100%"
            }}>
                {card1New && <NewText></NewText>}
            </animated.div>
            <animated.div {...cardPos2} className='card' style={{
                y: cardPos2.y,
                x: cardPos2.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos2.opacity,
                backgroundImage: "url("+getCardArtURL(cardValue2)+")", 
                backgroundSize: "100% 100%"
            }}>
                {card2New && <NewText></NewText>}
            </animated.div>
            <animated.div {...cardPos3} className='card' style={{
                y: cardPos3.y,
                x: cardPos3.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos3.opacity,
                backgroundImage: "url("+getCardArtURL(cardValue3)+")", 
                backgroundSize: "100% 100%"
            }}>
                {card3New && <NewText></NewText>}
            </animated.div>
            <animated.div {...cardPos4} className='card' style={{
                y: cardPos4.y,
                x: cardPos4.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos4.opacity,
                backgroundImage: "url("+getCardArtURL(cardValue4)+")", 
                backgroundSize: "100% 100%"
            }}>
                {card4New && <NewText></NewText>}
            </animated.div>
            <animated.div {...cardPos5} className='card' style={{
                y: cardPos5.y,
                x: cardPos5.x,
                position: 'relative',
                userSelect: 'none',
                opacity: cardPos5.opacity,
                backgroundImage: "url("+getCardArtURL(cardValue5)+")", 
                backgroundSize: "100% 100%"
            }}>
                {card5New && <NewText></NewText>}
            </animated.div>
        </div>
        </div>
        <div className='pack_centered'>

        {!opened && unopenedPacks > 0 && <img src={openPackButton} alt='OPEN PACK' className='open_button' onClick={()=>{onOpenBoosterPack(1)}}></img>}
        {showResetButton && opened && <img src={nextPackButton} alt='NEXT PACK' className='open_button' onClick={()=>{onResetButtonClicked()}}></img>}
        {!refreshClicked && !opened && unopenedPacks <= 0 && <img src={refreshButton} alt='REFRESH' className='open_button' onClick={()=>{setRefreshClicked(true); getUnopenedPacks()}}></img>}
        </div>
    </div>
    );
}