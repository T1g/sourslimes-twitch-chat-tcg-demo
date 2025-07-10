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

    const boosterPos = useSpring({ from: { x: 0, y: 0 }, to: { x: -200, y: 0 }, delay: resetClicked ? 0 : 1000, pause: !opened, reverse: resetClicked , onRest: ()=>{onPackMoved()}});
    const cardPos1 = useSpring({ from: { x: -200, y: -210, opacity: 0 }, to: { x: 0, y: -210, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked});
    const cardPos2 = useSpring({ from: { x: -200, y: -420, opacity: 0 }, to: { x: 5, y: -420, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked });
    const cardPos3 = useSpring({ from: { x: -200, y: -630, opacity: 0 }, to: { x: 10, y: -630, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked });
    const cardPos4 = useSpring({ from: { x: -200, y: -840, opacity: 0 }, to: { x: 15, y: -840, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked });
    const cardPos5 = useSpring({ from: { x: -200, y: -1050, opacity: 0 }, to: { x: 20, y: -1050, opacity: 1 }, delay: resetClicked ? 0 : 2000, pause: !opened, reverse: resetClicked, onRest: ()=>{onCardsMoved()} });
    
    const [card1Clicked, setCard1Clicked] = useState(false);
    const [card2Clicked, setCard2Clicked] = useState(false);
    const [card3Clicked, setCard3Clicked] = useState(false);
    const [card4Clicked, setCard4Clicked] = useState(false);
    const [card5Clicked, setCard5Clicked] = useState(false);
    const cardPos1Click = useSpring({ from: { x: 0, y: -210, opacity: 1 }, to: { x: 500, y: -210, opacity: 0 }, /*delay: resetClicked ? 0 : 2000,*/ pause: !opened, reverse: !card1Clicked});
    const cardPos2Click = useSpring({ from: { x: 5, y: -420, opacity: 1 }, to: { x: 500, y: -420, opacity: 0 }, /*delay: resetClicked ? 0 : 2000,*/ pause: !opened, reverse: !card2Clicked});
    const cardPos3Click = useSpring({ from: { x: 10, y: -630, opacity: 1 }, to: { x: 500, y: -630, opacity: 0 }, /*delay: resetClicked ? 0 : 2000,*/ pause: !opened, reverse: !card3Clicked});
    const cardPos4Click = useSpring({ from: { x: 15, y: -840, opacity: 1 }, to: { x: 500, y: -840, opacity: 0 }, /*delay: resetClicked ? 0 : 2000,*/ pause: !opened, reverse: !card4Clicked});
    const cardPos5Click = useSpring({ from: { x: 20, y: -1050, opacity: 1 }, to: { x: 500, y: -1050, opacity: 0 }, /*delay: resetClicked ? 0 : 2000,*/ pause: !opened, reverse: !card5Clicked});
    
    const [card1New, setCard1New] = useState(false);
    const [card2New, setCard2New] = useState(false);
    const [card3New, setCard3New] = useState(false);
    const [card4New, setCard4New] = useState(false);
    const [card5New, setCard5New] = useState(false);

    const bearerPrefix = 'Bearer ';
    const queryURL = 'https://pma02bw842.execute-api.us-east-2.amazonaws.com/TTCT-API/Query';


    function NewText(){
        return <img className='mobile_new_image_text' src={newText} alt='NEW'></img>
    }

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
        setCard1Clicked(false);
        setCard2Clicked(false);
        setCard3Clicked(false);
        setCard4Clicked(false);
        setCard5Clicked(false);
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
            <animated.div key={action.id} {...bindSwipe()} className='mobile_swiper' style={{ opacity: to(tearX, () => { return opened ? 0 : 1 }), right: to(tearX, (x) => `-${x}px`), left: to(tearX, x => `${x}px`) }}>
                <animated.div className='mobile_backPaper' style={{ width: to(tearX, x => `${x}px`) }}></animated.div>
                <animated.div className='mobile_frontPaper' style={{ left: to(tearX, x => `-${x}px`) }}>
                    {children}
                </animated.div>
            </animated.div>
        )
    }


    return (!dataFetched) ? (<div className="mobile_booster_pack_container">LOADING</div>) : (<div className="mobile_booster_pack_container">
        <div className='mobile_pack_centered'>
        <div className='mobile_open_text'>{text + " (" + unopenedPacks + " packs left)"}</div>
        </div>
        <div className='mobile_pack_centered'>
            <div className='mobile_booster_pack'>
            <div className='mobile_booster_pack_top'>
                <TearOpenBoosterPack action={action}>
                    <div>
                        <div>{action.name}</div>
                    </div>
                </TearOpenBoosterPack>
            </div>
            {!resetClicked ?  
            <animated.div {...boosterPos} className='mobile_booster_pack_bottom' style={{
                y: boosterPos.y,
                x: boosterPos.x,
                position: 'relative',
                userSelect: 'none',
                backgroundImage: "url("+getBoosterPackArtURL()+")", 
                backgroundSize: "100% 100%"
                
            }}>
            </animated.div>
             : 
             <animated.div {...boosterPos} className='mobile_card_transparent' style={{
                y: boosterPos.y,
                x: boosterPos.x,
                position: 'relative',
                userSelect: 'none'
            }}>
            </animated.div>
             }{!resetClicked &&
            <animated.div {...cardPos1} className='mobile_card' style={{
                y: card1Clicked ? cardPos1Click.y : cardPos1.y,
                x: card1Clicked ? cardPos1Click.x : cardPos1.x,
                position: 'relative',
                userSelect: 'none',
                opacity: card1Clicked ? cardPos1Click.opacity : cardPos1.opacity,
                backgroundImage: "url("+getCardArtURL(cardValue1)+")", 
                backgroundSize: "100% 100%"
            }} onClick={()=>{if(card5Clicked && card4Clicked && card3Clicked && card2Clicked) setCard1Clicked(true)}}>
                {card5Clicked && card4Clicked && card3Clicked && card2Clicked && card1New && <NewText></NewText>}
            </animated.div>}{!resetClicked &&
            <animated.div {...cardPos2} className='mobile_card' style={{
                y: card2Clicked ? cardPos2Click.y : cardPos2.y,
                x: card2Clicked ? cardPos2Click.x : cardPos2.x,
                position: 'relative',
                userSelect: 'none',
                opacity: card2Clicked ? cardPos2Click.opacity : cardPos2.opacity,
                backgroundImage: "url("+getCardArtURL(cardValue2)+")", 
                backgroundSize: "100% 100%"
            }} onClick={()=>{if(card5Clicked && card4Clicked && card3Clicked) setCard2Clicked(true)}}>
                {card5Clicked && card4Clicked && card3Clicked && card2New && <NewText></NewText>}
            </animated.div>}{!resetClicked &&
            <animated.div {...cardPos3} className='mobile_card' style={{
                y: card3Clicked ? cardPos3Click.y : cardPos3.y,
                x: card3Clicked ? cardPos3Click.x : cardPos3.x,
                position: 'relative',
                userSelect: 'none',
                opacity: card3Clicked ? cardPos3Click.opacity : cardPos3.opacity,
                backgroundImage: "url("+getCardArtURL(cardValue3)+")", 
                backgroundSize: "100% 100%"
            }} onClick={()=>{if(card5Clicked && card4Clicked) setCard3Clicked(true)}}>
                {card5Clicked && card4Clicked && card3New && <NewText></NewText>}
            </animated.div>}{!resetClicked &&
            <animated.div {...cardPos4} className='mobile_card' style={{
                y: card4Clicked ? cardPos4Click.y : cardPos4.y,
                x: card4Clicked ? cardPos4Click.x : cardPos4.x,
                position: 'relative',
                userSelect: 'none',
                opacity: card4Clicked ? cardPos4Click.opacity : cardPos4.opacity,
                backgroundImage: "url("+getCardArtURL(cardValue4)+")", 
                backgroundSize: "100% 100%"
            }} onClick={()=>{if(card5Clicked) setCard4Clicked(true)}}>
                {card5Clicked && card4New && <NewText></NewText>}
            </animated.div>}{!resetClicked &&
            <animated.div {...cardPos5} className='mobile_card' style={{
                y: card5Clicked ? cardPos5Click.y : cardPos5.y,
                x: card5Clicked ? cardPos5Click.x : cardPos5.x,
                position: 'relative',
                userSelect: 'none',
                opacity: card5Clicked ? cardPos5Click.opacity : cardPos5.opacity,
                backgroundImage: "url("+getCardArtURL(cardValue5)+")", 
                backgroundSize: "100% 100%"
            }} onClick={()=>{setCard5Clicked(true)}}>
                {card5New && <NewText></NewText>}
            </animated.div>}
        </div>
        </div>
        <div className='mobile_pack_centered'>
        {!opened && unopenedPacks > 0 && <img src={openPackButton} alt='OPEN PACK' className='mobile_open_button' onClick={()=>{onOpenBoosterPack(1)}}></img>}
        {showResetButton && opened && card1Clicked && card2Clicked && card3Clicked && card4Clicked && card5Clicked && <img src={nextPackButton} alt='NEXT PACK' className='mobile_open_button' onClick={()=>{onResetButtonClicked()}}></img>}
        {!refreshClicked && !opened && unopenedPacks <= 0 && <img src={refreshButton} alt='REFRESH' className='mobile_open_button' onClick={()=>{setRefreshClicked(true); getUnopenedPacks()}}></img>}
        </div>
    </div>
    );
}