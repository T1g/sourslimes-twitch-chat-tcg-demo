import './CardListView.css'
import { useCallback, useEffect, useState } from 'react';
import { AllCards } from '../packs/AllCards';
import rightArrow from '../assets/right_arrow_button.png'
import leftArrow from '../assets/left_arrow_button.png'

export default function CardListView(key, action) {
    const [cardsOwned, setCardsOwned] = useState();
    const [pageNumber, setPageNumber] = useState(1);
    const totalPages = 12;
    const cardsPerPage = 2;

    const bearerPrefix = 'Bearer ';
    const queryURL = 'https://pma02bw842.execute-api.us-east-2.amazonaws.com/TTCT-API/Query';

    function getUserCardList() {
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
            setCardsOwned(queryBody.cards_owned);
        })
    }

    useEffect(() => {
        getUserCardList();
    }, []);

    function getCardArtURL(cardNumber){
        return AllCards.cards.get(cardNumber);
    }

    const ListView = useCallback(() => {
        if (!cardsOwned) {
            return <div className='card_list_view'>LOADING</div>
        }
        else {
            return <div className='card_list_view'>
                <div className='view_card' style={{
                    backgroundImage: cardsOwned[(((pageNumber - 1) * 5))] === 0 ? 
                    "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("+getCardArtURL(((pageNumber - 1) * 5))+")"
                    : "url("+getCardArtURL(((pageNumber - 1) * 5))+")", 
                    backgroundSize: "100% 100%"
                }}>
                    {/* <div className='card_number'>{"Card #: " + (((pageNumber - 1) * 5) + 1)}</div> */}
                    <div className='card_owned_number'>{"(" + cardsOwned[((pageNumber - 1) * 5)] + ")"}</div>
                </div>
                <div className='view_card' style={{
                    backgroundImage: cardsOwned[(((pageNumber - 1) * 5) + 1)] === 0 ? 
                    "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("+getCardArtURL(((pageNumber - 1) * 5) + 1)+")"
                    : "url("+getCardArtURL(((pageNumber - 1) * 5) + 1)+")", 
                    backgroundSize: "100% 100%"
                }}>
                    {/* <div className='card_number'>{"Card #: " + (((pageNumber - 1) * 5) + 2)}</div> */}
                    <div className='card_owned_number'>{"(" + cardsOwned[(((pageNumber - 1) * 5) + 1)] + ")"}</div>
                </div>
                <div className='view_card' style={{
                    backgroundImage: cardsOwned[(((pageNumber - 1) * 5) + 2)] === 0 ? 
                    "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("+getCardArtURL(((pageNumber - 1) * 5) + 2)+")"
                    : "url("+getCardArtURL(((pageNumber - 1) * 5) + 2)+")", 
                    backgroundSize: "100% 100%"
                }}>
                    {/* <div className='card_number'>{"Card #: " + (((pageNumber - 1) * 5) + 3)}</div> */}
                    <div className='card_owned_number'>{"(" + cardsOwned[(((pageNumber - 1) * 5) + 2)] + ")"}</div>
                </div>
                <div className='view_card' style={{
                    backgroundImage: cardsOwned[(((pageNumber - 1) * 5) + 3)] === 0 ? 
                    "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("+getCardArtURL(((pageNumber - 1) * 5) + 3)+")"
                    : "url("+getCardArtURL(((pageNumber - 1) * 5) + 3)+")", 
                    backgroundSize: "100% 100%"
                }}>
                    {/* <div className='card_number'>{"Card #: " + (((pageNumber - 1) * 5) + 4)}</div> */}
                    <div className='card_owned_number'>{"(" + cardsOwned[(((pageNumber - 1) * 5) + 3)] + ")"}</div>
                </div>
                <div className='view_card' style={{
                    backgroundImage: cardsOwned[(((pageNumber - 1) * 5) + 4)] === 0 ? 
                    "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("+getCardArtURL(((pageNumber - 1) * 5) + 4)+")"
                    : "url("+getCardArtURL(((pageNumber - 1) * 5) + 4)+")", 
                    backgroundSize: "100% 100%"
                }}>
                    {/* <div className='card_number'>{"Card #: " + (((pageNumber - 1) * 5) + 5)}</div> */}
                    <div className='card_owned_number'>{"(" + cardsOwned[(((pageNumber - 1) * 5) + 4)] + ")"}</div>
                </div>
            </div>

        }

    }, [cardsOwned, pageNumber]);


    return (<div className='card_list_view_container'>
        <ListView></ListView>
        <div className='card_list_footer'>
        <img style={pageNumber > 1 ? {visibility:'visible'}:{visibility:'hidden'}}
         src={leftArrow} alt='LEFT ARROW' className='mobile_page_left_button' onClick={() => {
            if (pageNumber > 1) {
                setPageNumber(pageNumber - 1);
            }
        }}></img>
        <div className='mobile_page_number'>{pageNumber + "/"+totalPages}</div>
        <img style={pageNumber < totalPages ? {visibility:'visible'}:{visibility:'hidden'}}
        src={rightArrow} alt='RIGHT ARROW' className='mobile_page_right_button' onClick={() => {
            if (pageNumber < totalPages) {
                setPageNumber(pageNumber + 1);
            }
        }}></img>
        </div>
    </div>
    );
}