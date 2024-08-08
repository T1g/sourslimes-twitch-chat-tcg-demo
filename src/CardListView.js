import './CardListView.css'
import { useCallback, useEffect, useState } from 'react';

export default function CardListView(key, action) {
    const [cardsOwned, setCardsOwned] = useState();
    const [pageNumber, setPageNumber] = useState(1);
    const bearerPrefix = 'Bearer ';
    const queryURL = 'https://pma02bw842.execute-api.us-east-2.amazonaws.com/TTCT-API/Query';

    function getUserCardList() {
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
            setCardsOwned(queryBody.cards_owned);
        })
    }

    useEffect(() => {
        getUserCardList();
    }, []);

    const ListView = useCallback(() => {
        if (!cardsOwned) {
            return <div className='card_list_view'>LOADING</div>
        }
        else {
            return <div className='card_list_view'>
                <div className='card'>
                    <div className='card_number'>{"Card #: " + (((pageNumber - 1) * 5) + 1)}</div>
                    <div className='card_owned_number'>{"(" + cardsOwned[((pageNumber - 1) * 5)] + ")"}</div>
                </div>
                <div className='card2'>
                    <div className='card_number'>{"Card #: " + (((pageNumber - 1) * 5) + 2)}</div>
                    <div className='card_owned_number'>{"(" + cardsOwned[(((pageNumber - 1) * 5) + 1)] + ")"}</div>
                </div>
                <div className='card'>
                    <div className='card_number'>{"Card #: " + (((pageNumber - 1) * 5) + 3)}</div>
                    <div className='card_owned_number'>{"(" + cardsOwned[(((pageNumber - 1) * 5) + 2)] + ")"}</div>
                </div>
                <div className='card2'>
                    <div className='card_number'>{"Card #: " + (((pageNumber - 1) * 5) + 4)}</div>
                    <div className='card_owned_number'>{"(" + cardsOwned[(((pageNumber - 1) * 5) + 3)] + ")"}</div>
                </div>
                <div className='card'>
                    <div className='card_number'>{"Card #: " + (((pageNumber - 1) * 5) + 5)}</div>
                    <div className='card_owned_number'>{"(" + cardsOwned[(((pageNumber - 1) * 5) + 4)] + ")"}</div>
                </div>
            </div>

        }

    }, [cardsOwned, pageNumber]);

    return (<div className='card_list_view_container'>
        <ListView></ListView>
        {pageNumber > 1 && <button className='page_left_button' onClick={() => {
            if (pageNumber > 1) {
                setPageNumber(pageNumber - 1);
            }
        }}>{"<=="}</button>}
        {pageNumber < 10 && <button className='page_right_button' onClick={() => {
            if (pageNumber < 10) {
                setPageNumber(pageNumber + 1);
            }
        }}>{"==>"}</button>}
        <div className='page_number'>{pageNumber + "/10"}</div>
    </div>
    );
}