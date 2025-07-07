import boosterPackButton from './assets/booster_pack_button.png'
import collectionButton from './assets/collection_button.png'
export default function About(){

//     function requestIdSharing(){
//             window.Twitch.ext.actions.requestIdShare();
//     }

    return <div>
        <div>Welcome to the SourSlimes TCG Extension! Currently the game is just a</div>
        <div>collectable series of cards that you can exchange channel points on either </div>
        <div>the SourSlimes or T1ggles channel to redeem packs!</div>
        <div>Packs can be opened in the 
            <img style={{width: '50px'}} src={boosterPackButton} alt='BOOSTER PACK'></img> tab!</div>
        <div>To view your collection, click the <img style={{width: '50px'}} src={collectionButton} alt='COLLECTION BUTTON'></img> tab!</div>
        <p></p>
        <div>For any questions, please ask SourSlimes. If you find any issues with the extension, please tell T1ggles.</div>
        <p></p>
        <div>Cards and game: https://twitch.tv/sourslimes</div>
        <div>Coding: https://twitch.tv/t1ggles</div>
        </div>
}