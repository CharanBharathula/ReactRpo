import {CON_URL} from "../utils/constants";

const ResturantCard = ({resData}) => {
    const {
        cloudinaryImageId,
        name,
        cuisines,
        avgRatingString,
        sla
    } = resData;
    return (
        <div className="res-card" >
            <img className="res-logo" src={CON_URL+cloudinaryImageId} alt={name} />
            <div className="res-card-content">  
                <h3>{name}</h3>
                <h4>{cuisines.join(", ")}</h4>
                <h4 className="rating">⭐ {avgRatingString}</h4>
                <h4 className="delivery-time">🕒 {sla.slaString}</h4>
            </div>
        </div>
    );
}

export default ResturantCard;