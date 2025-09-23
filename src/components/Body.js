import ResturantCard from "./ResturantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";


const Body = () => {
    const [allResturants, setAllResturants] = useState([]); // Store original data
    const [listOfResturants, setListOfResturants] = useState([]); // Store filtered data for display
    const [searchText, setSearchText] = useState("");
    
    useEffect(() => {
        fetchData();
        //console.log("useEffect");
    }, []);

    const fetchData = async () => {
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.3924982&lng=78.46796379999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const json = await data.json();
        const restaurants = json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;
        setAllResturants(restaurants); // Store original data here
        setListOfResturants(restaurants); // Initially display all
        //console.log(restaurants);
    }

    return listOfResturants.length === 0 ? <Shimmer /> : (
        <div className="body">
            <div className="filter">
                <div className="search">
                    <input type="text" className="search-box" placeholder="Search" value={searchText} onChange={(e) => { 
                        const searchValue = e.target.value;
                        setSearchText(searchValue);
                        
                        // Always filter from original data (allResturants)
                        if (searchValue === "") {
                            setListOfResturants(allResturants);
                        } else {
                            const filteredResturants = allResturants.filter( 
                                (res) => res.info.name.toLowerCase().includes(searchValue.toLowerCase())
                            );
                            setListOfResturants(filteredResturants);
                        }
                    } } />
                    {/* <button className="search-btn" onClick={() => {
                        const filteredResturants = listOfResturants.filter( 
                            (res) => res.info.name.toLowerCase().includes(searchText.toLowerCase())
                        );
                        setListOfResturants(filteredResturants);
                        console.log(filteredResturants);
                    }}>Search</button> */}
                </div>
                <button className="filter-btn"
                    onClick={() => {
                        const filteredResturants = allResturants.filter( (res) => res.info.avgRating > 4.3)
                        setListOfResturants(filteredResturants);
                        //console.log(filteredResturants);
                    }}
                >Top Rated Resturants</button>
                
                <button className="filter-btn"
                    onClick={() => {
                        setListOfResturants(allResturants);
                        setSearchText(""); // Clear search text too
                    }}
                >Show All</button>
            </div>
            <div className="res-container">
                {
                    listOfResturants.map((resturant) => {
                        return <ResturantCard key={resturant.info.id} resData={resturant.info} />
                    })
                }
            </div>
        </div>
    );
}

export default Body;